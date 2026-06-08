import { useLocalSearchParams, router } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView, TouchableOpacity } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firebaseConfig";

export default function Detalhes() {
  const { id } = useLocalSearchParams();
  const [livro, setLivro] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarLivro() {
      if (!id) return;
      try {
        const docRef = doc(db, "livros", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const dados = docSnap.data();
          setLivro({
            id: docSnap.id,
            titulo: dados.titulo || "",
            autor: dados.autor || "",
            descricao: dados.descricao || "",
            imagem: dados.imagem || "",
          });
        } else {
          console.log("Documento não encontrado!");
          router.replace("/home");
        }
      } catch (error) {
        console.log("Erro ao buscar detalhes: ", error);
      } finally {
        setLoading(false);
      }
    }

    carregarLivro();
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.containerLoading, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  if (!livro) {
    return (
      <View style={[styles.containerLoading, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: "#fff" }}>Livro não encontrado.</Text>
      </View>
    );
  }

  return (
    
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      
      <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()}>
        <Text style={styles.textoVoltar}>← Voltar</Text>
      </TouchableOpacity>

      
      {livro.imagem ? (
        <Image source={{ uri: livro.imagem }} style={styles.capa} resizeMode="cover" />
      ) : (
        <View style={[styles.capa, styles.semCapa]}>
          <Text style={styles.textoSemImagem}>Sem imagem disponível</Text>
        </View>
      )}

      
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{livro.titulo}</Text>

        
        <View style={styles.badgeAutor}>
          <Text style={styles.autorTexto}>{livro.autor}</Text>
        </View>

        
        <View style={styles.divisor} />

        <Text style={styles.subtituloSecao}>Sobre o Capítulo</Text>
        <Text style={styles.descricao}>{livro.descricao}</Text>
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121214",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  containerLoading: {
    flex: 1,
    backgroundColor: "#121214",
  },
  botaoVoltar: {
    marginBottom: 15,
    alignSelf: "flex-start",
  },
  textoVoltar: {
    color: "#a8a8b3",
    fontSize: 16,
    fontWeight: "500",
  },
  capa: {
    width: "100%",
    height: 420,
    borderRadius: 12,
    marginBottom: 25,
    backgroundColor: "#202024",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  semCapa: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#29292e",
  },
  textoSemImagem: {
    color: "#7c7c8a",
    fontSize: 14,
  },
  infoContainer: {
    backgroundColor: "#1d1d22",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#29292e",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    lineHeight: 32,
    marginBottom: 10,
  },
  badgeAutor: {
    backgroundColor: "#29292e",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  autorTexto: {
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "600",
  },
  divisor: {
    height: 1,
    backgroundColor: "#29292e",
    marginBottom: 20,
  },
  subtituloSecao: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  descricao: {
    fontSize: 15,
    color: "#c4c4cc",
    lineHeight: 24,
    textAlign: "justify",
  },
});