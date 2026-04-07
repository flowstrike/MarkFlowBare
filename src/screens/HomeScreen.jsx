import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, useWindowDimensions, Platform, KeyboardAvoidingView, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { loadFiles, saveFiles, loadActiveId, saveActiveId, generateId } from '../utils/storage';
import { sharePDF, downloadPDF, shareHTML, downloadHTML } from '../utils/pdfExport';
import { parseMarkdown } from '../utils/markdown';
import { importMarkdownFile } from '../utils/fileImport';

import Toolbar from '../components/Toolbar';
import Sidebar from '../components/Sidebar';
import Editor from '../components/Editor';
import MarkdownPreview from '../components/MarkdownPreview';
import ExportPicker from '../components/ExportPicker';
import Toast from '../components/Toast';

const STARTER_MD = `# MarkFlow Bare ✦\n\n> Cross-platform, fully native React Native markdown engine.`;

let toastId = 0;

export default function HomeScreen() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  const [files, setFiles] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [filename, setFilename] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('editor');
  const [toasts, setToasts] = useState([]);
  const [exportLoading, setExportLoading] = useState(false);
  const [exportPickerVisible, setExportPickerVisible] = useState(false);

  useEffect(() => {
    async function init() {
      const storedFiles = await loadFiles();
      let active = await loadActiveId();

      if (storedFiles.length === 0) {
        const defFile = { id: generateId(), name: 'Welcome', content: STARTER_MD, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        setFiles([defFile]);
        setActiveId(defFile.id);
        setFilename('Welcome');
      } else {
        setFiles(storedFiles);
        if (!active || !storedFiles.find((f) => f.id === active)) active = storedFiles[0].id;
        setActiveId(active);
        setFilename(storedFiles.find((f) => f.id === active)?.name || 'Untitled');
      }
    }
    init();
  }, []);

  const activeFile = files.find((f) => f.id === activeId);

  useEffect(() => {
    if (activeFile) { setFilename(activeFile.name); saveActiveId(activeId); }
  }, [activeId, activeFile?.name]);

  useEffect(() => { if (files.length > 0) saveFiles(files); }, [files]);

  const addToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const handleNewFile = useCallback(() => {
    const newFile = { id: generateId(), name: 'Untitled', content: '# Untitled\n', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setFiles((prev) => [newFile, ...prev]);
    setActiveId(newFile.id);
    addToast('New file created', 'success');
  }, [addToast]);

  const handleContentChange = useCallback((val) => {
    if (!activeId) return;
    setFiles((prev) => prev.map((f) => f.id === activeId ? { ...f, content: val, updatedAt: new Date().toISOString() } : f));
  }, [activeId]);

  const handleFilenameBlur = useCallback(() => {
    const name = filename.trim() || 'Untitled';
    if (!activeId) return;
    setFiles((prev) => prev.map((f) => f.id === activeId ? { ...f, name, updatedAt: new Date().toISOString() } : f));
    setFilename(name);
  }, [activeId, filename]);

  const handleDeleteFile = useCallback((id) => {
    setFiles((prev) => {
      const next = prev.filter((f) => f.id !== id);
      if (activeId === id) setActiveId(next[0]?.id ?? null);
      return next;
    });
    addToast('File deleted', 'error');
  }, [activeId, addToast]);

  const handleExport = async (format) => {
    if (!activeFile) return;
    setExportPickerVisible(false);
    setExportLoading(true);
    try {
      const htmlContent = parseMarkdown(activeFile.content);
      let label;
      switch (format) {
        case 'share-pdf':
          label = 'PDF';
          addToast('Generating PDF...', 'info');
          await sharePDF(htmlContent, activeFile.name);
          break;
        case 'download-pdf':
          label = 'PDF';
          addToast('Downloading PDF...', 'info');
          await downloadPDF(htmlContent, activeFile.name);
          break;
        case 'share-html':
          label = 'HTML';
          addToast('Generating HTML...', 'info');
          await shareHTML(htmlContent, activeFile.name);
          break;
        case 'download-html':
          label = 'HTML';
          addToast('Downloading HTML...', 'info');
          await downloadHTML(htmlContent, activeFile.name);
          break;
        default:
          label = format.toUpperCase();
      }
      addToast(`${label} saved to Downloads!`, 'success');
    } catch (e) {
      console.error('[EXPORT] Error:', e.message, e.stack);
      addToast(`Export failed: ${e.message}`, 'error');
    } finally {
      setExportLoading(false);
    }
  };

  const handleImport = async () => {
    try {
      const result = await importMarkdownFile();
      if (!result) return;
      const newFile = { id: generateId(), name: result.name, content: result.content, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      setFiles((prev) => [newFile, ...prev]);
      setActiveId(newFile.id);
      addToast(`Imported ${result.name}`, 'success');
    } catch (e) {
      addToast('Import failed', 'error');
    }
  };

  const statusBarHeight = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 8 : 0;

  return (
    <View style={[styles.safeArea, { backgroundColor: colors.bgSecondary, paddingTop: statusBarHeight }]}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={statusBarHeight}>
        <Toolbar filename={filename} onFilenameChange={setFilename} onFilenameBlur={handleFilenameBlur} onToggleSidebar={() => setSidebarOpen(true)} onExport={() => setExportPickerVisible(true)} onImport={handleImport} exportLoading={exportLoading} />

        <View style={styles.workspace}>
          {isTablet ? (
            <View style={styles.splitView}>
              <View style={[styles.pane, { borderRightWidth: 1, borderColor: colors.borderPrimary }]}>
                {activeFile && <Editor value={activeFile.content} onChange={handleContentChange} />}
              </View>
              <View style={styles.pane}>
                {activeFile && <MarkdownPreview content={activeFile.content} />}
              </View>
            </View>
          ) : (
            <View style={styles.mobileView}>
              <View style={[styles.tabBar, { backgroundColor: colors.bgSecondary, borderBottomColor: colors.borderPrimary }]}>
                <View style={[styles.tabSegment, { backgroundColor: colors.bgTertiary, borderColor: colors.borderPrimary }]}>
                  {['editor', 'preview'].map((mode) => {
                    const isActive = viewMode === mode;
                    return (
                      <TouchableOpacity
                        key={mode}
                        activeOpacity={0.7}
                        onPress={() => setViewMode(mode)}
                        style={[
                          styles.tabItem,
                          isActive && { backgroundColor: colors.accentBlue },
                        ]}
                      >
                        <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                          {mode === 'editor' ? 'Editor' : 'Preview'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
              <View style={styles.pane}>
                {activeFile ? (viewMode === 'editor' ? <Editor value={activeFile.content} onChange={handleContentChange} /> : <MarkdownPreview content={activeFile.content} />) : null}
              </View>
            </View>
          )}
        </View>

        <Sidebar visible={sidebarOpen} files={files} activeId={activeId} onSelect={setActiveId} onNew={handleNewFile} onDelete={handleDeleteFile} onClose={() => setSidebarOpen(false)} />
        <ExportPicker visible={exportPickerVisible} onSelect={handleExport} onClose={() => setExportPickerVisible(false)} loading={exportLoading} />
        <Toast toasts={toasts} onRemove={removeToast} />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  workspace: { flex: 1 },
  splitView: { flex: 1, flexDirection: 'row' },
  pane: { flex: 1 },
  mobileView: { flex: 1, flexDirection: 'column' },
  tabBar: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  tabSegment: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1,
    padding: 3,
    width: 220,
    alignSelf: 'center',
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8b949e',
  },
  tabLabelActive: {
    color: '#fff',
    fontWeight: '700',
  },
});
