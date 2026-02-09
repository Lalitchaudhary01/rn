import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, StatusBar } from 'react-native';
import GreetingCard from './src/components/GreetingCard';
import NameInput from './src/components/NameInput';

const App: React.FC = () => {
  // 🔥 Typed state
  const [userName, setUserName] = useState<string>('Bhai');

  // 🔥 Typed handler
  const handleNameSubmit = (name: string): void => {
    setUserName(name);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <GreetingCard name={userName} />
        <NameInput onSubmit={handleNameSubmit} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    marginTop: 50,
  },
});

export default App;
