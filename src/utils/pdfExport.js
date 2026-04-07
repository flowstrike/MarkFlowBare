import Share from 'react-native-share';
import { NativeModules } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

const STYLES = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 15px; line-height: 1.8; color: #1f2328; padding: 48px; max-width: 860px; margin: 0 auto; background: #fff; }
  h1 { font-size: 2em; margin: 0.8em 0 0.4em; color: #0969da; border-bottom: 2px solid #d0d7de; padding-bottom: 0.3em; }
  h2 { font-size: 1.5em; margin: 1em 0 0.4em; border-bottom: 1px solid #d0d7de; padding-bottom: 0.2em; }
  h3 { font-size: 1.25em; margin: 1em 0 0.3em; }
  p { margin: 0.6em 0; color: #444; }
  code { font-family: 'Courier New', monospace; font-size: 0.875em; background: #f6f8fa; border: 1px solid #d0d7de; border-radius: 4px; padding: 2px 6px; color: #8250df; }
  pre { background: #f6f8fa; border: 1px solid #d0d7de; border-radius: 8px; padding: 16px; overflow: auto; margin: 1em 0; }
  pre code { background: none; border: none; padding: 0; color: #1f2328; }
  blockquote { border-left: 4px solid #0969da; background: #f0f6ff; padding: 12px 16px; margin: 1em 0; color: #636c76; border-radius: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 0.95em; }
  th { background: #f6f8fa; font-weight: 600; padding: 10px 14px; border: 1px solid #d0d7de; text-align: left; }
  td { padding: 8px 14px; border: 1px solid #d0d7de; }
  img { max-width: 100%; border-radius: 8px; }
  a { color: #0969da; text-decoration: none; }
  ul, ol { padding-left: 2em; margin: 0.5em 0; }
  li { margin: 0.3em 0; }
  hr { border: none; border-top: 2px solid #d0d7de; margin: 1.5em 0; }
`;

function buildFullHtml(bodyContent) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${STYLES}</style>
</head>
<body>${bodyContent}</body>
</html>`;
}

async function generatePdf(htmlContent, filename) {
  const HtmlToPdf = NativeModules.HtmlToPdf || NativeModules.RNHTMLtoPDF;
  if (!HtmlToPdf || typeof HtmlToPdf.convert !== 'function') {
    throw new Error('PDF generation not available');
  }
  const result = await HtmlToPdf.convert({ html: htmlContent, fileName: filename });
  return result.filePath || result;
}

const DOWNLOADS = '/storage/emulated/0/Download';

async function safeUnlink(path) {
  try {
    const exists = await ReactNativeBlobUtil.fs.isExists(path);
    if (exists) await ReactNativeBlobUtil.fs.unlink(path);
  } catch (e) {}
}

async function scanFile(path, mime) {
  try {
    await ReactNativeBlobUtil.fs.scanFile([{ path: path, mime: mime }]);
  } catch (e) {}
}

export async function sharePDF(htmlContent, filename) {
  const fullHtml = buildFullHtml(htmlContent);
  const pdfPath = await generatePdf(fullHtml, filename);
  try {
    await Share.open({
      url: 'file://' + pdfPath,
      title: 'Share ' + filename + '.pdf',
      type: 'application/pdf',
      failOnCancel: false,
    });
  } catch (e) {}
  return pdfPath;
}

export async function downloadPDF(htmlContent, filename) {
  const fullHtml = buildFullHtml(htmlContent);
  const pdfPath = await generatePdf(fullHtml, filename);
  var destPath = DOWNLOADS + '/' + filename + '.pdf';
  await safeUnlink(destPath);
  await ReactNativeBlobUtil.fs.cp(pdfPath, destPath);
  await scanFile(destPath, 'application/pdf');
  return destPath;
}

export async function shareHTML(htmlContent, filename) {
  var fullHtml = buildFullHtml(htmlContent);
  var destPath = DOWNLOADS + '/' + filename + '.html';
  await safeUnlink(destPath);
  await ReactNativeBlobUtil.fs.writeFile(destPath, fullHtml, 'utf8');
  await scanFile(destPath, 'text/html');
  try {
    await Share.open({
      url: 'file://' + destPath,
      title: 'Share ' + filename + '.html',
      type: 'text/html',
      failOnCancel: false,
    });
  } catch (e) {}
  return destPath;
}

export async function downloadHTML(htmlContent, filename) {
  var fullHtml = buildFullHtml(htmlContent);
  var destPath = DOWNLOADS + '/' + filename + '.html';
  await safeUnlink(destPath);
  await ReactNativeBlobUtil.fs.writeFile(destPath, fullHtml, 'utf8');
  await scanFile(destPath, 'text/html');
  return destPath;
}
