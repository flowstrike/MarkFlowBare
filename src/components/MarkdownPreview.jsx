import React, { useMemo } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { useTheme } from '../context/ThemeContext';
import MermaidView from './MermaidView';

function parseMermaidBlocks(mdText) {
  const blocks = [];
  let idx = 0;
  const processed = mdText.replace(/```mermaid\n([\s\S]*?)```/g, (_, code) => {
    const key = `__MERMAID_${idx++}__`;
    blocks.push({ key, code: code.trim() });
    return `\`\`\`\n${key}\n\`\`\``;
  });
  return { processed, blocks };
}

export default function MarkdownPreview({ content }) {
  const { colors, theme } = useTheme();
  const styles = makeStyles(colors);

  const { processed, blocks } = useMemo(() => parseMermaidBlocks(content || ''), [content]);

  const markdownStyles = useMemo(() => ({
    body: { color: colors.textPrimary, backgroundColor: colors.bgPrimary },
    heading1: { color: colors.accentBlue, fontSize: 26, fontWeight: '700', marginBottom: 8, marginTop: 16, borderBottomWidth: 2, borderBottomColor: colors.borderPrimary, paddingBottom: 6 },
    heading2: { color: colors.textPrimary, fontSize: 20, fontWeight: '700', marginBottom: 6, marginTop: 14, borderBottomWidth: 1, borderBottomColor: colors.borderPrimary, paddingBottom: 4 },
    heading3: { color: colors.textPrimary, fontSize: 17, fontWeight: '600', marginBottom: 4, marginTop: 12 },
    heading4: { color: colors.textPrimary, fontSize: 15, fontWeight: '600', marginBottom: 4, marginTop: 10 },
    paragraph: { color: colors.textSecondary, fontSize: 15, lineHeight: 24, marginBottom: 8 },
    link: { color: colors.textLink },
    blockquote: { backgroundColor: colors.bgTertiary, borderLeftColor: colors.accentBlue, borderLeftWidth: 4, paddingHorizontal: 14, paddingVertical: 8, marginVertical: 8, borderRadius: 4 },
    code_inline: { backgroundColor: colors.codeBg, color: colors.codeText, fontFamily: 'monospace', fontSize: 13, borderRadius: 4, paddingHorizontal: 4 },
    fence: { backgroundColor: colors.bgSecondary, borderRadius: 8, padding: 14, marginVertical: 10 },
    code_block: { color: colors.textPrimary, fontFamily: 'monospace', fontSize: 13 },
    table: { borderWidth: 1, borderColor: colors.borderPrimary, marginVertical: 10 },
    thead: { backgroundColor: colors.bgTertiary },
    th: { padding: 10, color: colors.textPrimary, fontWeight: '600', borderWidth: 1, borderColor: colors.borderPrimary },
    td: { padding: 8, color: colors.textSecondary, borderWidth: 1, borderColor: colors.borderPrimary },
    bullet_list: { color: colors.textSecondary },
    ordered_list: { color: colors.textSecondary },
    list_item: { color: colors.textSecondary, fontSize: 15, lineHeight: 24 },
    hr: { borderColor: colors.borderPrimary, borderTopWidth: 2, marginVertical: 16 },
    strong: { color: colors.textPrimary, fontWeight: '700' },
    em: { color: colors.textSecondary, fontStyle: 'italic' },
  }), [colors]);

  const rules = useMemo(() => ({
    fence: (node, children, parent, markdownStyles) => {
      const codeContent = node.content?.trim() || '';
      const mBlock = blocks.find((b) => codeContent === b.key);
      if (mBlock) {
        return (
          <View key={node.key} style={styles.mermaidWrapper}>
            <MermaidView code={mBlock.code} theme={theme} />
          </View>
        );
      }
      const { Text, View: RNView } = require('react-native');
      return (
        <RNView key={node.key} style={markdownStyles._VIEW_SAFE_fence}>
          <Text style={markdownStyles._VIEW_SAFE_code_block}>{node.content}</Text>
        </RNView>
      );
    },
  }), [blocks, theme, styles]);

  return (
    <ScrollView style={[styles.scroll, { backgroundColor: colors.bgPrimary }]} contentContainerStyle={styles.contentContainer}>
      <Markdown style={markdownStyles} rules={rules}>
        {processed}
      </Markdown>
    </ScrollView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  scroll: { flex: 1 },
  contentContainer: { padding: 20, paddingBottom: 40 },
  mermaidWrapper: { marginVertical: 12, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderPrimary },
});
