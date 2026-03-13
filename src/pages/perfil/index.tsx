import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { styles } from './style';
import Menu from '../../components/menu';
import { MaterialIcons } from '@expo/vector-icons';
import { usuarioLogado } from '../../banco'; // Importando quem logou

export default function Perfil() {
  const navigation = useNavigation<any>();
  const isFocused = useIsFocused(); // Hook que avisa quando a tela está visível
  const [nomeUsuario, setNomeUsuario] = useState('Visitante');

  // Esse useEffect garante que o nome atualize na hora que você volta da tela de edição
  useEffect(() => {
    if (usuarioLogado) {
      setNomeUsuario(usuarioLogado.nome);
    }
  }, [isFocused]);

  // Formata o nome para colocar no Avatar (troca os espaços por +)
  const nomeAvatar = nomeUsuario.replace(' ', '+');

  return (
    <View style={styles.container}>
      <Menu />
      <View style={styles.content}>
        <Text style={styles.title}>Cartão de Lutador</Text>

        <View style={styles.profileCard}>
          <Image
            source={{ uri: `https://ui-avatars.com/api/?name=${nomeAvatar}&background=b71c1c&color=fff&size=150` }}
            style={styles.avatar}
          />
          <Text style={styles.playerName}>{nomeUsuario}</Text>
          <Text style={styles.rank}>🏆 Rank: Diamante</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Main (Favorito)</Text>
              <Text style={styles.statValue}>Ryu</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Vitórias</Text>
              <Text style={styles.statValue}>1.432</Text>
            </View>
          </View>

          {/* O botão agora leva para a tela nova! */}
          <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('Edicao')}>
            <MaterialIcons name="edit" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.editButtonText}>Editar Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}