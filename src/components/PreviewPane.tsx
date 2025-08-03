import React, { useState, useEffect } from "react";
import { parseMarkdown, sanitizeHtml } from "../utils/markdownParser";
import "./PreviewPane.css";

interface PreviewPaneProps {
  content: string;
  theme: "light" | "dark";
}

const PreviewPane: React.FC<PreviewPaneProps> = ({ content, theme }) => {
  const [parsedHtml, setParsedHtml] = useState<string>("");

  useEffect(() => {
    const parseContent = async () => {
      try {
        const html = await parseMarkdown(content);
        const sanitized = sanitizeHtml(html);
        setParsedHtml(sanitized);
      } catch (error) {
        console.error("Error parsing markdown:", error);
        setParsedHtml(content);
      }
    };

    parseContent();
  }, [content]);

  return (
    <div className={`preview-pane ${theme}`}>
      <div className="preview-header">
        <h3>Preview</h3>
        <span className="word-count">
          {content.trim() ? content.trim().split(/\s+/).length : 0} words
        </span>
      </div>
      <div
        className="markdown-preview"
        dangerouslySetInnerHTML={{ __html: parsedHtml }}
      />
    </div>
  );
};

export default PreviewPane;
