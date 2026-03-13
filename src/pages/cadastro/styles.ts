import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  container: {
    flexGrow: 1, // flexGrow é melhor que flex: 1 para ScrollView
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#0D47A1', // Azul Marinho
    paddingBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 30,
    color: '#ffffff',
    textTransform: 'uppercase',
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
    fontWeight: '900',
    color: '#FFEB3B', // Amarelo
    textTransform: 'uppercase',
  },
  button: {
    marginTop: 40,
    backgroundColor: '#b71c1c', // Vermelho
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 5,
    borderWidth: 2,
    borderColor: '#FBC02D',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  }
});