import React, { useRef, useState } from "react";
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
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertAtCursor = (before: string, after = "", placeholder = "") => {
    const el = textareaRef.current;
    if (!el) return;

    const prevScrollTop = el.scrollTop;
    const scrollParent = el.closest(".overflow-y-auto") as HTMLElement | null;
    const prevParentScrollTop = scrollParent?.scrollTop ?? 0;

    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || placeholder;
    const nextValue = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(nextValue);

    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      const cursorStart = start + before.length;
      const cursorEnd = cursorStart + selected.length;
      el.setSelectionRange(cursorStart, cursorEnd);
      el.scrollTop = prevScrollTop;
      if (scrollParent) scrollParent.scrollTop = prevParentScrollTop;
    });
  };

  const handleLink = () => {
    const url = window.prompt("Enter link URL (e.g. https://example.com):");
    if (!url) return;
    insertAtCursor(`<a href="${url}" target="_blank" rel="noopener noreferrer">`, "</a>", "link text");
  };

  const handleImage = () => {
    const url = window.prompt("Enter image URL:");
    if (!url) return;
    const alt = window.prompt("Enter image alt text (optional):") || "Blog image";
    insertAtCursor(`<img src="${url}" alt="${alt}" />\n`, "", "");
  };

  const toolbarButtons = [
    {
      label: "Bold",
      icon: Bold,
      onClick: () => insertAtCursor("<strong>", "</strong>", "bold text"),
    },
    {
      label: "Italic",
      icon: Italic,
      onClick: () => insertAtCursor("<em>", "</em>", "italic text"),
    },
    {
      label: "H2",
      icon: Heading2,
      onClick: () => insertAtCursor("<h2>", "</h2>\n", "Section Heading"),
    },
    {
      label: "H3",
      icon: Heading3,
      onClick: () => insertAtCursor("<h3>", "</h3>\n", "Subheading"),
    },
    {
      label: "Link",
      icon: Link2,
      onClick: handleLink,
    },
    {
      label: "Image",
      icon: ImageIcon,
      onClick: handleImage,
    },
    {
      label: "List",
      icon: List,
      onClick: () => insertAtCursor("<ul>\n  <li>", "</li>\n</ul>\n", "List item"),
    },
    {
      label: "Quote",
      icon: Quote,
      onClick: () => insertAtCursor("<blockquote>", "</blockquote>\n", "Quote text"),
    },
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
            Rich Toolbar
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
          <div className="flex flex-wrap items-center gap-1 px-3 py-2 bg-[#F8F6FF] border-b border-zinc-200">
            {toolbarButtons.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={btn.onClick}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#374151] bg-white border border-zinc-200/80 hover:border-[#34236C]/40 hover:text-[#34236C] transition-colors"
              >
                <btn.icon className="w-3.5 h-3.5" />
                <span>{btn.label}</span>
              </button>
            ))}
          </div>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required
            rows={10}
            placeholder="Write your blog content here...&#10;Use headings, paragraphs, images, bullet points, tables and quotations to create a well-structured article."
            className="w-full bg-white text-[#111111] px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-0 resize-y"
          />
        </div>
      )}
    </div>
  );
};

