import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const OPTIONS = [
  { id: 'share-pdf', label: 'Share as PDF', icon: '📄', description: 'Generate PDF and share via apps' },
  { id: 'download-pdf', label: 'Download PDF', icon: '⬇️', description: 'Save PDF to Downloads folder' },
  { id: 'share-html', label: 'Share as HTML', icon: '🌐', description: 'Share styled HTML via apps' },
  { id: 'download-html', label: 'Download HTML', icon: '⬇️', description: 'Save HTML to Downloads folder' },
];

export default function ExportPicker({ visible, onSelect, onClose, loading }) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Export</Text>

          <Text style={styles.sectionLabel}>PDF</Text>
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.formatItem}
              onPress={() => onSelect('share-pdf')}
              disabled={loading}
              activeOpacity={0.7}
            >
              <Text style={styles.formatIcon}>📄</Text>
              <View style={styles.formatInfo}>
                <Text style={styles.formatLabel}>Share as PDF</Text>
                <Text style={styles.formatDesc}>Generate PDF and share via apps</Text>
              </View>
              <Text style={styles.formatArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.formatItem, styles.downloadItem]}
              onPress={() => onSelect('download-pdf')}
              disabled={loading}
              activeOpacity={0.7}
            >
              <Text style={styles.formatIcon}>⬇️</Text>
              <View style={styles.formatInfo}>
                <Text style={styles.formatLabel}>Download PDF</Text>
                <Text style={styles.formatDesc}>Save PDF to Downloads folder</Text>
              </View>
              <Text style={styles.formatArrow}>›</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionLabel}>HTML</Text>
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.formatItem}
              onPress={() => onSelect('share-html')}
              disabled={loading}
              activeOpacity={0.7}
            >
              <Text style={styles.formatIcon}>🌐</Text>
              <View style={styles.formatInfo}>
                <Text style={styles.formatLabel}>Share as HTML</Text>
                <Text style={styles.formatDesc}>Share styled HTML via apps</Text>
              </View>
              <Text style={styles.formatArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.formatItem, styles.downloadItem]}
              onPress={() => onSelect('download-html')}
              disabled={loading}
              activeOpacity={0.7}
            >
              <Text style={styles.formatIcon}>⬇️</Text>
              <View style={styles.formatInfo}>
                <Text style={styles.formatLabel}>Download HTML</Text>
                <Text style={styles.formatDesc}>Save HTML to Downloads folder</Text>
              </View>
              <Text style={styles.formatArrow}>›</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
      backgroundColor: colors.bgSecondary,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 24,
      maxHeight: '80%',
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.borderPrimary,
      alignSelf: 'center',
      marginBottom: 16,
    },
    title: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
      marginBottom: 12,
    },
    sectionLabel: {
      fontSize: 11,
      fontWeight: '700',
      color: colors.textMuted,
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 8,
    },
    section: {
      marginBottom: 16,
    },
    formatItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 10,
      backgroundColor: colors.bgTertiary,
      borderWidth: 1,
      borderColor: colors.borderPrimary,
      marginBottom: 8,
    },
    downloadItem: {
      borderLeftWidth: 3,
      borderLeftColor: colors.accentBlue,
    },
    formatIcon: {
      fontSize: 22,
      width: 36,
      textAlign: 'center',
    },
    formatInfo: {
      flex: 1,
      marginLeft: 8,
    },
    formatLabel: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textPrimary,
    },
    formatDesc: {
      fontSize: 11,
      color: colors.textMuted,
      marginTop: 2,
    },
    formatArrow: {
      fontSize: 20,
      color: colors.textMuted,
      fontWeight: '300',
    },
    cancelBtn: {
      marginTop: 4,
      paddingVertical: 14,
      borderRadius: 12,
      backgroundColor: colors.bgTertiary,
      borderWidth: 1,
      borderColor: colors.borderPrimary,
      alignItems: 'center',
    },
    cancelText: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textSecondary,
    },
  });
