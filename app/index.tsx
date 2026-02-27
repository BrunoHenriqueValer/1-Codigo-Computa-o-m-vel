import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.profile}>
        
        <Image
          source={{ uri: "https://avatars.githubusercontent.com/u/9919?v=4" }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Bruno Henrique de Oliveira Valer</Text>
        <Text style={styles.username}>@BrunoHenriqueValer</Text>

        <View style={styles.statusBox}>
          <Text style={styles.statusText}>Definir seu status</Text>
        </View>

        <Text style={styles.bio}>
          Desenvolvedor - Java | PHP | React | React Native | C#
        </Text>

        <Text style={styles.info}>@ItagSistemas</Text>
        <Text style={styles.info}>bh209533@gmail.com</Text>

        <Text style={styles.follow}>
          0 seguidores • 1 seguindo
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },

  profile: {
    padding: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },

  username: {
    fontSize: 16,
    color: "#8b949e",
    marginBottom: 10,
  },

  statusBox: {
    borderWidth: 1,
    borderColor: "#30363d",
    padding: 8,
    borderRadius: 6,
    marginBottom: 15,
  },

  statusText: {
    color: "#8b949e",
  },

  bio: {
    color: "#c9d1d9",
    marginBottom: 10,
  },

  info: {
    color: "#8b949e",
    marginBottom: 5,
  },

  follow: {
    marginTop: 15,
    color: "#c9d1d9",
  },
});