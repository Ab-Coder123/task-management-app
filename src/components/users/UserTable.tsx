'use client';

import React from 'react';
import { Team, User } from '@/lib/types';
import UserStatusBadge from './UserStatusBadge';
import { formatDate } from '@/lib/utils';
import { Check, X, Trash2, ArrowLeftRight, ChevronDown, Crown, ShieldCheck, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { getRoleLabel, isSuperAdmin, isTeamLeader, normalizeRole } from '@/lib/auth/permissions';

interface UserTableProps {
  users: User[];
  teams?: Team[];
  canChangeRoles?: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleRole?: (user: User) => void;
  onAssignTeam?: (userId: string, teamId: string) => void;
}

const AVATAR_COLORS = [
  { bg: 'rgba(99, 102, 241, 0.1)', border: 'rgba(99, 102, 241, 0.25)', text: '#4f46e5' }, // indigo
  { bg: 'rgba(236, 72, 153, 0.08)', border: 'rgba(236, 72, 153, 0.2)', text: '#db2777' }, // pink
  { bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.2)', text: '#d97706' }, // amber
  { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.2)', text: '#059669' }, // emerald
  { bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.2)', text: '#dc2626' }, // red
  { bg: 'rgba(59, 130, 246, 0.08)', border: 'rgba(59, 130, 246, 0.2)', text: '#2563eb' }, // blue
];

function avatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 }
  }
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 110, damping: 14 }
  }
};

export default function UserTable({ users, teams = [], canChangeRoles = false, onApprove, onReject, onDelete, onToggleRole, onAssignTeam }: UserTableProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-16 rounded-2xl bg-card shadow-200">
        <p className="text-sm text-muted-foreground font-semibold">لا يوجد مستخدمون مسجلون بعد.</p>
      </div>
    );
  }

  // Format standard date in Arabic
  const formatArabicDate = (dateStr?: string) => {
    if (!dateStr || dateStr === 'null' || dateStr === 'undefined' || dateStr.trim() === '') return 'تاريخ غير محدد';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return 'تاريخ غير محدد';
      return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return 'تاريخ غير محدد';
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl bg-card dark:bg-[#0f172a] border border-border/50 dark:border-transparent shadow-300 dark:shadow-2xl">
      <table className="w-full min-w-[960px] text-right border-collapse">
        <thead>
          <tr className="bg-muted/40 dark:bg-[#131d31]/80 text-[11px] font-bold text-muted-foreground tracking-wide">
            <th className="px-5 py-3.5 whitespace-nowrap">المستخدم</th>
            <th className="px-4 py-3.5 whitespace-nowrap">القسم / الوظيفة</th>
            <th className="px-4 py-3.5 whitespace-nowrap">تاريخ التسجيل</th>
            <th className="px-4 py-3.5 whitespace-nowrap">الصلاحية</th>
            <th className="px-4 py-3.5 whitespace-nowrap">الحالة</th>
            <th className="px-5 py-3.5 whitespace-nowrap text-left">الإجراءات</th>
          </tr>
        </thead>
        <motion.tbody
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="divide-y divide-border/20 dark:divide-white/[0.06] text-sm text-foreground"
        >
          {users.map((user) => {
            const ac = avatarColor(user.username || 'غ م');
            const canonicalRole = normalizeRole(user.role);
            const displayTeam = user.team || (canonicalRole === 'super_admin' ? 'الإدارة العامة' : 'غير محدد');
            const displayJob = user.jobTitle || getRoleLabel(user.role);
            const isUnassigned = !user.teamId && displayTeam === 'غير محدد';

            return (
              <motion.tr
                key={user._id}
                variants={rowVariants}
                className="hover:bg-muted/25 dark:hover:bg-white/[0.025] transition-colors duration-200"
              >

                {/* User Identity */}
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <div
                      className="h-9 w-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold uppercase"
                      style={{ background: ac.bg, border: `1.5px solid ${ac.border}`, color: ac.text }}
                    >
                      {user.username.substring(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-foreground truncate max-w-[200px]">{user.username}</p>
                      <p className="text-xs text-muted-foreground font-medium mt-0.5 truncate max-w-[220px]" dir="ltr">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Team & Job Title */}
                <td className="px-4 py-3.5">
                  <div className="flex flex-col items-start">
                    {canChangeRoles && onAssignTeam && teams.length > 0 && !isSuperAdmin(user.role) ? (
                      <div className="relative inline-flex items-center w-full min-w-[185px] max-w-[215px]">
                        <select
                          value={user.teamId || ''}
                          onChange={(e) => onAssignTeam(user._id, e.target.value)}
                          aria-label={`تعيين فريق للمستخدم ${user.username}`}
                          className={`w-full appearance-none pr-3 pl-8 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                            isUnassigned
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25 dark:border-amber-500/20 hover:bg-amber-500/15'
                              : 'bg-muted/40 dark:bg-[#162033] text-foreground border-border/60 dark:border-white/[0.06] hover:dark:bg-[#1c2840]'
                          }`}
                        >
                          <option value="" disabled>
                            {displayTeam === 'غير محدد' ? 'غير محدد — اختر فريقاً' : displayTeam}
                          </option>
                          {teams.map((t) => (
                            <option key={t._id} value={t._id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                    ) : (
                      <p className="text-xs font-bold text-foreground whitespace-nowrap">{displayTeam}</p>
                    )}
                    <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-1.5 whitespace-nowrap">
                      {displayJob}
                    </p>
                  </div>
                </td>

                {/* Registration Date */}
                <td className="px-4 py-3.5 text-xs text-muted-foreground font-semibold whitespace-nowrap">
                  {formatArabicDate(user.createdAt)}
                </td>

                {/* Role */}
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <span
                    title={getRoleLabel(user.role)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-bold px-3 py-1 rounded-xl border shadow-100 ${
                      canonicalRole === 'super_admin'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                        : canonicalRole === 'team_leader'
                        ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
                        : 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20'
                    }`}
                  >
                    {canonicalRole === 'super_admin' ? (
                      <>
                        <Crown className="h-3.5 w-3.5 shrink-0" />
                        <span>مدير المنصة</span>
                      </>
                    ) : canonicalRole === 'team_leader' ? (
                      <>
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>قائد فريق</span>
                      </>
                    ) : (
                      <>
                        <UserIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>عضو فريق</span>
                      </>
                    )}
                  </span>
                </td>

                {/* Status Badge */}
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <UserStatusBadge status={user.status} />
                </td>

                {/* Action Operations */}
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2">
                    {user.status === 'pending' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onApprove(user._id)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all shadow-100 cursor-pointer"
                          title="موافقة"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onReject(user._id)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all shadow-100 cursor-pointer"
                          title="رفض"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    {canChangeRoles && onToggleRole && !isSuperAdmin(user.role) && (
                      <button
                        type="button"
                        onClick={() => onToggleRole(user)}
                        className="w-8 h-8 flex items-center justify-center rounded-xl text-blue-600 dark:text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-all shadow-100 cursor-pointer"
                        title={isTeamLeader(user.role) ? 'تحويل لعضو فريق' : 'ترقية لقائد فريق'}
                      >
                        <ArrowLeftRight className="h-4 w-4" />
                      </button>
                    )}
                    {!isSuperAdmin(user.role) && (
                      <button
                        type="button"
                        onClick={() => onDelete(user._id)}
                        className="w-8 h-8 flex items-center justify-center rounded-xl text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all shadow-100 cursor-pointer"
                        title="حذف المستخدم"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>

              </motion.tr>
            );
          })}
        </motion.tbody>
      </table>
    </div>
  );
}
