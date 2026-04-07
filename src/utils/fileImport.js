import DocumentPicker, { types } from 'react-native-document-picker';
import RNFS from 'react-native-fs';

export async function importMarkdownFile() {
  try {
    const response = await DocumentPicker.pickSingle({
      presentationStyle: 'fullScreen',
      type: [types.plainText, types.allFiles],
    });

    const fileUri = response.uri;
    const content = await RNFS.readFile(fileUri, 'utf8');
    
    return {
      name: response.name?.replace(/\.(md|markdown|txt)$/i, '') || 'Imported File',
      content,
    };
  } catch (err) {
    if (DocumentPicker.isCancel(err)) {
      return null;
    }
    throw err;
  }
}
