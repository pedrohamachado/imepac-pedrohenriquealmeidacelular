import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1', // Azul Marinho vibrante (fundo da tela)
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff', // Título branco
    marginTop: 15,
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: '#000000', // Sombra preta para dar um efeito 3D
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFEB3B', // Subtítulo em amarelo
    marginTop: 5,
    textAlign: 'center',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  cardsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15, 
  },
  card: {
    backgroundColor: '#ffffff', // Cartões totalmente brancos para dar muita luz à tela!
    width: 150,
    padding: 20,
    borderRadius: 12, // Bordas levemente arredondadas
    alignItems: 'center',
    elevation: 6, // Sombrinha do cartão
    borderWidth: 3,
    borderColor: '#FBC02D', // Borda do cartão em amarelo
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#b71c1c', // Nome de cada menu em vermelho
    marginTop: 10,
    textTransform: 'uppercase',
  },
  cardDesc: {
    fontSize: 12,
    color: '#666666', // Descrição em cinza para leitura suave
    marginTop: 5,
    textAlign: 'center',
    fontWeight: 'bold',
  }
});