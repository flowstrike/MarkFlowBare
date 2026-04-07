import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function Toolbar({
  filename,
  onFilenameChange,
  onFilenameBlur,
  onToggleSidebar,
  onExport,
  onImport,
  exportLoading,
}) {
  const { colors, theme, toggleTheme } = useTheme();
  const styles = makeStyles(colors);

  return (
    <View style={styles.toolbar}>
      <View style={styles.left}>
        <TouchableOpacity style={styles.iconBtn} onPress={onToggleSidebar} activeOpacity={0.7}>
          <Text style={styles.iconBtnText}>☰</Text>
        </TouchableOpacity>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>M</Text>
          </View>
          <Text style={styles.brandName}>MarkFlow</Text>
        </View>
      </View>

      <TextInput
        style={styles.filenameInput}
        value={filename}
        onChangeText={onFilenameChange}
        onBlur={onFilenameBlur}
        onSubmitEditing={onFilenameBlur}
        placeholder="File name…"
        placeholderTextColor={colors.textMuted}
        returnKeyType="done"
      />

      <View style={styles.right}>
        <TouchableOpacity style={styles.iconBtn} onPress={onImport} activeOpacity={0.7}>
          <Text style={styles.iconBtnText}>↗</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn} onPress={toggleTheme} activeOpacity={0.7}>
          <Text style={styles.iconBtnText}>{theme === 'dark' ? '☀' : '☾'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.exportBtn, exportLoading && styles.exportBtnDisabled]}
          onPress={onExport}
          disabled={exportLoading}
          activeOpacity={0.7}
        >
          <Text style={styles.exportBtnText}>
            {exportLoading ? '⏳' : 'Export'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    toolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 56,
      paddingHorizontal: 10,
      backgroundColor: colors.bgSecondary,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderPrimary,
      gap: 8,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.08,
          shadowRadius: 2,
        },
        android: { elevation: 3 },
      }),
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    logo: {
      width: 26,
      height: 26,
      borderRadius: 6,
      backgroundColor: colors.accentBlue,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      color: '#fff',
      fontWeight: '800',
      fontSize: 13,
    },
    brandName: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.accentBlue,
      letterSpacing: -0.3,
    },
    filenameInput: {
      flex: 1,
      height: 34,
      backgroundColor: colors.bgTertiary,
      borderWidth: 1,
      borderColor: colors.borderPrimary,
      borderRadius: 8,
      paddingHorizontal: 10,
      color: colors.textPrimary,
      fontSize: 13,
      fontWeight: '500',
      minWidth: 0,
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    iconBtn: {
      width: 34,
      height: 34,
      borderRadius: 8,
      backgroundColor: colors.bgTertiary,
      borderWidth: 1,
      borderColor: colors.borderPrimary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconBtnText: {
      fontSize: 17,
      color: colors.textSecondary,
    },
    exportBtn: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 8,
      backgroundColor: colors.accentBlue,
    },
    exportBtnDisabled: {
      opacity: 0.5,
    },
    exportBtnText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 13,
    },
  });
