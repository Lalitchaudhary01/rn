import { UserProfile } from '../types';

export const mockUser: UserProfile = {
  id: '1',
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  avatar: 'https://i.pravatar.cc/300',
  bio: 'Full-stack developer learning React Native. Love coding and coffee! ☕',
  location: 'Mumbai, India',
  joinedDate: new Date('2023-01-15'),
  stats: {
    posts: 42,
    followers: 1337,
    following: 89,
  },
};
