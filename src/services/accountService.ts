import { supabase } from '@/lib/supabase';
import { Account } from '@/types';

export const accountService = {
  // Fetch all accounts
  async getAccounts(): Promise<Account[]> {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .order('code', { ascending: true });

    if (error) {
      console.error('Error fetching accounts:', error);
      throw error;
    }

    return data || [];
  },

  // Fetch accounts by type
  async getAccountsByType(type: string): Promise<Account[]> {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('type', type)
      .order('code', { ascending: true });

    if (error) {
      console.error('Error fetching accounts by type:', error);
      throw error;
    }

    return data || [];
  },

  // Create a new account
  async createAccount(account: Omit<Account, 'id'>): Promise<Account> {
    const { data, error } = await supabase
      .from('accounts')
      .insert([account])
      .select()
      .single();

    if (error) {
      console.error('Error creating account:', error);
      throw error;
    }

    return data;
  },

  // Update an account
  async updateAccount(id: string, updates: Partial<Account>): Promise<Account> {
    const { data, error } = await supabase
      .from('accounts')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating account:', error);
      throw error;
    }

    return data;
  },

  // Delete an account
  async deleteAccount(id: string): Promise<void> {
    const { error } = await supabase
      .from('accounts')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting account:', error);
      throw error;
    }
  },
};
