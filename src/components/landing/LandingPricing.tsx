'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Sparkles,
  BookOpen,
  ArrowLeft,
  ShieldCheck,
  Palette,
  Container,
  MonitorSmartphone,
} from 'lucide-react';

const INCLUDED_FEATURES = [
  'امتلاك النسخة كاملة لشركتك دفعة واحدة بدون رسوم شهرية على كل موظف',
  'لوحة تحكم جاهزة (White-Label) لتغيير اسم وشعار شركتك في ثوانٍ',
  'نظام صلاحيات ثلاثي متكامل (Super Admin + Team Leader + User) وفِرق غير محدودة',
  'حزمة Docker جاهزة للتنصيب السريع على سيرفر شركتك بقاعدة بيانات معزولة 100%',
  'تطبيقات سطح المكتب (Windows / macOS / Linux) وتثبيت فوري للموبايل (PWA)',
  'جلسة إعداد مبدئية (Zoom Onboarding) + كتالوج تشغيل متكامل لفريقك',
];

export default function LandingPricing() {
  const [currency, setCurrency] = useState<'EGP' | 'USD'>('EGP');

  return (
    <section
      id="pricing"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-[#0b1120] border-t border-border/50 dark:border-transparent"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3.5 py-1 text-xs font-extrabold text-blue-600 dark:text-sky-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>تسعير موحّد وشفاف بدون اشتراكات معقدة</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            امتلك النظام كاملاً لشركتك بسعر موحّد
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            بدلاً من دفع اشتراك شهري بالدولار عن كل موظف، احصل على نسختك الخاصة المستقلة بكامل المميزات وبيانات معزولة تماماً لشركتك.
          </p>

          {/* Currency Switcher */}
          <div className="pt-2 inline-flex items-center rounded-xl bg-card dark:bg-[#111c34] p-1 border border-border/60 dark:border-transparent shadow-100">
            <button
              type="button"
              onClick={() => setCurrency('EGP')}
              className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                currency === 'EGP'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              بالجنيه المصري (EGP)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              بالدولار الأمريكي (USD)
            </button>
          </div>
        </div>

        {/* Unified Pricing Card */}
        <div className="rounded-3xl bg-card dark:bg-[#0f172a] border border-border/70 dark:border-transparent shadow-300 dark:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Price & CTA Side */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0b1120] via-[#13203d] to-[#1d4ed8] text-white p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-sky-400/15 border border-sky-300/25 px-3 py-1 text-[11px] font-extrabold text-sky-300">
                  باقة امتلاك المشروع الكاملة • Full SaaS License
                </span>

                <div className="pt-2">
                  {currency === 'EGP' ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-black tracking-tight">2,000</span>
                      <span className="text-base font-extrabold text-sky-300">جنيه مصري</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2" dir="ltr">
                      <span className="text-4xl sm:text-5xl font-black tracking-tight">$37</span>
                      <span className="text-base font-extrabold text-sky-300">USD</span>
                    </div>
                  )}
                  <p className="mt-2 text-xs text-slate-300 font-semibold">
                    {currency === 'EGP'
                      ? 'يعادل تقريباً $37 دولار أمريكي • يُدفع مرة واحدة فقط'
                      : 'يعادل 2,000 جنيه مصري • دفعة واحدة بدون رسوم شهرية'}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 text-center">
                  <div className="rounded-xl bg-white/[0.07] p-2.5">
                    <Palette className="h-4 w-4 mx-auto text-sky-300 mb-1" />
                    <span className="block text-[10px] font-bold text-slate-200">تخصيص الشعار</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.07] p-2.5">
                    <Container className="h-4 w-4 mx-auto text-emerald-400 mb-1" />
                    <span className="block text-[10px] font-bold text-slate-200">جاهز بـ Docker</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.07] p-2.5">
                    <MonitorSmartphone className="h-4 w-4 mx-auto text-amber-300 mb-1" />
                    <span className="block text-[10px] font-bold text-slate-200">ويب وديسكتوب</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-8">
                <Link
                  href="/register"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 hover:bg-sky-50 px-5 py-3 text-xs sm:text-sm font-extrabold shadow-lg transition-all"
                >
                  <span>ابدأ تجربة النظام الآن</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/catalog"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 text-white px-5 py-2.5 text-xs font-bold transition-all"
                >
                  <BookOpen className="h-4 w-4 text-sky-300" />
                  <span>تصفح كتالوج النظام والصلاحيات</span>
                </Link>
              </div>
            </div>

            {/* Included Items Side */}
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-foreground mb-4 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                  <span>كل ما تحصل عليه الشركة ضمن السعر الموحّد:</span>
                </h3>
                <ul className="space-y-3.5">
                  {INCLUDED_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-semibold">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-muted/40 dark:bg-[#151f35] p-4 text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">ملاحظة للشركات:</strong> عند شراء النسخة يتم تسليم حزمة التشغيل الكاملة مع إمكانية الدخول في اجتماع إعداد سريع (<span dir="ltr">Zoom Onboarding</span>) لضبط شعار الشركة والأقسام الرئيسية في دقائق.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
