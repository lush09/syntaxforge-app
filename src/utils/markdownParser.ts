import { marked } from 'marked';

// Configure marked options
marked.setOptions({
  breaks: true, // Convert line breaks to <br>
  gfm: true, // GitHub Flavored Markdown
});

export const parseMarkdown = async (markdown: string): Promise<string> => {
  try {
    return await marked(markdown);
  } catch (error) {
    console.error('Error parsing markdown:', error);
    return markdown; // Return original text if parsing fails
  }
};

export const sanitizeHtml = (html: string): string => {
  // Basic HTML sanitization - in a production app, you'd want a more robust solution
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
}; 