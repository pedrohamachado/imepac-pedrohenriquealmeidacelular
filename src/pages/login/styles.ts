import { StyleSheet, Dimensions } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD', // Fundo azul claro suave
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
    fontWeight: 'bold',
    marginTop: 40,
    fontSize: 22,
    color: '#1565C0', // Azul mais escuro e elegante para os títulos
  },
  boxMid: {
    height: Dimensions.get('window').height / 3,
    width: '100%',
    paddingHorizontal: 37,
  },
  boxInputEmail: {
    width: '100%',
    height: 45, // Um pouco mais alto
    borderWidth: 1,
    borderRadius: 12, // Cantos mais arredondados
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15, // Mais espaço interno
    backgroundColor: '#ffffff', // Fundo branco
    borderColor: '#90CAF9', // Borda azul clara
    elevation: 2, // Ligeira sombra (estilo 3D)
    marginBottom: 10, // Espaço extra abaixo do email
  },
  boxInputSenha: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: '#ffffff',
    borderColor: '#90CAF9',
    elevation: 2,
  },
  input: {
    height: '100%',
    width: '90%',
    color: '#333', // Cor do texto ao escrever
  },
  boxBottom: {
    height: Dimensions.get('window').height / 3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 200,
    height: 50, // Botão um pouco mais largo
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1976D2', // Azul vibrante a combinar com o registo
    borderRadius: 12,
    elevation: 3, // Sombra para destacar o botão
  }
});