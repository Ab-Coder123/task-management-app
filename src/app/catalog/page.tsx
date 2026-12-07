import React from 'react';
import type { Metadata } from 'next';
import CatalogPageContent from '@/components/landing/CatalogPageContent';

export const metadata: Metadata = {
  title: 'كتالوج النظام ودليل الصلاحيات',
  description:
    'دليل التشغيل الكامل ومصفوفة صلاحيات مدير المنصة العام (Super Admin) وقائد الفريق (Team Leader) وعضو الفريق (User).',
};

export default function CatalogPage() {
  return <CatalogPageContent />;
}
