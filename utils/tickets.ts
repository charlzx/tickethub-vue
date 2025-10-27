import type { z } from 'zod';
import type { ticketSchema } from '@/utils/schemas';
import type { Ticket } from '@/utils/types';

const TICKETS_KEY = 'ticketapp_tickets';

// Get the current user's ID from localStorage session
const getCurrentUserId = (): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    const sessionJson = localStorage.getItem('ticketapp_session');
    if (!sessionJson) return null;
    const session = JSON.parse(sessionJson);
    return session?.user?.id || null;
  } catch {
    return null;
  }
};

// Here, we use localStorage as a mock database (SSR-safe)
// Tickets are now stored per user
const getTicketsFromStorage = (): Ticket[] => {
  if (typeof window === 'undefined') return [];
  const userId = getCurrentUserId();
  if (!userId) return [];
  
  const ticketsJson = localStorage.getItem(TICKETS_KEY);
  if (!ticketsJson) return [];
  
  let allTickets: Record<string, Ticket[]>;
  
  try {
    const parsed = JSON.parse(ticketsJson);
    
    // Check if it's the old format (array) and migrate to new format (object)
    if (Array.isArray(parsed)) {
      allTickets = {};
      // Old tickets are discarded since we don't know which user they belong to
      localStorage.setItem(TICKETS_KEY, JSON.stringify({}));
      return [];
    } else {
      allTickets = parsed;
    }
  } catch (error) {
    console.error('Error parsing tickets:', error);
    return [];
  }
  
  // Return only tickets for the current user
  return allTickets[userId] || [];
};

const saveTicketsToStorage = (tickets: Ticket[]) => {
  if (typeof window === 'undefined') return;
  const userId = getCurrentUserId();
  if (!userId) return;
  
  const ticketsJson = localStorage.getItem(TICKETS_KEY);
  const allTickets: Record<string, Ticket[]> = ticketsJson ? JSON.parse(ticketsJson) : {};
  
  // Save tickets for the current user
  allTickets[userId] = tickets;
  localStorage.setItem(TICKETS_KEY, JSON.stringify(allTickets));
};

export const getTickets = async (): Promise<Ticket[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getTicketsFromStorage().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }, 300);
  });
};

export const createTicket = async (data: z.infer<typeof ticketSchema>): Promise<Ticket> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tickets = getTicketsFromStorage();
      const newTicket: Ticket = {
        id: `TICK-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedTickets = [...tickets, newTicket];
      saveTicketsToStorage(updatedTickets);
      resolve(newTicket);
    }, 300);
  });
};

export const updateTicket = async (id: string, data: z.infer<typeof ticketSchema>): Promise<Ticket> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let tickets = getTicketsFromStorage();
      const ticketIndex = tickets.findIndex(t => t.id === id);
      if (ticketIndex === -1) {
        return reject(new Error("Ticket not found"));
      }
      const updatedTicket = {
        ...tickets[ticketIndex],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      tickets[ticketIndex] = updatedTicket;
      saveTicketsToStorage(tickets);
      resolve(updatedTicket);
    }, 300);
  });
};

export const deleteTicket = async (id: string): Promise<{ success: boolean }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let tickets = getTicketsFromStorage();
      const newTickets = tickets.filter(t => t.id !== id);
      if (tickets.length === newTickets.length) {
        return reject(new Error("Ticket not found"));
      }
      saveTicketsToStorage(newTickets);
      resolve({ success: true });
    }, 300);
  });
};
