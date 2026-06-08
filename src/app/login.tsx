import { router } from "expo-router";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import { ActivityIndicator ,TextInput, TouchableOpacity, View, StyleSheet, Text, Alert } from "react-native";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [loading,setLoading] = useState(false)

    async function FazerLogin() {

        if(!email.trim()){
            Alert.alert("Error","Informe seu email!")
            return
        }

        if(!senha.trim()){
            Alert.alert("Error","Informe sua senha!")
            return
        }

        try {

            setLoading(true)

            await signInWithEmailAndPassword(auth, email, senha);
            Alert.alert("Login","Login realizado com sucesso!");
            router.push("/");

        } catch (error:any) {

            if (error.code ==="auth/too-many-request"){

            Alert.alert("Error","Muitas tentativas de login. Tente mais tarde!");
            console.log(error);

            }

            Alert.alert("Error","Email ou senha incorreta!")
            return
            
        }

        finally{
            setLoading(false)
        }

        setEmail("")
        setSenha("")
    }

    return (
        <View style={styles.container}>
            <Text style={styles.tituloTela}>Login</Text>

            <TextInput
                placeholder="Digite seu email..."
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={styles.input}
            />

            <TextInput
                placeholder="Digite sua senha..."
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
            />

            <TouchableOpacity 
            onPress={FazerLogin} 
            style={styles.botao}
            disabled={loading}
            >
            {loading ? (
                <ActivityIndicator color="#fff"/>
            ): (
                <Text style={styles.TextBotao}>Entrar</Text>
            )}

            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/cadastroUsuario")}>
                <Text style={styles.link}>Não possui conta? Cadastre-se</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: "#f8fafc"
    },
    tituloTela: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        color: "#1e293b",
        marginBottom: 30
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        marginBottom: 10,
        borderRadius: 8,
        backgroundColor: "#fff"
    },
    TextBotao: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 16
    },
    botao: {
        backgroundColor: "#007AFF",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
        elevation: 2
    },
    link: {
        color: '#2e78b7',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 15,
        fontWeight: '500',
        textDecorationLine: 'underline',
    }
});