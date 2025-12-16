import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import api from '../services/api';

export default function Feed({ navigation }: any) {
  const [posts, setPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true); 

  async function loadPosts() {
    if (loading || (!hasMore && page > 1)) return;
    
    setLoading(true);

    try {
      console.log(`Buscando página ${page}...`);
      const response = await api.get(`/posts`, {
        params: { page: page, limit: 5 }
      });
      
      const novosPosts = response.data?.posts || []; 

      if (novosPosts.length === 0) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      if (page === 1) {
        setPosts(novosPosts);
      } else {
        setPosts(oldPosts => [...oldPosts, ...novosPosts]);
      }
      
      setPage(p => p + 1);

    } catch (error) {
      console.log('Erro ao buscar posts:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="Novo Post" onPress={() => navigation.navigate('CreatePost')} />
        <Button title="Usuários" onPress={() => navigation.navigate('UserList')} color="purple" />
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item, index) => String(item.id || index)} 
        onEndReached={loadPosts}
        onEndReachedThreshold={0.1}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.imageContainer}>
              {item.imageId ? (
                <Image 
                  source={{ uri: item.imageId }} 
                  style={styles.postImage} 
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.postImage, { backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center' }]}>
                  <Text>Sem Imagem</Text>
                </View>
              )}
            </View>
            
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text style={styles.postContent}>{item.content}</Text>
            <Text style={styles.author}>Autor ID: {item.authorId}</Text>
            
            <View style={styles.deleteButton}>
              <Button 
                title="Excluir" 
                color="red"
                onPress={() => navigation.navigate('DeletePost', { postId: item.id })} 
              />
            </View>
          </View>
        )}
        ListFooterComponent={loading ? <ActivityIndicator size="large" color="#0000ff" style={{ margin: 20 }} /> : null}
        ListEmptyComponent={!loading ? <Text style={styles.emptyText}>Nenhum post encontrado.</Text> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, paddingTop: 40, backgroundColor: '#f0f2f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  card: { 
    marginBottom: 20, 
    padding: 15, 
    backgroundColor: '#fff', 
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 2
  },
  imageContainer: { width: '100%', height: 250, marginBottom: 10, borderRadius: 8, overflow: 'hidden' },
  postImage: { width: '100%', height: '100%' },
  postTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  postContent: { fontSize: 14, color: '#333', marginBottom: 10 },
  author: { fontSize: 12, color: '#888', marginBottom: 10 },
  deleteButton: { marginTop: 5 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#666' }
});