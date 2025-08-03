import React, { useState, useEffect, useRef } from "react";
import EditorPane from "./components/EditorPane";
import PreviewPane from "./components/PreviewPane";
import Toolbar from "./components/Toolbar";
import { saveDraft, loadDraft, saveTheme, loadTheme } from "./utils/storage";
import { exportAsMarkdown, exportAsHtml } from "./utils/fileExport";
import { parseMarkdown } from "./utils/markdownParser";
import "./App.css";

function App() {
  const [content, setContent] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load saved draft and theme on component mount
  useEffect(() => {
    const savedDraft = loadDraft();
    const savedTheme = loadTheme();

    if (savedDraft) {
      setContent(savedDraft);
    }
    setTheme(savedTheme);
  }, []);

  // Apply theme to body element
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Auto-save draft when content changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (content) {
        saveDraft(content);
      }
    }, 1000); // Save after 1 second of inactivity

    return () => clearTimeout(timeoutId);
  }, [content]);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  const handleSaveDraft = () => {
    saveDraft(content);
    // Show a brief notification (you could add a toast notification here)
    console.log("Draft saved!");
  };

  const handleExportMarkdown = () => {
    const filename = `markdown-${new Date().toISOString().split("T")[0]}.md`;
    exportAsMarkdown(content, filename);
  };

  const handleExportHtml = async () => {
    try {
      const parsedHtml = await parseMarkdown(content);
      const filename = `markdown-${
        new Date().toISOString().split("T")[0]
      }.html`;
      exportAsHtml(parsedHtml, filename);
    } catch (error) {
      console.error("Error exporting HTML:", error);
    }
  };

  const handleToggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    saveTheme(newTheme);
  };

  const handleInsertText = (text: string) => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent =
        content.substring(0, start) + text + content.substring(end);

      setContent(newContent);

      // Set cursor position after inserted text
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + text.length, start + text.length);
      }, 0);
    }
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <div className="header-content">
          <img
            src="/syntaxforge-logo.png"
            alt="SyntaxForge Logo"
            className="app-logo"
          />
          <div className="header-text">
            <h1>Markdown Blog Editor</h1>
            <p>Write, preview, and export your markdown content</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Toolbar
          onInsertText={handleInsertText}
          onSaveDraft={handleSaveDraft}
          onExportMarkdown={handleExportMarkdown}
          onExportHtml={handleExportHtml}
          onToggleTheme={handleToggleTheme}
          theme={theme}
        />

        <div className="editor-container">
          <EditorPane
            ref={textareaRef}
            content={content}
            onContentChange={handleContentChange}
            theme={theme}
          />
          <PreviewPane content={content} theme={theme} />
        </div>
      </main>
    </div>
  );
}

export default App;
