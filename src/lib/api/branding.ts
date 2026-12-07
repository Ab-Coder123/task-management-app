import { apiFetch } from './base';

export interface BrandingSettings {
  companyName: string;
  companySubtitle: string;
  logoUrl: string;
  updatedAt?: string;
}

export const DEFAULT_BRANDING: BrandingSettings = {
  companyName: 'مدير المهام',
  companySubtitle: 'TaskSaaS',
  logoUrl: '',
};

export const brandingApi = {
  getBranding: async (): Promise<BrandingSettings> => {
    try {
      const res = await apiFetch<BrandingSettings>('/api/branding', {
        method: 'GET',
      });
      return {
        companyName: res?.companyName || DEFAULT_BRANDING.companyName,
        companySubtitle: res?.companySubtitle ?? DEFAULT_BRANDING.companySubtitle,
        logoUrl: res?.logoUrl || '',
        updatedAt: res?.updatedAt,
      };
    } catch {
      return DEFAULT_BRANDING;
    }
  },

  updateBranding: async (
    payload: Partial<Pick<BrandingSettings, 'companyName' | 'companySubtitle' | 'logoUrl'>>
  ): Promise<BrandingSettings> => {
    const res = await apiFetch<{ branding: BrandingSettings; message?: string }>('/api/branding', {
      method: 'PUT',
      bodyData: payload,
    });
    return res.branding;
  },
};
