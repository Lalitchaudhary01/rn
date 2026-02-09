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

// Existing types...

// 🔥 User Profile Types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio: string;
  location: string;
  joinedDate: Date;
  stats: UserStats;
}

export interface UserStats {
  posts: number;
  followers: number;
  following: number;
}

// 🔥 Component Props Hierarchy
export interface ProfileContainerProps {
  user: UserProfile;
  onEdit: (field: keyof UserProfile, value: string) => void;
}

export interface ProfileHeaderProps {
  name: string;
  avatar?: string;
  location: string;
  joinedDate: Date;
}

export interface ProfileStatsProps {
  stats: UserStats;
  onStatPress?: (type: 'posts' | 'followers' | 'following') => void;
}

export interface ProfileBioProps {
  bio: string;
  email: string;
  onBioEdit: (newBio: string) => void;
}

// 🔥 Edit Mode Types
export interface EditableFieldProps {
  label: string;
  value: string;
  isEditing: boolean;
  onSave: (value: string) => void;
  onCancel: () => void;
}
