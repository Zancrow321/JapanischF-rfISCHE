import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';

/** Dateiname mit Datum, z. B. „japanisch-sicherung-2026-12-12.json“. */
export const backupFileName = (d = new Date()) => `japanisch-sicherung-${d.toISOString().slice(0, 10)}.json`;

/**
 * Sicherung ausgeben: im Browser als Download, auf dem Handy über „Teilen“
 * (zum Beispiel in Google Drive, iCloud Drive, per Mail oder in „Dateien“).
 */
export async function saveBackupFile(json: string, name = backupFileName()): Promise<void> {
  if (Platform.OS === 'web') {
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
    return;
  }
  const file = new File(Paths.cache, name);
  if (file.exists) file.delete();
  file.create();
  await file.write(json);
  await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Sicherung speichern' });
}

/** Eine Sicherungsdatei auswählen und ihren Text lesen; null, wenn abgebrochen. */
export async function pickBackupFile(): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: ['application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
  });
  if (result.canceled || !result.assets?.[0]) return null;
  const asset = result.assets[0];
  if (Platform.OS === 'web') {
    if (asset.file) return asset.file.text();
    return (await fetch(asset.uri)).text();
  }
  return new File(asset.uri).text();
}
