// src/screens/UserList.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import api from '../services/api';

export default function UserList() {
  const [users, setUsers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  async function loadUsers() {
    if (loading) return;
    setLoading(true);

    try {
      const response = await api.get('/users', {
        params: { page: page, limit: 10 } 
      });

      const novosUsuarios = response.data.users || []; 

      if (novosUsuarios.length === 0) {
        setLoading(false);
        return;
      }

      setUsers(prevUsers => page === 1 ? novosUsuarios : [...prevUsers, ...novosUsuarios]);
      setPage(page + 1);

    } catch (error) {
      console.log('Erro ao buscar usuários', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuários da Rede</Text>
      
      <FlatList
        data={users}
        keyExtractor={(item, index) => String(item.id || index)} 
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userEmail}>{item.email}</Text>
          </View>
        )}
        onEndReached={loadUsers}
        onEndReachedThreshold={0.1}
        ListFooterComponent={loading ? <ActivityIndicator size="small" color="#0000ff" /> : null}
        ListEmptyComponent={<Text style={{textAlign: 'center'}}>Nenhum usuário encontrado.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 5
  },
  userName: { fontSize: 18, fontWeight: 'bold' },
  userEmail: { fontSize: 14, color: '#666' }
});