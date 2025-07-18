import React from 'react';
import { View, Text, Button } from 'react-native';
import { firebase } from '../firebase';

export default function HomeScreen() {
  const handleLogout = async () => {
    await firebase.auth().signOut();
  };

  return (
    <View>
      <Text>Welcome to NearCircle</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}