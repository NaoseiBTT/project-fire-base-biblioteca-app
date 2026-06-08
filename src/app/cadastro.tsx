import { useEffect, useState } from "react"
import { TextInput, View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { auth } from "../../firebase/firebaseConfig";
import { router } from "expo-router";

export default function Cadastro(){
    
    const [titulo,setTitulo] = useState('')
    const [autor,setAutor] = useState('')
    const [descricao,setDescricao] = useState('')
    const [imagem,setImagem] = useState('')

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (!user) {
        router.replace("/login");
        }
    });
    })

    function salvarlivro(){
        const novoLivro = {
            titulo,
            autor,
            descricao,
            imagem
        }
    }

    return(
        <View>
            <TextInput
            placeholder="Titulo..."
            value={titulo}
            onChangeText={setTitulo}
            style={styles.input}
            />

            <TextInput
            placeholder="Autor..."
            value={autor}
            onChangeText={setAutor}
            style={styles.input}
            />

            <TextInput
            placeholder="Descricao..."
            value={descricao}
            onChangeText={setDescricao}
            style={styles.input}
            />

            <TextInput
            placeholder="Imagem do livro..."
            value={imagem}
            onChangeText={setImagem}
            style={styles.input}
            />
            
            <TouchableOpacity style={styles.botao} onPress={salvarlivro}>
                <Text style={styles.TextBotao}>Salvar Livro</Text>
            </TouchableOpacity>


        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20
    },

    input:{
        borderWidth:1,
        borderColor:"#ccc",
        padding:12,
        marginBottom:10,
        borderRadius:8

    },

    TextBotao:{
        color:"#fff",
        textAlign:"center",
        fontWeight:"bold",
        fontSize:16
    },

    botao: {
        backgroundColor: "#007AFF",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    },

})