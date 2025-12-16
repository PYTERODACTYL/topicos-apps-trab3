// src/routes/index.tsx
import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from '../screens/Login';
import Cadastro from '../screens/Cadastro';
import Feed from '../screens/Feed';
import CreatePost from '../screens/CreatePost';
import UserList from '../screens/UserList';
import DeletePost from '../screens/DeletePost'; 

import { AuthContext } from '../contexts/AuthContext';

const Stack = createStackNavigator();

export default function Routes() {
  const { signed, loading } = useContext(AuthContext) as any;

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {signed ? (
          <>
            <Stack.Screen name="Feed" component={Feed} />
            <Stack.Screen name="UserList" component={UserList} />
            <Stack.Screen name="CreatePost" component={CreatePost} />
            <Stack.Screen name="DeletePost" component={DeletePost} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Cadastro" component={Cadastro} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}