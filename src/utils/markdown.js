import { marked } from 'marked';

export function parseMarkdown(mdText) {
  try {
    return marked.parse(mdText || '', { async: false });
  } catch (error) {
    console.error('Markdown parse error:', error);
    return '<p>Error parsing markdown</p>';
  }
}
