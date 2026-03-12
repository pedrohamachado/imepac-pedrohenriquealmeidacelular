import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
    menuContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#ddd',
        padding: 10,
        paddingTop: 45, // <-- ESSA É A MÁGICA! Empurra o conteúdo para baixo da barra de bateria
        borderBottomWidth: 1,
        borderBottomColor: '#aaa',
        width: '100%'
    },
    menuItem: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1565C0' 
    }
});