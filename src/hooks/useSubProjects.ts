import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subProjectService, SubProject, CreateSubProjectInput } from '@/services/subProjectService';

export const useSubProjects = () => {
  return useQuery({
    queryKey: ['subProjects'],
    queryFn: () => subProjectService.getSubProjects(),
  });
};

export const useSubProject = (id: string) => {
  return useQuery({
    queryKey: ['subProjects', id],
    queryFn: () => subProjectService.getSubProjectById(id),
    enabled: !!id,
  });
};

export const useCreateSubProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subProject: CreateSubProjectInput) => subProjectService.createSubProject(subProject),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subProjects'] });
    },
  });
};

export const useUpdateSubProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<SubProject> }) =>
      subProjectService.updateSubProject(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['subProjects'] });
      queryClient.invalidateQueries({ queryKey: ['subProjects', data.id] });
    },
  });
};

export const useDeleteSubProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subProjectService.deleteSubProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subProjects'] });
    },
  });
};
