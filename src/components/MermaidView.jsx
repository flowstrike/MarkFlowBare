import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import { useTheme } from '../context/ThemeContext';

export default function MermaidView({ code, theme }) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          background: ${colors.bgSecondary};
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          min-height: 100vh;
        }
        .mermaid svg { max-width: 100%; height: auto; }
      </style>
    </head>
    <body>
      <div class="mermaid">${code}</div>
      <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
      <script>
        mermaid.initialize({
          startOnLoad: true,
          theme: '${theme === 'dark' ? 'dark' : 'default'}',
          securityLevel: 'loose',
          fontFamily: '-apple-system, sans-serif',
        });
      </script>
    </body>
    </html>
  `;

  return (
    <View style={[styles.container, { backgroundColor: colors.bgSecondary }]}>
      <WebView
        source={{ html }}
        style={[styles.webview, { width: width - 40 }]}
        scrollEnabled={false}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 240, borderRadius: 12, overflow: 'hidden' },
  webview: { flex: 1, backgroundColor: 'transparent' },
});
