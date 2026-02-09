import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GreetingCardProps, DynamicStyles } from '../types';
import { getGreeting, formatName } from '../utils/greetingLogic';

const GreetingCard: React.FC<GreetingCardProps> = ({ name }) => {
  const greeting = getGreeting();
  const formattedName: string = formatName(name);

  // 🔥 Type-safe dynamic styles
  const dynamicStyles: DynamicStyles = {
    backgroundColor: greeting.color,
  };

  return (
    <View style={[styles.card, dynamicStyles]}>
      <Text style={styles.greetingText}>
        {greeting.text} {greeting.emoji}
      </Text>
      <Text style={styles.nameText}>{formattedName}!</Text>
      <Text style={styles.timeText}>
        Current time: {new Date().toLocaleTimeString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 25,
    borderRadius: 15,
    margin: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  greetingText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  nameText: {
    color: 'white',
    fontSize: 22,
    marginTop: 10,
  },
  timeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 15,
  },
});

export default GreetingCard;
