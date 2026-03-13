import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1', // Azul Marinho
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 10,
    textTransform: 'uppercase',
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  erroText: {
    color: '#FFEB3B', // Amarelo para avisos
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.5)', // Fundo escurinho para o texto não sumir
    padding: 10,
    borderRadius: 8,
  },
  lista: {
    paddingBottom: 20,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 3,
    borderColor: '#FBC02D', // Borda dourada
    width: 300, 
  },
  imagem: {
    width: 100,
    height: 100,
    marginBottom: 10,
    borderRadius: 50, 
    borderWidth: 2,
    borderColor: '#b71c1c', // Borda vermelha na foto do lutador
  },
  nome: {
    fontSize: 22,
    fontWeight: '900',
    color: '#b71c1c', // Nome vermelho
    textTransform: 'uppercase',
  },
  jogo: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    fontWeight: 'bold',
  }
});