import type { z } from 'zod';
import type { loginSchema, signupSchema } from '@/utils/schemas';
import type { User } from '@/utils/types';

const SESSION_KEY = 'ticketapp_session';
const USERS_KEY = 'ticketapp_users';

interface StoredUser extends User {
  password: string;
}

// Helper to get users from localStorage (SSR-safe)
const getUsers = (): StoredUser[] => {
  if (process.server) return [];
  const usersJson = localStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Helper to save users to localStorage (SSR-safe)
const saveUsers = (users: StoredUser[]) => {
  if (process.server) return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const signUp = async (details: z.infer<typeof signupSchema>): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const existingUser = users.find(u => u.email === details.email);

      if (existingUser) {
        return reject(new Error("User with this email already exists."));
      }

      const newUser: User = {
        id: new Date().toISOString(),
        email: details.email,
        name: details.name,
      };

      // Store user with password (in a real app, this would be hashed)
      const storedUser: StoredUser = {
        ...newUser,
        password: details.password
      };

      const updatedUsers = [...users, storedUser];
      saveUsers(updatedUsers);

      // Automatically log in the user after signup
      const session = { token: 'mock-token-' + newUser.id, user: newUser };
      if (process.client) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
      resolve(newUser);
    }, 500);
  });
};

export const logIn = async (credentials: z.infer<typeof loginSchema>): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const storedUser = users.find(u => u.email === credentials.email);

      // Check if user exists
      if (!storedUser) {
        return reject(new Error("Invalid email or password."));
      }

      // Check the password
      if (storedUser.password !== credentials.password) {
        return reject(new Error("Invalid email or password."));
      }

      // Return user without password
      const user: User = {
        id: storedUser.id,
        email: storedUser.email,
        name: storedUser.name
      };

      const session = { token: 'mock-token-' + user.id, user };
      if (process.client) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
      resolve(user);
    }, 500);
  });
};

export const logOut = () => {
  if (process.client) {
    localStorage.removeItem(SESSION_KEY);
  }
};

export const getSession = (): { token: string; user: User } | null => {
  if (process.server) return null;
  const sessionJson = localStorage.getItem(SESSION_KEY);
  return sessionJson ? JSON.parse(sessionJson) : null;
};
