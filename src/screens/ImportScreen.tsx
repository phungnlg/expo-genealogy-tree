import { Pressable, Text, View } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

import { importCsv } from '../importers/csv-importer';
import { importXls } from '../importers/xls-importer';
import { parseGedcom } from '../importers/gedcom-parser';
import { useTreeStore } from '../store/tree-store';

export default function ImportScreen() {
  const replace = useTreeStore((s) => s.replace);

  const pick = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['text/csv', 'application/vnd.ms-excel', 'application/octet-stream'],
      copyToCacheDirectory: true,
    });
    if (res.canceled || !res.assets.length) return;
    const asset = res.assets[0]!;
    const ext = asset.name.toLowerCase();

    if (ext.endsWith('.csv')) {
      const text = await FileSystem.readAsStringAsync(asset.uri);
      replace(importCsv(text));
    } else if (ext.endsWith('.ged')) {
      const text = await FileSystem.readAsStringAsync(asset.uri);
      replace(parseGedcom(text));
    } else if (ext.endsWith('.xls') || ext.endsWith('.xlsx')) {
      const b64 = await FileSystem.readAsStringAsync(asset.uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      const buf = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
      replace(importXls(buf));
    }
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 18, marginBottom: 12 }}>Import family data</Text>
      <Text style={{ color: '#666', marginBottom: 24 }}>
        Supported: CSV, XLS / XLSX, GEDCOM (.ged)
      </Text>
      <Pressable
        onPress={pick}
        style={{ padding: 16, backgroundColor: '#1976d2', borderRadius: 8 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center' }}>Pick file</Text>
      </Pressable>
    </View>
  );
}
