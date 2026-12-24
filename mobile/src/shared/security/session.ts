import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const TOKEN_KEY = 'session_token';

type Session = {
  token: string | null;
  saveToken: (token: string) => void;
};

export const useSession = create<Session>((set) => ({
  token: SecureStore.getItem(TOKEN_KEY),
  saveToken: (token) => {
    SecureStore.setItem(TOKEN_KEY, token);
    set({ token });
  },
}));
