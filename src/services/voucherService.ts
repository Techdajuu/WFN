import { supabase } from '@/lib/supabase';
import { Voucher } from '@/types';

export const voucherService = {
  // Fetch all vouchers
  async getVouchers(): Promise<Voucher[]> {
    const { data, error } = await supabase
      .from('vouchers')
      .select('*')
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching vouchers:', error);
      throw error;
    }

    return data || [];
  },

  // Fetch vouchers by project
  async getVouchersByProject(projectId: string): Promise<Voucher[]> {
    const { data, error } = await supabase
      .from('vouchers')
      .select('*')
      .eq('projectId', projectId)
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching vouchers by project:', error);
      throw error;
    }

    return data || [];
  },

  // Fetch a single voucher by ID
  async getVoucherById(id: string): Promise<Voucher | null> {
    const { data, error } = await supabase
      .from('vouchers')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching voucher:', error);
      throw error;
    }

    return data;
  },

  // Create a new voucher
  async createVoucher(voucher: Omit<Voucher, 'id'>): Promise<Voucher> {
    const { data, error } = await supabase
      .from('vouchers')
      .insert([voucher])
      .select()
      .single();

    if (error) {
      console.error('Error creating voucher:', error);
      throw error;
    }

    return data;
  },

  // Update a voucher
  async updateVoucher(id: string, updates: Partial<Voucher>): Promise<Voucher> {
    const { data, error } = await supabase
      .from('vouchers')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating voucher:', error);
      throw error;
    }

    return data;
  },

  // Delete a voucher
  async deleteVoucher(id: string): Promise<void> {
    const { error } = await supabase
      .from('vouchers')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting voucher:', error);
      throw error;
    }
  },
};
