import { useEffect, useState } from "react";
import { TextInput, View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from "react-native";
import { auth, db, storage } from "../../firebase/firebaseConfig"; 
import { onAuthStateChanged } from "firebase/auth"; 
import { collection, addDoc } from "firebase/firestore"; 
import { router } from "expo-router";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Cadastro() {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login");
      }
    });
    return () => unsubscribe(); 
  }, []); 

  async function uploadImagemAsync(caminho) {
    if (!caminho) return '';
    if (caminho.startsWith('http')) return caminho;

    const arquivo = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.onload = function () { resolve(xhr.response); };
      xhr.onerror = function (e) { reject(new TypeError("Falha no upload de rede")); };
      xhr.responseType = "blob";
      xhr.open("GET", caminho, true);
      xhr.send(null);
    });

    const nomeDoArquivo = `capas_livros/${Date.now()}_capa.jpg`;
    const storageRef = ref(storage, nomeDoArquivo);

    await uploadBytes(storageRef, arquivo);

    return await getDownloadURL(storageRef);
  }

  async function salvarlivro() {
    if (!titulo || !autor || !descricao || !imagem) {
      Alert.alert("Erro", "Por favor, preencha todos os campos!");
      return;
    }

    setCarregando(true);

    try {
      const urlDaImagemNoFirebase = await uploadImagemAsync(imagem);
      
      const novoLivro = {
        titulo,
        autor,
        descricao,
        imagem: urlDaImagemNoFirebase,
        userId: auth.currentUser?.uid, 
        adicionado: new Date(),
        disponivel: true
      };

      await addDoc(collection(db, "livros"), novoLivro);

      Alert.alert("Sucesso", "Capítulo cadastrado com sucesso!");

      setTitulo('');
      setAutor('');
      setDescricao('');
      setImagem('');
      router.replace("/home"); 

    } catch (error) {
      console.error("Erro ao salvar livro: ", error);
      Alert.alert("Erro", "Não foi possível salvar o livro no banco de dados.");
    } finally {
      setCarregando(false);
    }
  }

  const camposPreenchidos = titulo && autor && descricao && imagem;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()}>
        <Text style={styles.textoVoltar}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.tituloPagina}>Novo Livro</Text>
      <Text style={styles.subtituloPagina}>Preencha as informações para o catálogo</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Título do Livro</Text>
        <TextInput
          placeholder="Ex: Of Flesh and Mud"
          placeholderTextColor="#7c7c8a"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />

        <Text style={styles.label}>Autor / Estúdio</Text>
        <TextInput
          placeholder="Ex: Behaviour Interactive"
          placeholderTextColor="#7c7c8a"
          value={autor}
          onChangeText={setAutor}
          style={styles.input}
        />

        <Text style={styles.label}>Link da Imagem (URL)</Text>
        <TextInput
          placeholder="https://linkdaimagem.com/foto.jpg"
          placeholderTextColor="#7c7c8a"
          value={imagem}
          onChangeText={setImagem}
          style={styles.input}
          autoCapitalize="none"
          keyboardType="url"
        />

        <Text style={styles.label}>Descrição / Lore</Text>
        <TextInput
          placeholder="Conte detalhes sobre este novo capítulo..."
          placeholderTextColor="#7c7c8a"
          value={descricao}
          onChangeText={setDescricao}
          style={[styles.input, styles.inputMultiline]}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        
        <TouchableOpacity 
          style={[styles.botao, (!camposPreenchidos || carregando) && { opacity: 0.5 }]} 
          onPress={salvarlivro}
          disabled={!camposPreenchidos || carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.TextBotao}>Salvar Livro</Text>
          )}
        </TouchableOpacity>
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
  botaoVoltar: {
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  textoVoltar: {
    color: "#a8a8b3",
    fontSize: 16,
    fontWeight: "500",
  },
  tituloPagina: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 5,
  },
  subtituloPagina: {
    fontSize: 14,
    color: "#7c7c8a",
    marginBottom: 25,
  },
  form: {
    backgroundColor: "#1d1d22",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#29292e",
  },
  label: {
    color: "#c4c4cc",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#121214",
    borderWidth: 1,
    borderColor: "#29292e",
    padding: 14,
    marginBottom: 20,
    borderRadius: 8,
    color: "#ffffff",
    fontSize: 16,
  },
  inputMultiline: {
    height: 120,
  },
  TextBotao: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  botao: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
});