import React, { useState } from 'react';
import { Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { styles } from './styles';
import logoImg from '../../assets/logo.png';
import { Input } from '../../components/input';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigation = useNavigation<any>();

  // Use esta versão simples para testar o clique
  const handleLogin = () => {
    alert("BOTÃO CLICADO!"); // Este alert do navegador funciona sempre
    
    if (!email || !senha) {
       Alert.alert("Erro", "Preencha tudo");
       return;
    }
    navigation.navigate('Home');
  };

  return (
    <View style={[styles.container, { zIndex: 1 }]}>
      <View style={styles.boxTop}>
        <Image source={logoImg} style={styles.logo} />
        <Text style={styles.title}>Bem Vindo!!!</Text>
      </View>

      <View style={[styles.boxMid, { zIndex: 2 }]}>
        <Input 
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          iconName="email"
        />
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
          style={[styles.button, { backgroundColor: '#1976D2', elevation: 5 }]}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>ENTRAR</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={{ marginTop: 20 }}>
          <Text>Não tem conta? Cadastre-se</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}