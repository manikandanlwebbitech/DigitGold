/**
 * DigitGold - Notifications ViewModel
 * Handles notification filtering ('all' | 'unread' | 'read'), mark-as-read, and clearing.
 */

import { useState, useMemo, useCallback } from 'react';
import {
  AppNotification,
  NotificationFilter,
  INITIAL_NOTIFICATIONS,
} from '../models/notification.model';

export interface UseNotificationsViewModelProps {
  onBack?: () => void;
  onNavigateToScreen?: (screen: string) => void;
}

export function useNotificationsViewModel({
  onBack,
  onNavigateToScreen,
}: UseNotificationsViewModelProps = {}) {
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  const filteredNotifications = useMemo(() => {
    switch (filter) {
      case 'unread':
        return notifications.filter((n) => !n.read);
      case 'read':
        return notifications.filter((n) => n.read);
      case 'all':
      default:
        return notifications;
    }
  }, [filter, notifications]);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const readCount = useMemo(() => {
    return notifications.filter((n) => n.read).length;
  }, [notifications]);

  const toggleReadStatus = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: !item.read } : item))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    filter,
    setFilter,
    notifications,
    filteredNotifications,
    unreadCount,
    readCount,
    toggleReadStatus,
    markAllAsRead,
    clearAllNotifications,
    onBack,
    onNavigateToScreen,
  };
}
