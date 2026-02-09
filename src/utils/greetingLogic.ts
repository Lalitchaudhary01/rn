import { Greeting, TimeRange } from '../types';

// 🔥 Pure function with return type
export const getGreeting = (): Greeting => {
  const hour: number = new Date().getHours();

  // Logic with strict typing
  if (hour >= 5 && hour < 12) {
    return {
      text: 'Good Morning',
      emoji: '☀️',
      color: '#f39c12',
    };
  } else if (hour >= 12 && hour < 17) {
    return {
      text: 'Good Afternoon',
      emoji: '🌤️',
      color: '#3498db',
    };
  } else if (hour >= 17 && hour < 21) {
    return {
      text: 'Good Evening',
      emoji: '🌙',
      color: '#9b59b6',
    };
  } else {
    return {
      text: 'Good Night',
      emoji: '🌑',
      color: '#2c3e50',
    };
  }
};

// 🔥 Time range detect karne ka function
export const getTimeRange = (): TimeRange => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
};

// 🔥 String manipulation with type safety
export const formatName = (name: string | undefined): string => {
  if (!name) return 'Guest';

  return name
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (l: string) => l.toUpperCase());
};

// 🔥 Validation functions
export const validateName = (
  name: string,
): { isValid: boolean; error?: string } => {
  const trimmed = name.trim();

  if (trimmed.length === 0) {
    return { isValid: false, error: 'Please enter a name!' };
  }

  if (trimmed.length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters!' };
  }

  if (/\d/.test(trimmed)) {
    return { isValid: false, error: 'Name cannot contain numbers!' };
  }

  return { isValid: true };
};
