'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { GeometricTLogoMark } from '@/components/shared/BrandLogo';
import { useBranding } from '@/lib/hooks/useBranding';
import { useAuthStore } from '@/lib/store/authStore';
import { isSuperAdmin } from '@/lib/auth/permissions';
import { Palette, Upload, RotateCcw, Save, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

/**
 * Resizes uploaded image in browser to max 256x256 PNG data URL so logos save instantaneously.
 */
function resizeImageFileToDataUrl(file: File, maxDim = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('تعذر قراءة ملف SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png', 0.92));
      };
      img.onerror = () => reject(new Error('صيغة الصورة غير مدعومة.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.readAsDataURL(file);
  });
}

export default function AdminBrandingPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { branding, isLoading, updateBranding, isUpdating } = useBranding();

  const [mounted, setMounted] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [companySubtitle, setCompanySubtitle] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (branding) {
      setCompanyName(branding.companyName || 'مدير المهام');
      setCompanySubtitle(branding.companySubtitle ?? 'TaskSaaS');
      setLogoUrl(branding.logoUrl || '');
    }
  }, [branding]);

  useEffect(() => {
    if (mounted && user && !isSuperAdmin(user.role)) {
      router.replace('/admin/dashboard');
    }
  }, [mounted, user, router]);

  if (!mounted || isLoading) {
    return <LoadingSpinner size="lg" className="h-[50vh]" />;
  }

  if (!isSuperAdmin(user?.role)) {
    return null;
  }

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('يرجى اختيار ملف صورة صالح (PNG, SVG, JPG, WEBP).');
      return;
    }
    try {
      const optimizedDataUrl = await resizeImageFileToDataUrl(file, 256);
      setLogoUrl(optimizedDataUrl);
      toast.success('تم تجهيز الشعار في المعاينة. اضغط حفظ لاعتماده في المنصة.');
    } catch (err: any) {
      toast.error(err?.message || 'تعذر معالجة صورة الشعار.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleResetDefaultLogo = () => {
    setLogoUrl('');
    toast.info('تمت استعادة شعار حرف T الهندسي الافتراضي في المعاينة.');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || companyName.trim().length < 2) {
      toast.error('اسم الشركة يجب أن يتكون من حرفين على الأقل.');
      return;
    }
    try {
      await updateBranding({
        companyName: companyName.trim(),
        companySubtitle: companySubtitle.trim(),
        logoUrl,
      });
      toast.success('تم تحديث شعار واسم الشركة في جميع صفحات المنصة بنجاح!');
    } catch (err: any) {
      toast.error(err?.message || 'فشل حفظ إعدادات الهوية.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6 text-right"
      dir="rtl"
    >
      <PageHeader
        title="إعدادات الهوية وشعار الشركة (White-Label)"
        description="خصّص اسم شركتك وشعارها ليظهر تلقائياً في الشريط الجانبي، صفحة الهبوط، وشاشة تسجيل الدخول لجميع أعضاء الفريق."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Card */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 rounded-2xl bg-card dark:bg-[#0f172a] border border-border/60 dark:border-transparent p-6 shadow-200 dark:shadow-2xl space-y-5"
        >
          <div className="flex items-center gap-2.5 pb-3 border-b border-border/40 dark:border-white/[0.06]">
            <div className="h-9 w-9 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Palette className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-foreground">بيانات العلامة التجارية للشركة</h2>
              <p className="text-xs text-muted-foreground">متاح لمدير المنصة العام (Super Admin) فقط</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-foreground mb-1.5">
                اسم الشركة أو المنصة (بالعربية أو الإنجليزية)
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                maxLength={80}
                placeholder="مثال: شركة الرواد للتقنية"
                className="w-full px-4 py-2.5 rounded-xl bg-muted/40 dark:bg-[#162033] border border-border/70 dark:border-white/[0.06] text-sm font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-1.5">
                الوصف المختصر / الاسم الفرعي (اختياري)
              </label>
              <input
                type="text"
                value={companySubtitle}
                onChange={(e) => setCompanySubtitle(e.target.value)}
                maxLength={60}
                placeholder="مثال: TaskSaaS أو بوابة إدارة المشاريع"
                className="w-full px-4 py-2.5 rounded-xl bg-muted/40 dark:bg-[#162033] border border-border/70 dark:border-white/[0.06] text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-2">
                شعار الشركة (Logo)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <GeometricTLogoMark size="lg" logoUrl={logoUrl} alt={companyName} />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleLogoFileChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-600 dark:text-blue-400 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  <span>رفع شعار مخصص (PNG / SVG)</span>
                </button>

                {logoUrl && (
                  <button
                    type="button"
                    onClick={handleResetDefaultLogo}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>استعادة الشعار الهندسي (T)</span>
                  </button>
                )}
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                يفضل صورة مربعة شفافة الخلفية (PNG أو SVG). يتم تحسين المقاس تلقائياً لسرعة التحميل.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-border/40 dark:border-white/[0.06] flex justify-end">
            <button
              type="submit"
              disabled={isUpdating}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-md shadow-blue-600/20 transition-all disabled:opacity-60 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>{isUpdating ? 'جاري الحفظ...' : 'حفظ وتعميم الهوية'}</span>
            </button>
          </div>
        </form>

        {/* Live Preview Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-card dark:bg-[#0f172a] border border-border/60 dark:border-transparent p-6 shadow-200 dark:shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>معاينة حية مباشرة</span>
              </span>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>يتحدث تلقائياً</span>
              </span>
            </div>

            {/* Dark Preview */}
            <div className="rounded-2xl bg-[#0b1120] p-4 text-white space-y-3 shadow-lg">
              <p className="text-[10px] font-bold text-slate-400">الظهور في الوضع الداكن (الشريط الجانبي والهيدر)</p>
              <div className="flex items-center justify-between rounded-xl bg-[#111c34]/80 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <GeometricTLogoMark size="md" logoUrl={logoUrl} alt={companyName} />
                  <div>
                    <p className="text-sm font-extrabold text-white leading-tight">
                      {companyName || 'مدير المهام'}
                    </p>
                    {companySubtitle && (
                      <p className="text-[10px] font-bold text-sky-400 leading-tight">
                        {companySubtitle}
                      </p>
                    )}
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                  نشط
                </span>
              </div>
            </div>

            {/* Light Preview */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-slate-900 space-y-3">
              <p className="text-[10px] font-bold text-slate-500">الظهور في الوضع الفاتح</p>
              <div className="flex items-center justify-between rounded-xl bg-white border border-slate-200/70 px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <GeometricTLogoMark size="md" logoUrl={logoUrl} alt={companyName} />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 leading-tight">
                      {companyName || 'مدير المهام'}
                    </p>
                    {companySubtitle && (
                      <p className="text-[10px] font-bold text-blue-600 leading-tight">
                        {companySubtitle}
                      </p>
                    )}
                  </div>
                </div>
                <span className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                  معاينة
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
