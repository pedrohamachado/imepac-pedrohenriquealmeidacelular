import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { styles } from './style';
import Menu from '../../components/menu';
import { MaterialIcons } from '@expo/vector-icons';

export default function Fundamentos() {
  return (
    <View style={styles.container}>
      <Menu />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Fundamentos de Luta</Text>
        <Text style={styles.subtitle}>Domine o básico para vencer!</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="compare-arrows" size={24} color="#1565C0" />
            <Text style={styles.cardTitle}>O Neutro (Neutral)</Text>
          </View>
          <Text style={styles.cardText}>
            A fase da luta onde nenhum jogador tem vantagem. O objetivo é controlar o espaço, usar projéteis e procurar uma abertura sem se expor aos ataques do adversário.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="directions-walk" size={24} color="#d32f2f" />
            <Text style={styles.cardTitle}>Footsies</Text>
          </View>
          <Text style={styles.cardText}>
            A famosa "dança" no chão. Trata-se de se movimentar dentro e fora do alcance do oponente para induzi-lo ao erro, fazendo-o gastar um golpe no vento para você contra-atacar.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="gavel" size={24} color="#F57F17" />
            <Text style={styles.cardTitle}>Punição (Punish)</Text>
          </View>
          <Text style={styles.cardText}>
            A regra de ouro: se o oponente usar um golpe muito arriscado e você defender (ou ele errar), ele ficará travado por alguns milissegundos. Use seu combo mais forte para puni-lo!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}