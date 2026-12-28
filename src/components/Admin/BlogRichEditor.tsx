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
  FileEdit,
} from "lucide-react";
import { BlogTableEditor } from "@/components/Admin/BlogTableEditor";

interface BlogRichEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export const BlogRichEditor = ({ value, onChange }: BlogRichEditorProps) => {
  const [editorMode, setEditorMode] = useState<"editor" | "table">("editor");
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

  const handleLink = () => {
    saveSelection();
    const url = window.prompt("Enter link URL (e.g. https://example.com):");
    if (!url) return;
    runCommand("createLink", url);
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
    { label: "H2", icon: Heading2, onClick: () => runCommand("formatBlock", "<h2>") },
    { label: "H3", icon: Heading3, onClick: () => runCommand("formatBlock", "<h3>") },
    { label: "Link", icon: Link2, onClick: handleLink },
    { label: "Image", icon: ImageIcon, onClick: handleImage },
    { label: "List", icon: List, onClick: () => runCommand("insertUnorderedList") },
    { label: "Quote", icon: Quote, onClick: () => runCommand("formatBlock", "<blockquote>") },
  ];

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
        </div>
      </div>

      {editorMode === "table" ? (
        <BlogTableEditor value={value} onChange={onChange} />
      ) : (
        <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageFileChange}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-1 px-3 py-2 bg-[#F8F6FF] border-b border-zinc-200">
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

          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onChange((e.currentTarget as HTMLDivElement).innerHTML)}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            data-placeholder="Write your blog content here... Use headings, paragraphs, images, bullet points, and quotations."
            className="min-h-[260px] max-h-[420px] overflow-y-auto px-4 py-3 text-sm text-[#111111] leading-relaxed focus:outline-none prose prose-zinc max-w-none prose-h2:font-display prose-h2:text-xl prose-h2:font-semibold prose-h3:font-display prose-h3:text-lg prose-h3:font-semibold prose-img:rounded-xl prose-img:max-w-xs prose-img:max-h-[240px] prose-img:object-contain empty:before:content-[attr(data-placeholder)] empty:before:text-[#9CA3AF]"
          />
        </div>
      )}
    </div>
  );
};
