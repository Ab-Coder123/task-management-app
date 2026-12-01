'use client';

import React from 'react';
import { Team, User } from '@/lib/types';
import UserStatusBadge from './UserStatusBadge';
import { formatDate } from '@/lib/utils';
import { Check, X, Trash2, ArrowLeftRight } from 'lucide-react';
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
    <div className="w-full overflow-x-auto rounded-2xl bg-card dark:bg-[#0f172a] dark:border-transparent shadow-300 dark:shadow-2xl">
      <table className="w-full min-w-[820px] text-right border-collapse">
        <thead>
          <tr className="bg-muted/30 text-xs font-bold text-muted-foreground/80 uppercase tracking-wider">
            <th className="px-6 py-4">المستخدم</th>
            <th className="px-6 py-4">القسم / الوظيفة</th>
            <th className="px-6 py-4">تاريخ التسجيل</th>
            <th className="px-6 py-4">الصلاحية</th>
            <th className="px-6 py-4">الحالة</th>
            <th className="px-6 py-4">الإجراءات</th>
          </tr>
        </thead>
        <motion.tbody
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="divide-y divide-border/20 text-sm text-foreground"
        >
          {users.map((user) => {
            const ac = avatarColor(user.username || 'غ م');
            const canonicalRole = normalizeRole(user.role);
            const displayTeam = user.team || (canonicalRole === 'super_admin' ? 'الإدارة العامة' : 'غير محدد');
            const displayJob = user.jobTitle || getRoleLabel(user.role);

            return (
              <motion.tr
                key={user._id}
                variants={rowVariants}
                className="hover:bg-muted/20 transition-colors duration-200"
              >

                {/* User Identity */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold uppercase"
                      style={{ background: ac.bg, border: `1.5px solid ${ac.border}`, color: ac.text }}
                    >
                      {user.username.substring(0, 2)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{user.username}</p>
                      <p className="text-xs text-muted-foreground font-semibold mt-0.5">{user.email}</p>
                    </div>
                  </div>
                </td>

                {/* Team & Job Title */}
                <td className="px-6 py-4">
                  <div>
                    {canChangeRoles && onAssignTeam && teams.length > 0 && !isSuperAdmin(user.role) ? (
                      <select
                        value={user.teamId || ''}
                        onChange={(e) => onAssignTeam(user._id, e.target.value)}
                        aria-label={`تعيين فريق للمستخدم ${user.username}`}
                        className="px-2.5 py-1 rounded-lg bg-muted/40 dark:bg-[#101828] border border-border/60 dark:border-transparent text-xs font-bold text-foreground cursor-pointer max-w-[190px]"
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
                    ) : (
                      <p className="text-xs font-bold text-foreground">{displayTeam}</p>
                    )}
                    <p className="text-[11px] text-primary font-semibold mt-1">{displayJob}</p>
                  </div>
                </td>

                {/* Registration Date */}
                <td className="px-6 py-4 text-muted-foreground font-semibold">
                  {formatArabicDate(user.createdAt)}
                </td>

                {/* Role */}
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border shadow-100 ${
                    canonicalRole === 'super_admin'
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                      : canonicalRole === 'team_leader'
                      ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
                      : 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20'
                  }`}>
                    {getRoleLabel(user.role)}
                  </span>
                </td>

                {/* Status Badge */}
                <td className="px-6 py-4">
                  <UserStatusBadge status={user.status} />
                </td>

                {/* Action Operations */}
                <td className="px-6 py-4 text-left">
                  <div className="flex items-center justify-start gap-1.5">
                    {user.status === 'pending' && (
                      <>
                        <button
                          onClick={() => onApprove(user._id)}
                          className="p-2 rounded-xl text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all shadow-100 cursor-pointer"
                          title="موافقة"
                        >
                          <Check className="h-4.5 w-4.5" />
                        </button>
                        <button
                          onClick={() => onReject(user._id)}
                          className="p-2 rounded-xl text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all shadow-100 cursor-pointer"
                          title="رفض"
                        >
                          <X className="h-4.5 w-4.5" />
                        </button>
                      </>
                    )}
                    {canChangeRoles && onToggleRole && !isSuperAdmin(user.role) && (
                      <button
                        type="button"
                        onClick={() => onToggleRole(user)}
                        className="p-2 rounded-xl text-blue-600 dark:text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-all shadow-100 cursor-pointer"
                        title={isTeamLeader(user.role) ? 'تحويل لعضو فريق' : 'ترقية لقائد فريق'}
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {!isSuperAdmin(user.role) && (
                      <button
                        onClick={() => onDelete(user._id)}
                        className="p-2 rounded-xl text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all shadow-100 cursor-pointer"
                        title="حذف المستخدم"
                      >
                        <Trash2 className="h-3 w-3" />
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
