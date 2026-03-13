import { StyleSheet, Dimensions } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1', // Fundo azul marinho Arcade
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxTop: {
    height: Dimensions.get('window').height / 3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  title: {
    fontWeight: '900',
    marginTop: 20,
    fontSize: 32,
    color: '#ffffff', // Branco
    textTransform: 'uppercase',
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  boxMid: {
    height: Dimensions.get('window').height / 3,
    width: '100%',
    paddingHorizontal: 37,
    justifyContent: 'center',
  },
  boxBottom: {
    height: Dimensions.get('window').height / 3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 200,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#b71c1c', // Vermelho Lutador
    borderRadius: 8,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#FBC02D', // Borda Dourada
  },
  buttonText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
    textTransform: 'uppercase',
  },
  linkButton: {
    marginTop: 20,
  },
  linkText: {
    color: '#FFEB3B', // Amarelo para destacar no azul
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
  }
});