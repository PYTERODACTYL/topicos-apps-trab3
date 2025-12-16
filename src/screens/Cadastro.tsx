import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import api from '../services/api';

export default function Cadastro({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister() {
    if (!name || !email || !password) {
      return Alert.alert('Atenção', 'Preencha todos os campos!');
    }

    try {
      await api.post('/users', {
        name,
        email,
        password,
      });
      
      Alert.alert('Sucesso!', 'Conta criada. Faça login agora.');
      navigation.goBack(); 
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível criar a conta. Tente outro email.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput 
        style={styles.input} 
        value={name} 
        onChangeText={setName} 
        placeholder="Seu nome completo"
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail} 
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="seu@email.com"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput 
        style={styles.input} 
        value={password} 
        onChangeText={setPassword} 
        secureTextEntry 
        placeholder="******"
      />

      <View style={styles.buttonContainer}>
        <Button title="CADASTRAR" onPress={handleRegister} />
        <Button title="Voltar" onPress={() => navigation.goBack()} color="gray" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  label: { fontSize: 16, marginBottom: 5, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, backgroundColor: '#fff' },
  buttonContainer: { marginTop: 30, gap: 10 }
});