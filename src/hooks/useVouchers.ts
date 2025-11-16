import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { voucherService } from '@/services/voucherService';
import { Voucher } from '@/types';

export const useVouchers = () => {
  return useQuery({
    queryKey: ['vouchers'],
    queryFn: () => voucherService.getVouchers(),
  });
};

export const useVouchersByProject = (projectId: string) => {
  return useQuery({
    queryKey: ['vouchers', projectId],
    queryFn: () => voucherService.getVouchersByProject(projectId),
    enabled: !!projectId,
  });
};

export const useVoucher = (id: string) => {
  return useQuery({
    queryKey: ['vouchers', id],
    queryFn: () => voucherService.getVoucherById(id),
    enabled: !!id,
  });
};

export const useCreateVoucher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (voucher: Omit<Voucher, 'id'>) => voucherService.createVoucher(voucher),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vouchers'] });
    },
  });
};

export const useUpdateVoucher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Voucher> }) =>
      voucherService.updateVoucher(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['vouchers'] });
      queryClient.invalidateQueries({ queryKey: ['vouchers', data.id] });
    },
  });
};

export const useDeleteVoucher = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => voucherService.deleteVoucher(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vouchers'] });
    },
  });
};
