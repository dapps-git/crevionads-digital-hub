import React, { useEffect, useRef, useState } from "react";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  Link2,
  Image as ImageIcon,
  List,
  Quote,
  Table,
  Table2,
  Square,
  FileEdit,
  Eye,
  Pilcrow,
} from "lucide-react";
import { BlogTableEditor } from "@/components/Admin/BlogTableEditor";

interface BlogRichEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export const BlogRichEditor = ({ value, onChange }: BlogRichEditorProps) => {
  const [editorMode, setEditorMode] = useState<"editor" | "table" | "preview">("editor");
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [tableDims, setTableDims] = useState({ rows: 3, cols: 2 });
  const editorRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const savedRangeRef = useRef<Range | null>(null);

  useEffect(() => {
    if (editorMode === "editor" && editorRef.current) {
      if (editorRef.current.innerHTML !== (value || "")) {
        editorRef.current.innerHTML = value || "";
      }
    }
  }, [editorMode]);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    if (sel && savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const runCommand = (command: string, commandValue?: string) => {
    const el = editorRef.current;
    if (!el) return;

    const scrollParent = el.closest(".overflow-y-auto") as HTMLElement | null;
    const prevParentScroll = scrollParent?.scrollTop ?? 0;
    const prevEditorScroll = el.scrollTop;

    el.focus({ preventScroll: true });
    restoreSelection();
    document.execCommand(command, false, commandValue);
    saveSelection();
    onChange(el.innerHTML);

    requestAnimationFrame(() => {
      el.scrollTop = prevEditorScroll;
      if (scrollParent) scrollParent.scrollTop = prevParentScroll;
    });
  };

  const sanitizePastedHtml = (html: string): string => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const allowedTags = new Set([
      "H1", "H2", "H3", "H4", "P", "BR", "STRONG", "B", "EM", "I", "U",
      "UL", "OL", "LI", "BLOCKQUOTE", "A", "IMG",
      "TABLE", "THEAD", "TBODY", "TR", "TH", "TD",
    ]);

    const cleanNode = (node: Node): Node | null => {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.textContent || "");
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;

      const el = node as HTMLElement;
      const tag = el.tagName.toUpperCase();

      if (tag === "SCRIPT" || tag === "STYLE") return null;

      if (tag === "DIV" && el.classList.contains("blog-box")) {
        const box = document.createElement("div");
        box.className = "blog-box rounded-xl border border-[#34236C]/20 bg-[#F8F6FF] p-4 my-4";
        el.childNodes.forEach((child) => {
          const cleaned = cleanNode(child);
          if (cleaned) box.appendChild(cleaned);
        });
        return box;
      }

      // Unwrap non-semantic containers (div, span, section, article, etc.)
      if (!allowedTags.has(tag)) {
        const frag = document.createDocumentFragment();
        el.childNodes.forEach((child) => {
          const cleaned = cleanNode(child);
          if (cleaned) frag.appendChild(cleaned);
        });
        if (tag === "DIV" && frag.childNodes.length > 0) {
          const p = document.createElement("p");
          p.appendChild(frag);
          return p;
        }
        return frag;
      }

      const out = document.createElement(tag === "H1" ? "h2" : tag.toLowerCase());
      if (tag === "A") {
        const href = el.getAttribute("href");
        if (href) {
          out.setAttribute("href", href);
          out.setAttribute("target", "_blank");
          out.setAttribute("rel", "noopener noreferrer");
        }
      } else if (tag === "IMG") {
        const src = el.getAttribute("src");
        if (src) out.setAttribute("src", src);
        out.setAttribute("alt", el.getAttribute("alt") || "Blog image");
      } else if (tag === "TH" || tag === "TD") {
        const colspan = el.getAttribute("colspan");
        const rowspan = el.getAttribute("rowspan");
        if (colspan) out.setAttribute("colspan", colspan);
        if (rowspan) out.setAttribute("rowspan", rowspan);
      }

      el.childNodes.forEach((child) => {
        const cleaned = cleanNode(child);
        if (cleaned) out.appendChild(cleaned);
      });
      return out;
    };

    const container = document.createElement("div");
    doc.body.childNodes.forEach((child) => {
      const cleaned = cleanNode(child);
      if (cleaned) container.appendChild(cleaned);
    });
    return container.innerHTML;
  };

  const markdownTextToHtml = (text: string): string => {
    const lines = text.split("\n");
    const out: string[] = [];
    let i = 0;

    const inline = (s: string) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) {
        i++;
        continue;
      }

      // Markdown table: | a | b |
      if (line.startsWith("|") && line.endsWith("|")) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tableLines.push(lines[i].trim());
          i++;
        }
        const rows = tableLines
          .filter((l) => !/^\|[\s:-]+\|$/.test(l.replace(/\|/g, "|").replace(/[^|\s:-]/g, "x").replace(/x+/g, "x")) && !/^\|(\s*:?-+:?\s*\|)+$/.test(l))
          .map((l) =>
            l
              .slice(1, -1)
              .split("|")
              .map((c) => c.trim())
          );
        if (rows.length > 0) {
          const [head, ...body] = rows;
          const thead = `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>`;
          const tbody = body.length
            ? `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody>`
            : "";
          out.push(`<table>${thead}${tbody}</table>`);
        }
        continue;
      }

      if (/^#{1,2}\s+/.test(line)) {
        out.push(`<h2>${inline(line.replace(/^#{1,2}\s+/, ""))}</h2>`);
      } else if (/^###\s+/.test(line)) {
        out.push(`<h3>${inline(line.replace(/^###\s+/, ""))}</h3>`);
      } else if (/^[-•*]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
          items.push(`<li>${inline(lines[i].trim().replace(/^[-•*]\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ul>${items.join("")}</ul>`);
        continue;
      } else {
        out.push(`<p>${inline(line)}</p>`);
      }
      i++;
    }

    return out.join("");
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const html = e.clipboardData.getData("text/html");
    if (html) {
      e.preventDefault();
      const cleaned = sanitizePastedHtml(html);
      runCommand("insertHTML", cleaned);
      return;
    }
    const plain = e.clipboardData.getData("text/plain");
    if (plain && (/(^|\n)\|.*\|/.test(plain) || /(^|\n)#{1,3}\s/.test(plain) || /\*\*[^*]+\*\*/.test(plain))) {
      e.preventDefault();
      runCommand("insertHTML", markdownTextToHtml(plain));
    }
  };

  const handleInsertTable = () => {
    saveSelection();
    setShowTablePicker((prev) => !prev);
  };

  const confirmInsertTable = () => {
    const numCols = Math.max(1, Math.min(10, Number(tableDims.cols) || 2));
    const numRows = Math.max(1, Math.min(30, Number(tableDims.rows) || 3));

    const headerCells = Array.from({ length: numCols })
      .map((_, c) => `<th>Column ${c + 1}</th>`)
      .join("");
    const bodyRows = Array.from({ length: Math.max(1, numRows - 1) })
      .map(
        (_, r) =>
          `<tr>${Array.from({ length: numCols })
            .map((__, c) => `<td>${c === 0 ? `Row ${r + 1}` : ""}</td>`)
            .join("")}</tr>`
      )
      .join("");

    runCommand(
      "insertHTML",
      `<table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table><p></p>`
    );
    setShowTablePicker(false);
  };

  const handleInsertBox = () => {
    const sel = window.getSelection()?.toString().trim();
    const content = sel || "Highlighted note or summary...";
    runCommand(
      "insertHTML",
      `<div class="blog-box rounded-xl border border-[#34236C]/20 bg-[#F8F6FF] p-4 my-4"><p>${content}</p></div><p></p>`
    );
  };

  const applyHeading = (tag: "h2" | "h3" | "p") => {
    const el = editorRef.current;
    if (!el) return;

    const scrollParent = el.closest(".overflow-y-auto") as HTMLElement | null;
    const prevParentScroll = scrollParent?.scrollTop ?? 0;
    const prevEditorScroll = el.scrollTop;

    el.focus({ preventScroll: true });
    restoreSelection();

    const sel = window.getSelection();
    const range = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : null;
    const selectedText = range ? range.toString() : "";

    // Find enclosing block element inside the editor
    let blockNode: Node | null = range?.commonAncestorContainer ?? null;
    while (
      blockNode &&
      blockNode !== el &&
      !(
        blockNode.nodeType === Node.ELEMENT_NODE &&
        /^(P|DIV|H1|H2|H3|H4|LI|BLOCKQUOTE)$/i.test((blockNode as HTMLElement).tagName)
      )
    ) {
      blockNode = blockNode.parentNode;
    }

    const blockText = (blockNode?.textContent || "").trim();
    const isPartialSelection =
      tag !== "p" &&
      !!range &&
      !range.collapsed &&
      selectedText.trim().length > 0 &&
      blockText.length > selectedText.trim().length;

    if (isPartialSelection) {
      const escaped = selectedText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      document.execCommand("insertHTML", false, `<${tag}>${escaped}</${tag}>`);
    } else {
      document.execCommand("formatBlock", false, tag);
    }

    saveSelection();
    onChange(el.innerHTML);

    requestAnimationFrame(() => {
      el.scrollTop = prevEditorScroll;
      if (scrollParent) scrollParent.scrollTop = prevParentScroll;
    });
  };

  const handleLink = () => {
    saveSelection();
    const rawUrl = window.prompt("Enter link URL (e.g. /services/branding or https://example.com):");
    if (!rawUrl) return;
    const url = rawUrl.trim();
    const normalized =
      url.startsWith("/") || /^https?:\/\//i.test(url) ? url : `https://${url}`;
    runCommand("createLink", normalized);
  };

  const handleImage = () => {
    saveSelection();
    imageInputRef.current?.click();
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        const webpUrl = ctx
          ? (ctx.drawImage(img, 0, 0, canvas.width, canvas.height),
            canvas.toDataURL("image/webp", 0.82))
          : (reader.result as string);

        const alt = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") || "Blog image";
        runCommand("insertHTML", `<p><img src="${webpUrl}" alt="${alt}" /></p>`);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const toolbarButtons = [
    { label: "Bold", icon: Bold, onClick: () => runCommand("bold") },
    { label: "Italic", icon: Italic, onClick: () => runCommand("italic") },
    { label: "Normal", icon: Pilcrow, onClick: () => applyHeading("p") },
    { label: "H2", icon: Heading2, onClick: () => applyHeading("h2") },
    { label: "H3", icon: Heading3, onClick: () => applyHeading("h3") },
    { label: "Link", icon: Link2, onClick: handleLink },
    { label: "Image", icon: ImageIcon, onClick: handleImage },
    { label: "List", icon: List, onClick: () => runCommand("insertUnorderedList") },
    { label: "Quote", icon: Quote, onClick: () => runCommand("formatBlock", "blockquote") },
    { label: "Box", icon: Square, onClick: handleInsertBox },
    { label: "Table", icon: Table2, onClick: handleInsertTable },
  ];

  const plainText = (value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = plainText ? plainText.split(" ").length : 0;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#374151]">
          Content Editor <span className="text-red-500">*</span>
        </span>
        <div className="inline-flex rounded-lg border border-zinc-200 bg-[#F8F6FF] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setEditorMode("editor")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              editorMode === "editor"
                ? "bg-[#34236C] text-white"
                : "text-[#6B7280] hover:text-[#111111]"
            }`}
          >
            <FileEdit className="w-3.5 h-3.5" />
            Visual Editor
          </button>
          <button
            type="button"
            onClick={() => setEditorMode("table")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              editorMode === "table"
                ? "bg-[#34236C] text-white"
                : "text-[#6B7280] hover:text-[#111111]"
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            Table View
          </button>
          <button
            type="button"
            onClick={() => setEditorMode("preview")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
              editorMode === "preview"
                ? "bg-[#34236C] text-white"
                : "text-[#6B7280] hover:text-[#111111]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
        </div>
      </div>

      {editorMode === "table" ? (
        <BlogTableEditor value={value} onChange={onChange} />
      ) : editorMode === "preview" ? (
        <div
          className="border border-zinc-200 rounded-xl bg-white p-5 max-h-[420px] overflow-y-auto prose prose-zinc max-w-none text-sm text-[#374151] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#111111] [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#111111] [&_h3]:mt-4 [&_h3]:mb-2 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_li]:my-1 [&_blockquote]:border-l-4 [&_blockquote]:border-[#34236C] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#4B5563] [&_blockquote]:my-3 [&_a]:text-[#6A00FF] [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_th]:border [&_th]:border-zinc-300 [&_th]:bg-[#F5F2FF] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-bold [&_td]:border [&_td]:border-zinc-300 [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_.blog-box]:rounded-xl [&_.blog-box]:border [&_.blog-box]:border-[#34236C]/20 [&_.blog-box]:bg-[#F8F6FF] [&_.blog-box]:p-4 [&_.blog-box]:my-4 prose-img:rounded-xl prose-img:max-w-xs prose-img:max-h-[240px] prose-img:object-contain"
          dangerouslySetInnerHTML={{ __html: value || "<p>Nothing to preview yet.</p>" }}
        />
      ) : (
        <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageFileChange}
            className="hidden"
          />
          <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 px-3 py-2 bg-[#F8F6FF] border-b border-zinc-200">
            {toolbarButtons.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={btn.onClick}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#374151] bg-white border border-zinc-200/80 hover:border-[#34236C]/40 hover:text-[#34236C] transition-colors"
              >
                <btn.icon className="w-3.5 h-3.5" />
                <span>{btn.label}</span>
              </button>
            ))}
          </div>

          {showTablePicker && (
            <div className="flex flex-wrap items-center gap-3 px-3 py-2 bg-[#F2E8FF]/60 border-b border-zinc-200 text-xs">
              <span className="font-semibold text-[#34236C]">Insert Table:</span>
              <label className="inline-flex items-center gap-1.5 text-[#374151]">
                <span>Columns</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={tableDims.cols}
                  onChange={(e) =>
                    setTableDims((prev) => ({ ...prev, cols: Number(e.target.value) }))
                  }
                  className="w-14 bg-white border border-zinc-200 rounded-md px-2 py-1 text-xs focus:outline-none"
                />
              </label>
              <label className="inline-flex items-center gap-1.5 text-[#374151]">
                <span>Rows</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={tableDims.rows}
                  onChange={(e) =>
                    setTableDims((prev) => ({ ...prev, rows: Number(e.target.value) }))
                  }
                  className="w-14 bg-white border border-zinc-200 rounded-md px-2 py-1 text-xs focus:outline-none"
                />
              </label>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={confirmInsertTable}
                className="px-3 py-1 rounded-md bg-[#34236C] hover:bg-[#6A00FF] text-white font-semibold transition-colors"
              >
                Insert
              </button>
              <button
                type="button"
                onClick={() => setShowTablePicker(false)}
                className="px-2 py-1 rounded-md text-[#6B7280] hover:text-[#111111]"
              >
                Cancel
              </button>
            </div>
          )}

          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onChange((e.currentTarget as HTMLDivElement).innerHTML)}
            onPaste={handlePaste}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            data-placeholder="Write your blog content here... Use headings, paragraphs, images, bullet points, and quotations."
            className="min-h-[260px] max-h-[420px] overflow-y-auto px-4 py-3 text-sm text-[#111111] leading-relaxed focus:outline-none prose prose-zinc max-w-none [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#111111] [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#111111] [&_h3]:mt-4 [&_h3]:mb-1.5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_li]:my-1 [&_blockquote]:border-l-4 [&_blockquote]:border-[#34236C] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#4B5563] [&_blockquote]:my-3 [&_a]:text-[#6A00FF] [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_th]:border [&_th]:border-zinc-300 [&_th]:bg-[#F5F2FF] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-bold [&_td]:border [&_td]:border-zinc-300 [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_td]:min-w-[80px] [&_.blog-box]:rounded-xl [&_.blog-box]:border [&_.blog-box]:border-[#34236C]/20 [&_.blog-box]:bg-[#F8F6FF] [&_.blog-box]:p-4 [&_.blog-box]:my-4 prose-img:rounded-xl prose-img:max-w-xs prose-img:max-h-[240px] prose-img:object-contain empty:before:content-[attr(data-placeholder)] empty:before:text-[#9CA3AF]"
          />

          <div className="flex items-center justify-between px-4 py-2 bg-[#F8F6FF] border-t border-zinc-200 text-[11px] text-[#6B7280]">
            <span>Tip: Paste directly from ChatGPT, Docs, or Notion to keep headings, lists, and tables.</span>
            <span className="font-medium text-[#34236C] whitespace-nowrap">
              {wordCount} words · ~{readMinutes} min read
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
