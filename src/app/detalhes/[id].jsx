import { useLocalSearchParams } from "expo-router"
import { livros } from "../../../data/livros"
import { View, Text, StyleSheet, Image } from "react-native";

export default function Detalhes(){

    const { id } = useLocalSearchParams();
    
    const livro = livros.find(
        (livro) => livro.id === Number(id)
    );

    return(
        <View style={styles.container}>

            <Image
            source={livro.imagem}
            style={styles.capa}
            />

            <Text style={styles.titulo}>
                {livro?.titulo}
            </Text>

            <Text>
                {livro?.autor}
            </Text>

            <Text style={styles.descricao}>
                {livro?.descricao}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20
    },

    titulo:{
        fontSize:24,
        fontWeigth:"bold"
    },

    descricao:{
        marginTop:20
    },

    capa:{
        width: "100%",
        height: 500,
        borderradius: 10,
        marginBottom:20,
    }
})