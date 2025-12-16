import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import api from '../services/api';

export default function CreatePost({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function handleCreate() {
    if (!title || !content || !imageUri) return Alert.alert('Preencha tudo e escolha uma foto!');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);

    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename || '');
    const type = match ? `image/${match[1]}` : `image/jpeg`;

    formData.append('foto', {
      uri: imageUri,
      name: filename || 'upload.jpg',
      type,
    } as any);

    try {
      await api.post('/posts', formData);
      
      Alert.alert('Sucesso!', 'Post criado.');
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao criar post:", error);
      Alert.alert('Erro', 'O servidor retornou erro 500 (falha interna).');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título:</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Conteúdo:</Text>
      <TextInput style={styles.input} value={content} onChangeText={setContent} />

      <Button title="Escolher Foto" onPress={pickImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={styles.preview} />}

      <View style={{ marginTop: 20 }}>
        <Button title="PUBLICAR" onPress={handleCreate} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  preview: { width: 100, height: 100, marginTop: 10, alignSelf: 'center' }
});