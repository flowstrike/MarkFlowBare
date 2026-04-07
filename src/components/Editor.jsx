import React, { useRef, useCallback } from 'react';
import {
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

const FORMAT_BUTTONS = [
  { id: 'bold', label: 'B', before: '**', after: '**', bold: true },
  { id: 'italic', label: 'I', before: '_', after: '_', italic: true },
  { id: 'code', label: '{ }', before: '`', after: '`', mono: true },
  { id: 'h1', label: 'H1', before: '# ', after: '' },
  { id: 'h2', label: 'H2', before: '## ', after: '' },
  { id: 'link', label: '🔗', before: '[', after: '](url)' },
  { id: 'bullet', label: '• List', before: '- ', after: '' },
  { id: 'quote', label: '❝', before: '> ', after: '' },
  { id: 'hr', label: '—', before: '\n---\n', after: '' },
  { id: 'mermaid', label: '⬡ Mermaid', before: '```mermaid\nflowchart LR\n  A --> B\n', after: '\n```' },
];

export default function Editor({ value, onChange }) {
  const { colors } = useTheme();
  const inputRef = useRef(null);
  const selectionRef = useRef({ start: 0, end: 0 });

  const handleSelectionChange = useCallback(({ nativeEvent: { selection } }) => {
    selectionRef.current = selection;
  }, []);

  const insertFormat = useCallback((before, after) => {
    const { start, end } = selectionRef.current;
    const selected = value.slice(start, end);
    const newText =
      value.slice(0, start) +
      before +
      (selected || 'text') +
      after +
      value.slice(end);
    onChange(newText);
    inputRef.current?.focus();
  }, [value, onChange]);

  const styles = makeStyles(colors);

  return (
    <View style={styles.container}>
      {/* Format toolbar */}
      <View style={styles.formatBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.formatBarContent}>
          {FORMAT_BUTTONS.map((btn) => (
            <TouchableOpacity
              key={btn.id}
              style={styles.fmtBtn}
              onPress={() => insertFormat(btn.before, btn.after)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.fmtBtnText,
                btn.bold && { fontWeight: '700' },
                btn.italic && { fontStyle: 'italic' },
                btn.mono && { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
              ]}>
                {btn.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Text input */}
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={value}
        onChangeText={onChange}
        onSelectionChange={handleSelectionChange}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        textAlignVertical="top"
        scrollEnabled
        placeholder="Start writing Markdown here…"
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.accentBlue}
      />
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  formatBar: {
    backgroundColor: colors.bgSecondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderPrimary,
    height: 44,
  },
  formatBarContent: {
    alignItems: 'center',
    paddingHorizontal: 8,
    gap: 4,
  },
  fmtBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: colors.bgTertiary,
    borderWidth: 1,
    borderColor: colors.borderPrimary,
    marginHorizontal: 2,
  },
  fmtBtnText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    padding: 16,
    color: colors.textPrimary,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 14,
    lineHeight: 22,
    backgroundColor: colors.bgPrimary,
  },
});
