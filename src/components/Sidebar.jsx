import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { formatDate } from '../utils/storage';

export default function Sidebar({ visible, files, activeId, onSelect, onNew, onDelete, onClose }) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>📁 Files</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Done</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.newBtn} onPress={() => { onNew(); onClose(); }}>
          <Text style={styles.newBtnText}>+ New File</Text>
        </TouchableOpacity>

        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {files.length === 0 && (
            <Text style={styles.emptyText}>No files yet. Create one!</Text>
          )}
          {files.map((file) => (
            <TouchableOpacity
              key={file.id}
              style={[styles.fileItem, file.id === activeId && styles.fileItemActive]}
              onPress={() => { onSelect(file.id); onClose(); }}
            >
              <View style={styles.fileIcon}><Text style={{ fontSize: 20 }}>📄</Text></View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={1}>{file.name || 'Untitled'}</Text>
                <Text style={styles.fileDate}>{formatDate(file.updatedAt)}</Text>
              </View>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(file.id)}>
                <Text style={styles.deleteBtnText}>🗑</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgSecondary },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.borderPrimary },
  title: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  closeBtn: { paddingHorizontal: 14, paddingVertical: 6, backgroundColor: colors.accentBlue, borderRadius: 8 },
  closeText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  newBtn: { margin: 16, padding: 14, backgroundColor: colors.accentBlue, borderRadius: 10, alignItems: 'center' },
  newBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingBottom: 32, gap: 8 },
  fileItem: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 10, backgroundColor: colors.bgTertiary, borderWidth: 1, borderColor: colors.borderPrimary, gap: 12 },
  fileItemActive: { borderColor: colors.accentBlue, backgroundColor: colors.accentBlue + '18' },
  fileIcon: { width: 32, alignItems: 'center' },
  fileInfo: { flex: 1 },
  fileName: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  fileDate: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  deleteBtn: { padding: 8, borderRadius: 6 },
  deleteBtnText: { fontSize: 16 },
  emptyText: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginTop: 32 },
});
