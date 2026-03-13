import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
    menuContainer: {
        flexDirection: 'row',
        backgroundColor: '#b71c1c', // Vermelho clássico e vivo
        padding: 15,
        paddingTop: 45, 
        borderBottomWidth: 4,
        borderBottomColor: '#FBC02D', // Linha inferior amarela/dourada
        width: '100%'
    },
    menuItem: {
        fontSize: 16,
        fontWeight: '900', 
        color: '#ffffff', // Letras brancas para destacar bem no fundo vermelho
        textTransform: 'uppercase', 
        letterSpacing: 1, 
    }
});