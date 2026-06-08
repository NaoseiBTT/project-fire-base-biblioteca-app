import { FlatList, Text, TouchableOpacity, View, StyleSheet, Image, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react"; 
import { onAuthStateChanged, signOut } from "firebase/auth"; 
import { collection, onSnapshot, query } from "firebase/firestore"; 
import { auth, db } from "../../firebase/firebaseConfig"; 

interface Livro {
  id: string;
  titulo: string;
  autor: string;
  descricao: string;
  imagem: string;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [listaLivros, setListaLivros] = useState<Livro[]>([]); 

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login"); 
      } else {
        setLoading(false);
      }
    });

    const q = query(collection(db, "livros"));
    const unsubscribeFirestore = onSnapshot(q, (querySnapshot) => {
      const livrosDoBanco: Livro[] = [];
      querySnapshot.forEach((doc) => {
        const dados = doc.data();
        livrosDoBanco.push({
          id: doc.id,
          titulo: dados.titulo || '',
          autor: dados.autor || '',
          descricao: dados.descricao || '',
          imagem: dados.imagem || '',
        });
      });
      setListaLivros(livrosDoBanco); 
    }, (error) => {
      console.log("Erro ao buscar livros: ", error);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeFirestore();
    };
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
    
      <TouchableOpacity onPress={() => 
      router.push("/cadastro")}
      style={styles.botaoCadastro}>
        <Text style={styles.textoBotaoCadastro}>Cadastrar Livro</Text>
      </TouchableOpacity>

      <FlatList
        data={listaLivros} 
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/detalhes/${item.id}`)}
          >
            {item.imagem ? (
              <Image
                source={{ uri: item.imagem }} 
                style={styles.imagem}
              />
            ) : (
              <View style={[styles.imagem, { backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center' }]}>
                <Text>Sem imagem</Text>
              </View>
            )}
            <Text style={styles.cardTexto}>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity onPress={deslogar} style={styles.logoutbotao}>
        <Text style={styles.logout}>Sair da Conta</Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#121214"
  },
  titulo: {
    fontSize: 24,     
    fontWeight: "bold", 
    color: "#ffffff",
    marginBottom: 5
  },
  botaoCadastro: {
    backgroundColor: "#ef4444", 
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  textoBotaoCadastro: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  card: {
    padding: 12,
    backgroundColor: "#1d1d22", 
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#29292e"
  },
  cardTexto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginTop: 5
  },
  imagem: {
    width: "100%",
    height: 350, 
    borderRadius: 8,
    marginBottom: 5,
  },
  logout: {
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },
  logoutbotao: {
    backgroundColor: '#29292e', 
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
    marginBottom: 5
  },
});