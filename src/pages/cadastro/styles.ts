import { StyleSheet } from 'react-native';

export const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#E3F2FD' // Azul claro moderno e suave
  },
  title: {
    fontSize: 28, // Aumentei um pouquinho a fonte
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1565C0' // Um azul mais escuro e elegante para o título
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
    fontWeight: 'bold',
    color: '#333' // Cinza escuro para facilitar a leitura
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#90CAF9', // Bordinha azul clara nas caixas de texto
    borderRadius: 12, // Cantos um pouco mais redondos
    paddingHorizontal: 15, // Mais espaço interno
    backgroundColor: '#fff', // Fundo branco na caixa de texto
    elevation: 2, // Dá uma leve sombrinha (estilo 3D)
  },
  input: {
    flex: 1,
    height: 45, // Caixas de texto um pouco mais altas
    marginRight: 10,
    color: '#333'
  },
  button: {
    marginTop: 30,
    backgroundColor: '#1976D2', // Azul vibrante para o botão
    padding: 15, // Botão mais gordinho
    borderRadius: 12, // Cantos redondos no botão
    alignItems: 'center',
    elevation: 3, // Sombra no botão para dar destaque
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});