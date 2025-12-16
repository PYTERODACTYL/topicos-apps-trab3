import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import api from '../services/api';

export default function DeletePost({ route, navigation }: any) {
  const { postId } = route.params;

  async function handleConfirmDelete() {
    try {
      await api.delete(`/posts/${postId}`);
      Alert.alert('Apagado!', 'O post foi removido.');
      navigation.goBack();
    } catch (error) {
      console.log(error);
      
      Alert.alert('Erro', 'Não foi possível apagar.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.warning}>Tem certeza que deseja excluir o post {postId}?</Text>
      <Text>Essa ação não pode ser desfeita.</Text>
      
      <View style={styles.buttons}>
        <Button title="Cancelar" onPress={() => navigation.goBack()} />
        <Button title="CONFIRMAR EXCLUSÃO" color="red" onPress={handleConfirmDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  warning: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 20, marginTop: 30 }
});