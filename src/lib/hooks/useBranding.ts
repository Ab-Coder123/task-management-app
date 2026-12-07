import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { brandingApi, BrandingSettings, DEFAULT_BRANDING } from '../api/branding';

export function useBranding() {
  const queryClient = useQueryClient();

  const brandingQuery = useQuery({
    queryKey: ['branding'],
    queryFn: brandingApi.getBranding,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const updateBrandingMutation = useMutation({
    mutationFn: (
      payload: Partial<Pick<BrandingSettings, 'companyName' | 'companySubtitle' | 'logoUrl'>>
    ) => brandingApi.updateBranding(payload),
    onSuccess: (updated) => {
      queryClient.setQueryData(['branding'], updated);
      queryClient.invalidateQueries({ queryKey: ['branding'] });
    },
  });

  return {
    branding: brandingQuery.data || DEFAULT_BRANDING,
    isLoading: brandingQuery.isLoading,
    updateBranding: updateBrandingMutation.mutateAsync,
    isUpdating: updateBrandingMutation.isPending,
  };
}
