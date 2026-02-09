// 🔥 Sab types central yahan define karunga

// Greeting ka type
export interface Greeting {
  text: string;
  emoji: string;
  color: string;
}

// Props types
export interface GreetingCardProps {
  name?: string; // ? means optional
}

export interface NameInputProps {
  onSubmit: (name: string) => void; // Function type
}

// Time ranges ke liye
export type TimeRange = 'morning' | 'afternoon' | 'evening' | 'night';

// Existing types...

// 🔥 Validation return type
export interface ValidationResult {
  isValid: boolean;
  error?: string; // Optional error message
}

// 🔥 Style types
export interface DynamicStyles {
  backgroundColor: string;
}
