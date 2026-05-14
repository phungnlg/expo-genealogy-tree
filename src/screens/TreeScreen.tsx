import { ScrollView, Text, View } from 'react-native';

import { layoutTree } from '../tree/tree-layout';
import { useTreeStore } from '../store/tree-store';

export default function TreeScreen() {
  const graph = useTreeStore((s) => s.graph);
  const nodes = layoutTree(graph);

  return (
    <ScrollView horizontal contentContainerStyle={{ padding: 24 }}>
      <ScrollView contentContainerStyle={{ minHeight: 1200 }}>
        <View style={{ width: 2000, height: 1200 }}>
          {nodes.map((n) => (
            <View
              key={n.person.id}
              style={{
                position: 'absolute',
                left: n.x + 200,
                top: n.y + 100,
                width: 160,
                height: 80,
                padding: 8,
                backgroundColor: '#fff',
                borderRadius: 8,
                elevation: 2,
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>{n.person.name}</Text>
              {n.person.birth ? (
                <Text style={{ fontSize: 12, color: '#666' }}>b. {n.person.birth}</Text>
              ) : null}
            </View>
          ))}
        </View>
      </ScrollView>
    </ScrollView>
  );
}
