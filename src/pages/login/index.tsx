import React, { useState } from 'react';
import { Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { styles } from './styles';
import logoImg from '../../assets/logo.png';
import { Input } from '../../components/input';
import { bancoUsuarios, setUsuarioLogado } from '../../banco'; // Importando o Banco

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigation = useNavigation<any>();

  const handleLogin = () => {
    if (!email || !senha) {
       Alert.alert("Erro", "Preencha tudo");
       return;
    }

    // O .find() procura no Array se alguém tem a mesma senha e email digitados
    const usuarioEncontrado = bancoUsuarios.find(u => u.email === email && u.senha === senha);

    if (usuarioEncontrado) {
      setUsuarioLogado(usuarioEncontrado); // Grava quem foi que logou
      Alert.alert("Aviso", "Login realizado com sucesso!"); // O alert nativo sempre funciona na Web
      navigation.navigate('Home');
    } else {
      Alert.alert("Erro", "E-mail ou senha incorretos! Você já se cadastrou?");
    }
  };

  return (
    <View style={[styles.container, { zIndex: 1 }]}>
      <View style={styles.boxTop}>
        <Image source={logoImg} style={styles.logo} />
        <Text style={styles.title}>INSERT COIN</Text>
      </View>

      <View style={[styles.boxMid, { zIndex: 2 }]}>
        <Input 
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          iconName="email"
        />
        <View style={{ height: 15 }} /> 
        <Input 
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          iconName="lock"
          secureTextEntry
        />
      </View>

      <View style={[styles.boxBottom, { zIndex: 10 }]}>
        <TouchableOpacity 
          onPress={handleLogin}
          style={styles.button}
        >
          <Text style={styles.buttonText}>ENTRAR</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={styles.linkButton}>
          <Text style={styles.linkText}>Não tem conta? Cadastre-se</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}