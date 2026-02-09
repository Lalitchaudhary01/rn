import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Button, 
  StyleSheet, 
  Text,
  Alert 
} from 'react-native';
import { NameInputProps } from '../types';
import { validateName } from '../utils/greetingLogic';

const NameInput: React.FC<NameInputProps> = ({ onSubmit }) => {
  // 🔥 Typed state
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (): void => {
    // Validation
    const validation = validateName(name);
    
    if (!validation.isValid) {
      setError(validation.error || 'Invalid input');
      Alert.alert('Error', validation.error || 'Invalid input');
      return;
    }
    
    setError(''); // Clear error
    onSubmit(name);
    setName(''); // Clear input
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholder="Enter your name..."
        value={name}
        onChangeText={(text: string) => {
          setName(text);
          if (error) setError('');
        }}
        autoCapitalize="words"
        placeholderTextColor="#999"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <Button title="Update Greeting" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16,
    color: '#333',
  },
  inputError: {
    borderColor: '#e74c3c',
    borderWidth: 2,
  },
  errorText: {
    color: '#e74c3c',
    marginBottom: 10,
    fontSize: 12,
  },
});

export default NameInput;