import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderColor: '#90CAF9',
        borderRadius: 12,
        backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginVertical: 10,
    },
    input: {
        flex: 1,
        height: '100%',
        marginLeft: 10,
        color: '#333',
    }
});