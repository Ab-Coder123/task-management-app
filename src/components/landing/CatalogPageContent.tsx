'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import LandingNavbar from '@/components/landing/LandingNavbar';
import LandingFooter from '@/components/landing/LandingFooter';
import { GeometricTLogoMark } from '@/components/shared/BrandLogo';
import {
  Crown,
  ShieldCheck,
  User as UserIcon,
  CheckCircle2,
  XCircle,
  Layers,
  CheckSquare,
  Palette,
  Container,
  Lock,
  Bell,
  FileText,
  ArrowLeft,
  BookOpen,
  Sparkles,
} from 'lucide-react';

type CatalogRoleKey = 'super_admin' | 'team_leader' | 'user';

interface RoleGuide {
  key: CatalogRoleKey;
  badge: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  icon: typeof Crown;
  screens: string[];
  permissions: string[];
  restrictions: string[];
}

const ROLE_GUIDES: RoleGuide[] = [
  {
    key: 'super_admin',
    badge: 'الإدارة العليا للمنصة',
    title: 'مدير المنصة العام (Super Admin)',
    subtitle: 'المسؤول الأول عن الشركة بالكامل، الهوية البصرية، هيكلة الأقسام والفِرق، وتعيين قادة الفِرق.',
    accentBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    accentText: 'text-amber-500',
    icon: Crown,
    screens: [
      'لوحة التحكم الشاملة (/admin/dashboard)',
      'إدارة جميع الفِرق والأقسام (/admin/teams)',
      'إدارة جميع المستخدمين والصلاحيات (/admin/users)',
      'إعدادات الهوية وشعار الشركة (/admin/branding)',
      'إدارة المهام، المهام المكتملة، التعليقات، والتقارير (/admin/*)',
    ],
    permissions: [
      'تغيير اسم الشركة ورفع شعار الشركة المخصص (White-Label) ليظهر في كافة صفحات النظام.',
      'استعراض وإنشاء وحذف الفِرق عبر جميع أقسام الشركة (البرمجة، التصميم، المنتجات، التسويق، المبيعات، العمليات).',
      'تعيين أو تغيير قائد كل فريق (Team Leader) من صفحة الفِرق أو صفحة المستخدمين مع مزامنة فورية.',
      'اعتماد أو رفض الحسابات الجديدة، نقل المستخدمين بين الفِرق، ترقية عضو إلى قائد فريق أو العكس، وحذف الحسابات.',
      'الاطلاع الكامل على كافة المهام، نسب الإنجاز، المرفقات، التعليقات، وتصدير التقارير على مستوى الشركة.',
    ],
    restrictions: [
      'لا يُسمح بإنشاء حساب Super Admin من صفحة التسجيل العامة حفاظاً على أمان المنصة.',
    ],
  },
  {
    key: 'team_leader',
    badge: 'الإدارة التنفيذية للفريق',
    title: 'قائد الفريق (Team Leader / Admin)',
    subtitle: 'يدير فريقه ومشاريعه باستقلالية كاملة داخل قسمه دون التداخل مع بيانات أو موظفي الفِرق الأخرى.',
    accentBg: 'bg-blue-500/15 text-blue-700 dark:text-sky-300',
    accentText: 'text-blue-500',
    icon: ShieldCheck,
    screens: [
      'لوحة تحكم قائد الفريق (/admin/dashboard)',
      'إدارة فريقي وإنشاء فريق في قسمي (/admin/teams)',
      'إدارة أعضاء فريقي واعتمادهم (/admin/users)',
      'إنشاء وتوزيع ومتابعة مهام الفريق (/admin/tasks)',
      'مراجعة تعليقات وتقارير وإشعارات الفريق (/admin/comments & /admin/reports)',
    ],
    permissions: [
      'الانضمام لفريق قائم أو إنشاء فريق جديد باسم مخصص عبر نافذة فورية (Popup) أثناء التسجيل أو من لوحة الفِرق.',
      'مراجعة واعتماد أو رفض طلبات انضمام الأعضاء التابعين لفريقه فقط.',
      'إنشاء المهام وتوزيعها على عضو أو عدة أعضاء في فريقه مع تحديد الأولوية وتاريخ التسليم.',
      'إضافة قوائم التحقق الفرعية (Checklist) ورفع المرفقات والملفات المرجعية للمهمة.',
      'متابعة تقدم كل عضو داخل المهمة بشكل مستقل، والرد على التعليقات، وإرسال تنبيهات لأعضاء فريقه.',
    ],
    restrictions: [
      'لا يرى ولا يعدّل مستخدمي أو مهام الفِرق الأخرى خارج نطاق فريقه.',
      'لا يملك صلاحية حذف الفِرق الرئيسية أو تغيير شعار الشركة أو ترقية صلاحيات قادة آخرين.',
    ],
  },
  {
    key: 'user',
    badge: 'التنفيذ والإنجاز اليومي',
    title: 'عضو الفريق / الموظف (User)',
    subtitle: 'بيئة عمل مركّزة وواضحة خالية من التشتت لعرض المهام المسندة إليه فقط مع مساحة مهام شخصية معزولة.',
    accentBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    accentText: 'text-emerald-500',
    icon: UserIcon,
    screens: [
      'لوحة المهام الرئيسية (/dashboard)',
      'تفاصيل المهمة، قائمة التحقق، المرفقات، والتعليقات (/tasks/[id])',
      'مساحة مهامي الشخصية الخاصة (/dashboard/personal-tasks)',
      'الإشعارات والتوجيهات (/dashboard/notifications)',
      'الملف الشخصي وتطبيق سطح المكتب (/dashboard/profile & /download)',
    ],
    permissions: [
      'التسجيل باختيار القسم والفريق والمسمى الوظيفي، والدخول فور اعتماد حسابه من الإدارة.',
      'عرض المهام المسندة إليه فقط، تحديث حالته ونسبة تقدمه الشخصي وعناصر الـ Checklist.',
      'رفع ملفات التسليم والصور والمستندات المؤمنة وكتابة التعليقات والملاحظات على المهمة.',
      'استخدام صفحة "مهامي الخاصة" لترتيب مسوداته وأولوياته اليومية بخصوصية تامة لا يراها غيره.',
      'استقبال الإشعارات الفورية على الويب وتطبيق سطح المكتب (Windows / Mac / Linux) والموبايل (PWA).',
    ],
    restrictions: [
      'لا يملك صلاحية إنشاء فِرق جديدة أو الدخول لشاشات الإدارة (/admin/*) أو الاطلاع على مهام غيره.',
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'تخصيص شعار واسم الشركة',
    desc: 'يدخل الـ Super Admin على صفحة "الهوية والشعار" لكتابة اسم الشركة ورفع شعارها في ثوانٍ.',
    icon: Palette,
  },
  {
    step: '02',
    title: 'تجهيز الأقسام والفِرق والقادة',
    desc: 'النظام يأتي بـ 6 أقسام جاهزة مع إمكانية إنشاء فِرق إضافية وتعيين قائد مستقل لكل فريق.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'انضمام الموظفين واعتمادهم',
    desc: 'يسجل كل موظف في قسمه وفريقه، ويظهر طلبه لقائد فريقه أو المدير العام لاعتماده بضغطة زر.',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'توزيع المهام والمرفقات',
    desc: 'ينشئ قائد الفريق المهمة ويحدد الأعضاء والموعد وقائمة التحقق والمرفقات، فيصل إشعار فوري للأعضاء.',
    icon: CheckSquare,
  },
  {
    step: '05',
    title: 'التنفيذ والتقارير اللحظية',
    desc: 'يحدّث كل عضو تقدمه ويرفع تسليماته، وتنعكس النسب فوراً في لوحة القائد والمدير العام والتقارير.',
    icon: FileText,
  },
];

const PERMISSION_MATRIX = [
  { feature: 'تغيير اسم وشعار الشركة (White-Label)', superAdmin: 'كامل', leader: '—', user: '—' },
  { feature: 'إنشاء فريق جديد داخل القسم', superAdmin: 'كل الأقسام', leader: 'داخل قسمه', user: '—' },
  { feature: 'حذف الفِرق وتعيين قادة الفِرق', superAdmin: 'كامل', leader: '—', user: '—' },
  { feature: 'اعتماد أو رفض الحسابات الجديدة', superAdmin: 'كل الشركة', leader: 'أعضاء فريقه', user: '—' },
  { feature: 'ترقية عضو إلى قائد فريق أو نقله لفريق آخر', superAdmin: 'كامل', leader: '—', user: '—' },
  { feature: 'إنشاء وتعديل وحذف المهام الجماعية', superAdmin: 'كل الشركة', leader: 'نطاق فريقه', user: '—' },
  { feature: 'تحديث حالة الإنجاز وقوائم التحقق (Checklist)', superAdmin: 'كامل', leader: 'نطاق فريقه', user: 'مهامه فقط' },
  { feature: 'رفع وتحميل المرفقات والتعليق على المهام', superAdmin: 'كل المهام', leader: 'مهام فريقه', user: 'مهامه فقط' },
  { feature: 'مساحة "مهامي الخاصة" السرية', superAdmin: 'متاح', leader: 'متاح', user: 'متاح (معزول)' },
  { feature: 'إرسال إشعارات وتوجيهات للأعضاء', superAdmin: 'كل الشركة', leader: 'أعضاء فريقه', user: '—' },
  { feature: 'تصدير التقارير ومتابعة الإحصائيات', superAdmin: 'كل الشركة', leader: 'نطاق فريقه', user: 'إحصائياته فقط' },
];

export default function CatalogPageContent() {
  const [selectedRole, setSelectedRole] = useState<CatalogRoleKey>('super_admin');
  const activeRole = ROLE_GUIDES.find((r) => r.key === selectedRole) || ROLE_GUIDES[0];
  const ActiveIcon = activeRole.icon;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <LandingNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-600/[0.06] to-transparent">
          <div className="max-w-6xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-4 py-1.5 text-xs font-extrabold text-blue-600 dark:text-sky-400">
              <BookOpen className="h-4 w-4" />
              <span>كتالوج النظام الرسمي ودليل الصلاحيات والتشغيل</span>
            </div>

            <div className="flex justify-center">
              <GeometricTLogoMark size="lg" />
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground max-w-3xl mx-auto leading-tight">
              كيف يعمل النظام؟ وما هي صلاحيات كل فرد داخل شركتك؟
            </h1>
            <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              دليل شامل ومبسّط يوضّح دورة العمل الكاملة داخل المنصة، وصلاحيات كل مستوى إداري بدايةً من
              <strong className="text-foreground"> مدير المنصة العام (Super Admin)</strong>، مروراً بـ
              <strong className="text-foreground"> قائد الفريق (Team Leader)</strong>، وحتى
              <strong className="text-foreground"> عضو الفريق (User)</strong>.
            </p>
          </div>
        </section>

        {/* 5-Step Workflow */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                دورة العمل في المنصة خلال 5 خطوات بسيطة
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                من لحظة تشغيل النسخة وتخصيص شعار شركتك وحتى تسليم المهام وإصدار التقارير
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WORKFLOW_STEPS.map((item) => {
                const StepIcon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-card dark:bg-[#0f172a] border border-border/60 dark:border-transparent p-5 shadow-200 dark:shadow-xl flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="h-9 w-9 rounded-xl bg-blue-600/10 text-blue-600 dark:text-sky-400 flex items-center justify-center">
                          <StepIcon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-xs font-black text-muted-foreground/60" dir="ltr">
                          #{item.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive 3-Role Explorer */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-[#0b1120]/70">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>هيكلية الصلاحيات الثلاثية (3-Tier RBAC)</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                اختر الدور لتستعرض صلاحياته وشاشاته بالتفصيل
              </h2>
            </div>

            {/* Role Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              {ROLE_GUIDES.map((role) => {
                const TabIcon = role.icon;
                const active = role.key === selectedRole;
                return (
                  <button
                    key={role.key}
                    type="button"
                    onClick={() => setSelectedRole(role.key)}
                    className={`flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                        : 'bg-card dark:bg-[#101828] text-muted-foreground hover:text-foreground border border-border/60 dark:border-transparent'
                    }`}
                  >
                    <TabIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>{role.title.split(' (')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Role Detail Card */}
            <div className="rounded-3xl bg-card dark:bg-[#0f172a] border border-border/60 dark:border-transparent p-6 sm:p-10 shadow-300 dark:shadow-2xl space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/40 dark:border-white/[0.06]">
                <div className="space-y-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold ${activeRole.accentBg}`}>
                    <ActiveIcon className="h-3.5 w-3.5" />
                    <span>{activeRole.badge}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-foreground">{activeRole.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">{activeRole.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Permissions */}
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="text-sm font-extrabold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                    <span>الصلاحيات والمهام المتاحة لهذا الدور:</span>
                  </h4>
                  <ul className="space-y-3">
                    {activeRole.permissions.map((perm) => (
                      <li
                        key={perm}
                        className="flex items-start gap-2.5 rounded-xl bg-muted/30 dark:bg-[#151f35] p-3.5 text-xs sm:text-sm text-foreground/90 font-semibold leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{perm}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screens & Security Boundaries */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl bg-muted/30 dark:bg-[#151f35] p-5 space-y-3">
                    <h4 className="text-xs font-extrabold text-primary uppercase tracking-wider">
                      الشاشات المتاحة في النظام
                    </h4>
                    <ul className="space-y-2 text-xs font-bold text-foreground">
                      {activeRole.screens.map((scr) => (
                        <li key={scr} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span>{scr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-rose-500/[0.07] p-5 space-y-2.5">
                    <h4 className="text-xs font-extrabold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5" />
                      <span>حدود العزل والأمان:</span>
                    </h4>
                    <ul className="space-y-2 text-xs text-muted-foreground font-semibold">
                      {activeRole.restrictions.map((res) => (
                        <li key={res} className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Comparison Matrix */}
        <section className="py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                جدول مقارنة الصلاحيات السريع
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                ملخص الفروق بين المستويات الثلاثة داخل المنصة
              </p>
            </div>

            <div className="w-full overflow-x-auto rounded-2xl bg-card dark:bg-[#0f172a] border border-border/60 dark:border-transparent shadow-200 dark:shadow-2xl">
              <table className="w-full min-w-[680px] text-right border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-muted/40 dark:bg-[#131d31] text-xs font-extrabold text-foreground">
                    <th className="px-5 py-4">الميزة / الصلاحية</th>
                    <th className="px-4 py-4 whitespace-nowrap text-amber-600 dark:text-amber-300">
                      مدير المنصة (Super Admin)
                    </th>
                    <th className="px-4 py-4 whitespace-nowrap text-blue-600 dark:text-sky-400">
                      قائد الفريق (Team Leader)
                    </th>
                    <th className="px-4 py-4 whitespace-nowrap text-emerald-600 dark:text-emerald-400">
                      عضو الفريق (User)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20 dark:divide-white/[0.06]">
                  {PERMISSION_MATRIX.map((row) => (
                    <tr key={row.feature} className="hover:bg-muted/20 dark:hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 font-bold text-foreground">{row.feature}</td>
                      <td className="px-4 py-3.5 font-extrabold text-foreground whitespace-nowrap">
                        {row.superAdmin}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-muted-foreground whitespace-nowrap">
                        {row.leader}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-muted-foreground whitespace-nowrap">
                        {row.user}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Deployment, Docker & Unified Price Summary Banner */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-[#0b1120] via-[#13203d] to-[#1d4ed8] text-white p-8 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold text-sky-300">
                  <Container className="h-4 w-4" />
                  <span>تسليم وتشغيل فوري عبر Docker + تخصيص الشعار</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-black">
                  امتلك النسخة الكاملة لشركتك بسعر موحّد: 2,000 ج.م (أو <span dir="ltr">$37 USD</span>)
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  تعمل المنصة بالكامل على سيرفر شركتك الخاص بأمر واحد عبر <span dir="ltr">Docker Compose</span> لعزل بياناتك 100%، مع جلسة إعداد مبدئية لتغيير شعار شركتك وتجهيز أقسامك.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 hover:bg-sky-50 px-6 py-3 text-xs sm:text-sm font-extrabold shadow-lg transition-all"
                >
                  <span>جرّب النظام عملياً الآن</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 text-white px-6 py-3 text-xs font-bold transition-all"
                >
                  <Bell className="h-4 w-4 text-sky-300" />
                  <span>تحميل تطبيق سطح المكتب</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
