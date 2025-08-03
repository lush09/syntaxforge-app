import React, { forwardRef } from "react";
import "./EditorPane.css";

interface EditorPaneProps {
  content: string;
  onContentChange: (content: string) => void;
  theme: "light" | "dark";
}

const EditorPane = forwardRef<HTMLTextAreaElement, EditorPaneProps>(
  ({ content, onContentChange, theme }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onContentChange(e.target.value);
    };

    return (
      <div className={`editor-pane ${theme}`}>
        <div className="editor-header">
          <h3>Editor</h3>
          <span className="char-count">{content.length} characters</span>
        </div>
        <textarea
          ref={ref}
          className="markdown-editor"
          value={content}
          onChange={handleChange}
          placeholder="Start writing your markdown here...
          
# Heading 1
## Heading 2

**Bold text** and *italic text*

- List item 1
- List item 2

```javascript
// Code block
console.log('Hello World!');
```

> This is a blockquote

[Link text](https://example.com)

![Alt text](image-url)"
          spellCheck="false"
          autoFocus
        />
      </div>
    );
  }
);

EditorPane.displayName = "EditorPane";

export default EditorPane;
