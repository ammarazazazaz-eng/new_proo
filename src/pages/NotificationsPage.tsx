import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bell, BellOff, Check, CheckCheck, Trash2 } from 'lucide-react';
import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { db } from '../lib/firebase';
import { AnimatedEmptyState, MotionButton, MotionCard } from '../components/MotionPrimitives';
import { PageRoute } from '../types/studymate';

interface NotificationsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const { notifications, privateSettings, updatePrivateSettings } = useAuth();
  const { showToast } = useToast();
  const { t } = useTranslation();

  const dndEnabled = Boolean(privateSettings?.dndEnabled);

  const visibleNotifications = dndEnabled
    ? notifications.filter(
        (n) =>
          privateSettings?.allowImportantRemindersInDnd &&
          (n.type === 'session_reminder' || n.type === 'group_session')
      )
    : notifications;

  const unreadList = visibleNotifications.filter((n) => !n.read);
  const readList = visibleNotifications.filter((n) => n.read);

  const handleMarkAllRead = async () => {
    if (unreadList.length === 0) return;
    await Promise.all(unreadList.map((n) => updateDoc(doc(db, 'notifications', n.id), { read: true })));
    showToast(t('common.saved'), 'success');
  };

  const handleClearRead = async () => {
    if (readList.length === 0) return;
    await Promise.all(readList.map((n) => deleteDoc(doc(db, 'notifications', n.id))));
    showToast(t('common.saved'), 'info');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{t('notifications.title')}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('notifications.subtitle')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {unreadList.length > 0 && (
            <MotionButton
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#171B2E] hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <CheckCheck className="w-4 h-4 text-[#2ECC91]" />
              <span>{t('notifications.markAllRead')}</span>
            </MotionButton>
          )}
          {readList.length > 0 && (
            <MotionButton
              onClick={handleClearRead}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#171B2E] hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Trash2 className="w-4 h-4 text-[#FF647C]" />
              <span>{t('notifications.clearRead')}</span>
            </MotionButton>
          )}
          <MotionButton
            onClick={() => updatePrivateSettings({ dndEnabled: !dndEnabled })}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border ${
              dndEnabled
                ? 'border-[#FFB547] bg-[#FFB547]/15 text-amber-800 dark:text-[#FFB86B]'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#171B2E]'
            }`}
          >
            {dndEnabled ? <BellOff className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
            <span>{dndEnabled ? t('notifications.disableDnd') : t('notifications.enableDnd')}</span>
          </MotionButton>
        </div>
      </div>

      {dndEnabled && (
        <div className="p-3.5 rounded-xl bg-[#FFB547]/15 border border-[#FFB547]/40 text-xs text-amber-900 dark:text-[#FFB86B]">
          {t('notifications.dndNotice', {
            start: privateSettings?.dndStartHour ?? 22,
            end: privateSettings?.dndEndHour ?? 7,
          })}
        </div>
      )}

      {visibleNotifications.length === 0 ? (
        <AnimatedEmptyState title={t('notifications.empty')} icon={<Bell className="w-6 h-6" />} />
      ) : (
        <div className="space-y-3">
          {visibleNotifications.map((n, idx) => (
            <MotionCard
              key={n.id}
              delay={Math.min(0.2, idx * 0.03)}
              className={`p-4 rounded-2xl border flex items-start justify-between gap-4 ${
                n.read
                  ? 'border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#171B2E]/90 opacity-80'
                  : 'border-[#725CFF]/40 bg-[#725CFF]/8 dark:bg-[#725CFF]/15'
              }`}
            >
              <div
                className="space-y-1 cursor-pointer flex-1"
                onClick={() => {
                  if (!n.read) updateDoc(doc(db, 'notifications', n.id), { read: true });
                  if (n.linkTarget) onNavigate(n.linkTarget as PageRoute);
                }}
              >
                <div className="text-xs font-semibold text-[#725CFF] dark:text-[#9c8cff] capitalize">
                  {n.type.replace('_', ' ')}
                </div>
                <div className="text-sm font-bold">{n.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-300">{n.body}</div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!n.read && (
                  <button
                    onClick={() => updateDoc(doc(db, 'notifications', n.id), { read: true })}
                    className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title={t('notifications.markRead')}
                  >
                    <Check className="w-3.5 h-3.5 text-[#2ECC91]" />
                  </button>
                )}
                <button
                  onClick={() => deleteDoc(doc(db, 'notifications', n.id))}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-[#FF647C]"
                  title={t('notifications.deleteNotif')}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </MotionCard>
          ))}
        </div>
      )}
    </div>
  );
}
