import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { styles } from './style';
import Menu from '../../components/menu';
import { MaterialIcons } from '@expo/vector-icons';

export default function Sugestao() {
  // useState: Guarda o que o usuário digita
  const [nomeLutador, setNomeLutador] = useState('');
  const [estiloLuta, setEstiloLuta] = useState('');
  const [pais, setPais] = useState('');

  // useRef: O "post-it" que o professor ensinou. Vamos usar para pular de um campo para o outro!
  const estiloRef = useRef<TextInput>(null);
  const paisRef = useRef<TextInput>(null);

  const handleEnviar = () => {
    if (!nomeLutador || !estiloLuta || !pais) {
      alert('Por favor, preencha todos os campos do novo lutador!');
      return;
    }

    // Simulando o envio
    alert(`Lutador ${nomeLutador} sugerido com sucesso para a Capcom!`);
    
    // Limpando o formulário depois de enviar
    setNomeLutador('');
    setEstiloLuta('');
    setPais('');
  };

  return (
    <View style={styles.container}>
      <Menu />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Sugerir Novo Lutador</Text>
        <Text style={styles.subtitle}>Acha que falta alguém? Mande a ideia!</Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Nome do Personagem</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="person" size={20} color="#1565C0" style={styles.icon} />
            <TextInput
              style={styles.input}
              value={nomeLutador}
              onChangeText={setNomeLutador}
              placeholder="Ex: Akuma"
              returnKeyType="next"
              onSubmitEditing={() => estiloRef.current?.focus()} // Pula para o próximo campo
            />
          </View>

          <Text style={styles.label}>Estilo de Luta</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="sports-martial-arts" size={20} color="#1565C0" style={styles.icon} />
            <TextInput
              ref={estiloRef} // O useRef entra em ação aqui
              style={styles.input}
              value={estiloLuta}
              onChangeText={setEstiloLuta}
              placeholder="Ex: Ansatsuken"
              returnKeyType="next"
              onSubmitEditing={() => paisRef.current?.focus()}
            />
          </View>

          <Text style={styles.label}>País de Origem</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="public" size={20} color="#1565C0" style={styles.icon} />
            <TextInput
              ref={paisRef}
              style={styles.input}
              value={pais}
              onChangeText={setPais}
              placeholder="Ex: Japão"
              returnKeyType="send"
              onSubmitEditing={handleEnviar}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleEnviar}>
            <Text style={styles.buttonText}>ENVIAR SUGESTÃO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}