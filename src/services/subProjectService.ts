import { supabase } from '@/lib/supabase';

export interface SubProject {
  id: string;
  name: string;
  description: string;
  status?: "Planned" | "In Progress" | "Completed" | "On Hold";
  project_id: string;
}

export type CreateSubProjectInput = Omit<SubProject, "id">;

export const subProjectService = {
  // Fetch all sub-projects
  async getSubProjects(): Promise<SubProject[]> {
    const { data, error } = await supabase
      .from('sub_projects')
      .select('*');

    if (error) {
      console.error('Error fetching sub-projects:', error);
      throw error;
    }

    return data || [];
  },

  // Fetch a single sub-project by ID
  async getSubProjectById(id: string): Promise<SubProject | null> {
    const { data, error } = await supabase
      .from('sub_projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching sub-project:', error);
      throw error;
    }

    return data;
  },

  // Create a new sub-project
  async createSubProject(subProject: CreateSubProjectInput): Promise<SubProject> {
    const { data, error } = await supabase
      .from('sub_projects')
      .insert([subProject])
      .select()
      .single();

    if (error) {
      console.error('Error creating sub-project:', error);
      throw error;
    }

    return data;
  },

  // Update a sub-project
  async updateSubProject(id: string, updates: Partial<SubProject>): Promise<SubProject> {
    const { data, error } = await supabase
      .from('sub_projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating sub-project:', error);
      throw error;
    }

    return data;
  },

  // Delete a sub-project
  async deleteSubProject(id: string): Promise<void> {
    const { error } = await supabase
      .from('sub_projects')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting sub-project:', error);
      throw error;
    }
  },
};
