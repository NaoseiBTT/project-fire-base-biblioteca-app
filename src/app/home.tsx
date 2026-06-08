import { FlatList, Text, TouchableOpacity, View, StyleSheet, Image, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react"; 
import { onAuthStateChanged, signOut } from "firebase/auth"; 
import { auth } from "../../firebase/firebaseConfig"; 
import { livros } from '../../data/livros';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login"); 
      } else {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  async function deslogar() {
    try {
      await signOut(auth);
    } catch (error) {
      console.log("Erro ao sair: ", error);
    }
  }

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#2e78b7" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Biblioteca</Text> 
      
      <TouchableOpacity onPress={deslogar} style={styles.logoutbotao}>
        <Text style={styles.logout}>Sair da Conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/cadastro")}>
        <Text style={styles.linkCadastro}>Cadastrar Livro</Text>
      </TouchableOpacity>

      <FlatList
        data={livros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/detalhes/${item.id}`)}
          >
            <Image
              source={item.imagem}
              style={styles.imagem}
            />
            <Text style={styles.cardTexto}>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },
  titulo: {
    fontSize: 20,     
    fontWeight: "bold", 
    marginBottom: 10
  },
  linkCadastro: {
    color: "#2e78b7",
    marginVertical: 15,
    fontWeight: "500"
  },
  card: {
    padding: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginBottom: 10,
  },
  cardTexto: {
    fontWeight: "bold",
    textAlign: "center"
  },
  imagem: {
    width: "100%",
    height: 400,
    borderRadius: 10,
    marginBottom: 10,
  },
  logout: {
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },
  logoutbotao: {
    backgroundColor: '#ef4444',
    padding: 8,
    borderRadius: 5,
    marginBottom: 10
  },
});