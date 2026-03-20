import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ImageBackground } from 'react-native';

export default function App() {

  const data = [
    { id: '1', name: ' 🎮 Roblox' },
    { id: '2', name: ' 🕹️ PkXD' },
    { id: '3', name: ' 🪆 Barbie' },
    { id: '4', name: ' 🐈‍⬛ Angela' },
    { id: '5', name: ' 🎨 Bobbie Goods' },
  ];

  function clicarItem(item) {
    alert(`Você clicou em: ${item.name}`);
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1521009170631-c829f03fdda8?auto=format&fit=crop&w=1000&q=80' }}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>🌸 Barbie Style - Minha Lista</Text>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => clicarItem(item)} style={styles.touchable}>
              <Text style={styles.item}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffd6e8',
    paddingTop: 70,
    alignItems: 'center',
  },

  overlay: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(255, 235, 248, 0.75)',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d63384',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: '#ffa6d1',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },

  list: {
    width: '100%',
    paddingHorizontal: 12,
    paddingBottom: 30,
  },

  touchable: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#ff6fbf',
    borderRadius: 15,
    marginVertical: 6,
    backgroundColor: '#ffe5f2',
    overflow: 'hidden',
  },

  item: {
    fontSize: 20,
    color: '#8b0840',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#ffd6ee',
    textAlign: 'center',
    fontWeight: '700',
  },
});
  