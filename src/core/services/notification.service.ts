export interface NotificationPayload {
  id: string;
  title: string;
  body: string;
  data?: Record<string, any>;
}

export const notificationService = {
  async init(): Promise<void> {
    // Configured for FCM / APNS integration
  },

  showLocalNotification(payload: NotificationPayload): void {
    console.log('[NotificationService] Displaying notification:', payload.title);
  },

  async getFCMToken(): Promise<string | null> {
    return null;
  },
};

export default notificationService;
