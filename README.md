# 📝 Markdown Blog Editor

A modern, feature-rich web-based markdown editor built with React and TypeScript. Write content using Markdown syntax and see a live preview of how the final output will appear as a blog post.

## ✨ Features

### 🎯 Core Features

- **Two-Pane Layout**: Split-screen editor with markdown input on the left and live HTML preview on the right
- **Live Markdown Parsing**: Real-time conversion of markdown to HTML using the `marked` library
- **Auto-Save**: Automatically saves your draft to localStorage as you type
- **Theme Toggle**: Switch between light and dark modes with persistent preference storage
- **Export Options**: Download your content as `.md` or `.html` files

### 🛠️ Toolbar Features

- **Formatting Tools**: Quick buttons for bold, italic, inline code, and links
- **Header Insertion**: One-click insertion of H1, H2, and H3 headers
- **List Tools**: Easy insertion of ordered and unordered lists, plus blockquotes
- **Code Blocks**: Insert code blocks with proper syntax highlighting
- **Action Buttons**: Save draft, export to markdown/HTML, and theme toggle

### 📱 Responsive Design

- Mobile-friendly layout that adapts to different screen sizes
- Collapsible toolbar for smaller screens
- Touch-friendly interface

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd markdown-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── EditorPane.tsx      # Markdown input component
│   ├── EditorPane.css      # Editor styling
│   ├── PreviewPane.tsx     # HTML preview component
│   ├── PreviewPane.css     # Preview styling
│   ├── Toolbar.tsx         # Formatting toolbar
│   └── Toolbar.css         # Toolbar styling
├── utils/
│   ├── markdownParser.ts   # Markdown parsing utilities
│   ├── fileExport.ts       # File export functionality
│   └── storage.ts          # localStorage utilities
├── App.tsx                 # Main application component
├── App.css                 # Main application styles
└── index.tsx               # Application entry point
```

## 🎨 Supported Markdown Features

- **Headers**: `# H1`, `## H2`, `### H3`, etc.
- **Text Formatting**: `**bold**`, `*italic*`, `` `code` ``
- **Lists**: `- unordered` and `1. ordered`
- **Links**: `[text](url)`
- **Images**: `![alt](url)`
- **Code Blocks**: ` ` ```
- **Blockquotes**: `> quote`
- **Tables**: Standard markdown table syntax
- **Line Breaks**: GitHub Flavored Markdown support

## 🛠️ Built With

- **React 19** - Frontend framework
- **TypeScript** - Type safety and better development experience
- **Marked** - Markdown parser
- **FileSaver.js** - File download functionality
- **CSS Modules** - Component-scoped styling

## 📦 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🎯 Usage

1. **Writing**: Type your markdown content in the left pane
2. **Preview**: See the live HTML preview in the right pane
3. **Formatting**: Use the toolbar buttons to quickly insert markdown syntax
4. **Saving**: Your content is automatically saved to localStorage
5. **Exporting**: Use the export buttons to download as `.md` or `.html`
6. **Theme**: Toggle between light and dark modes using the theme button

## 🔧 Customization

### Adding New Markdown Features

To add support for additional markdown features, modify the `markdownParser.ts` file and update the toolbar in `Toolbar.tsx`.

### Styling

The application uses CSS modules for styling. Each component has its own CSS file that can be customized to match your design preferences.

### Storage

The app uses localStorage for persistence. You can modify the storage utilities in `storage.ts` to use different storage mechanisms.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Marked](https://marked.js.org/) for markdown parsing
- [FileSaver.js](https://github.com/eligrey/FileSaver.js/) for file download functionality
- GitHub's design system for inspiration on the UI/UX

## 📞 Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
