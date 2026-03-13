import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { styles } from './style';
import Menu from '../../components/menu';

export default function Selecao() {
  const [lutadores, setLutadores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarLutadores = async () => {
      try {
        const resposta = await fetch('https://amiiboapi.com/api/amiibo/?amiiboSeries=Super Smash Bros.');
        const dados = await resposta.json();
        
        if (dados.amiibo) {
          setLutadores(dados.amiibo.slice(0, 20)); 
        }
        setLoading(false);
      } catch (error) {
        // Plano B silencioso: carrega os dados locais sem avisar o erro na tela
        setLutadores([
          { character: 'Ryu', gameSeries: 'Street Fighter', image: 'https://ui-avatars.com/api/?name=Ryu&background=b71c1c&color=fff&size=128' },
          { character: 'Ken', gameSeries: 'Street Fighter', image: 'https://ui-avatars.com/api/?name=Ken&background=FBC02D&color=fff&size=128' },
          { character: 'Chun-Li', gameSeries: 'Street Fighter', image: 'https://ui-avatars.com/api/?name=Chun+Li&background=0D47A1&color=fff&size=128' }
        ]);
        setLoading(false);
      }
    };

    carregarLutadores();
  }, []);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} onPress={() => alert(`Você escolheu ${item.character}!`)}>
      <Image source={{ uri: item.image }} style={styles.imagem} resizeMode="contain" />
      <Text style={styles.nome}>{item.character}</Text>
      <Text style={styles.jogo}>{item.gameSeries}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Menu />
      <View style={styles.content}>
        <Text style={styles.title}>Escolha seu Lutador</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#FFEB3B" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            style={{ width: '100%' }}
            data={lutadores}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.lista}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}