import React from "react";
import "./Toolbar.css";

interface ToolbarProps {
  onInsertText: (text: string) => void;
  onSaveDraft: () => void;
  onExportMarkdown: () => void;
  onExportHtml: () => void;
  onToggleTheme: () => void;
  theme: "light" | "dark";
}

const Toolbar: React.FC<ToolbarProps> = ({
  onInsertText,
  onSaveDraft,
  onExportMarkdown,
  onExportHtml,
  onToggleTheme,
  theme,
}) => {
  const insertAtCursor = (text: string) => {
    onInsertText(text);
  };

  return (
    <div className={`toolbar ${theme}`}>
      <div className="toolbar-section">
        <h4>Formatting</h4>
        <div className="button-group">
          <button
            onClick={() => insertAtCursor("**Bold**")}
            title="Bold"
            className="toolbar-btn"
          >
            B
          </button>
          <button
            onClick={() => insertAtCursor("*Italic*")}
            title="Italic"
            className="toolbar-btn"
          >
            I
          </button>
          <button
            onClick={() => insertAtCursor("`Code`")}
            title="Inline Code"
            className="toolbar-btn"
          >
            {"</>"}
          </button>
          <button
            onClick={() => insertAtCursor("[Link](url)")}
            title="Link"
            className="toolbar-btn"
          >
            🔗
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Headers</h4>
        <div className="button-group">
          <button
            onClick={() => insertAtCursor("# Heading 1")}
            title="Heading 1"
            className="toolbar-btn"
          >
            H1
          </button>
          <button
            onClick={() => insertAtCursor("## Heading 2")}
            title="Heading 2"
            className="toolbar-btn"
          >
            H2
          </button>
          <button
            onClick={() => insertAtCursor("### Heading 3")}
            title="Heading 3"
            className="toolbar-btn"
          >
            H3
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Lists</h4>
        <div className="button-group">
          <button
            onClick={() => insertAtCursor("- List item")}
            title="Unordered List"
            className="toolbar-btn"
          >
            •
          </button>
          <button
            onClick={() => insertAtCursor("1. List item")}
            title="Ordered List"
            className="toolbar-btn"
          >
            1.
          </button>
          <button
            onClick={() => insertAtCursor("> Blockquote")}
            title="Blockquote"
            className="toolbar-btn"
          >
            "
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Code</h4>
        <div className="button-group">
          <button
            onClick={() => insertAtCursor("```\nCode block\n```")}
            title="Code Block"
            className="toolbar-btn"
          >
            {"{ }"}
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Actions</h4>
        <div className="button-group">
          <button
            onClick={onSaveDraft}
            title="Save Draft"
            className="toolbar-btn action-btn"
          >
            💾 Save
          </button>
          <button
            onClick={onExportMarkdown}
            title="Export as Markdown"
            className="toolbar-btn action-btn"
          >
            📄 MD
          </button>
          <button
            onClick={onExportHtml}
            title="Export as HTML"
            className="toolbar-btn action-btn"
          >
            🌐 HTML
          </button>
          <button
            onClick={onToggleTheme}
            title="Toggle Theme"
            className="toolbar-btn action-btn"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
