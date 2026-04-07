import AsyncStorage from '@react-native-async-storage/async-storage';

const FILES_KEY = 'markflow_files';
const ACTIVE_KEY = 'markflow_active';
const THEME_KEY = 'markflow_theme';

export async function loadFiles() {
  try {
    const raw = await AsyncStorage.getItem(FILES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveFiles(files) {
  await AsyncStorage.setItem(FILES_KEY, JSON.stringify(files));
}

export async function loadActiveId() {
  try {
    return await AsyncStorage.getItem(ACTIVE_KEY);
  } catch {
    return null;
  }
}

export async function saveActiveId(id) {
  if (id) await AsyncStorage.setItem(ACTIVE_KEY, id);
  else await AsyncStorage.removeItem(ACTIVE_KEY);
}

export async function loadTheme() {
  try {
    return await AsyncStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export async function saveTheme(theme) {
  await AsyncStorage.setItem(THEME_KEY, theme);
}

export function generateId() {
  return `file_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
