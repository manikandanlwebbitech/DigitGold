/**
 * DigitGold - Notifications Screen
 * Top clean header with All, Unread, Read filter tabs.
 * Back button returns to the previous screen it was opened from.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import type { IconName } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { useNotificationsViewModel } from '../viewmodels/useNotificationsViewModel';
import type { NotificationsScreenProps } from '../../../types/features/notifications';
export type { NotificationsScreenProps } from '../../../types/features/notifications';
import type {
  AppNotification,
  NotificationCategory,
  NotificationFilter,
} from '../models/notification.model';

export const NotificationsScreen: React.FC<NotificationsScreenProps> = (props) => {
  const {
    filter,
    setFilter,
    notifications,
    filteredNotifications,
    unreadCount,
    readCount,
    toggleReadStatus,
    markAllAsRead,
    onBack,
  } = useNotificationsViewModel(props);

  const getCategoryIcon = (category: NotificationCategory): { icon: IconName; color: string; bg: string } => {
    switch (category) {
      case 'rate':
        return { icon: 'sparkle', color: '#B45309', bg: '#FEF3C7' };
      case 'scheme':
        return { icon: 'calendar', color: '#4A0E25', bg: '#F5EBF0' };
      case 'kyc':
        return { icon: 'shield', color: '#059669', bg: '#ECFDF5' };
      case 'transaction':
        return { icon: 'creditCard', color: '#2563EB', bg: '#EFF6FF' };
      case 'offer':
      default:
        return { icon: 'sparkle', color: '#D97706', bg: '#FFFBEB' };
    }
  };

  return (
    <View style={styles.rootContainer}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header: Clean title + Back button + Mark all read */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="back" size={moderateScale(20)} color="#35101F" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Notifications</Text>

          {unreadCount > 0 ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={markAllAsRead}
              style={styles.markAllButton}
              accessibilityRole="button"
              accessibilityLabel="Mark all as read"
            >
              <Text style={styles.markAllText}>Mark all read</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.headerPlaceholder} />
          )}
        </View>

        {/* Top Filter Tabs: All, Unread, Read (Clean, no extra clutter) */}
        <View style={styles.tabBarWrapper}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('all')}
            style={[styles.tabButton, filter === 'all' && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, filter === 'all' && styles.tabTextActive]}>
              {`All (${notifications.length})`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('unread')}
            style={[styles.tabButton, filter === 'unread' && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, filter === 'unread' && styles.tabTextActive]}>
              {`Unread (${unreadCount})`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('read')}
            style={[styles.tabButton, filter === 'read' && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, filter === 'read' && styles.tabTextActive]}>
              {`Read (${readCount})`}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Notifications List */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
        >
          {filteredNotifications.length === 0 ? (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <Icon name="bell" size={moderateScale(32)} color="#94A3B8" />
              </View>
              <Text style={styles.emptyTitle}>No Notifications</Text>
              <Text style={styles.emptySubtitle}>
                {filter === 'unread'
                  ? 'You have caught up with all your unread alerts.'
                  : 'You do not have any notifications in this section.'}
              </Text>
            </View>
          ) : (
            filteredNotifications.map((item) => {
              const meta = getCategoryIcon(item.category);
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.85}
                  onPress={() => toggleReadStatus(item.id)}
                  style={[styles.cardItem, !item.read && styles.cardItemUnread]}
                >
                  <View style={[styles.categoryIconCircle, { backgroundColor: meta.bg }]}>
                    <Icon name={meta.icon} size={moderateScale(18)} color={meta.color} />
                  </View>

                  <View style={styles.cardContent}>
                    <View style={styles.cardHeaderRow}>
                      <Text
                        style={[styles.notificationTitle, !item.read && styles.notificationTitleUnread]}
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>
                      {!item.read && <View style={styles.unreadDot} />}
                    </View>

                    <Text style={styles.notificationMessage} numberOfLines={3}>
                      {item.message}
                    </Text>

                    <Text style={styles.notificationTime}>{item.timestamp}</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#FDFBF7',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(12),
  },
  backButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#F1E9DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: '#35101F',
  },
  markAllButton: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(6),
    borderRadius: moderateScale(12),
    backgroundColor: '#F7EFE2',
  },
  markAllText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#713F12',
  },
  headerPlaceholder: {
    width: moderateScale(38),
  },
  tabBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#F3EDE2',
    borderRadius: moderateScale(14),
    padding: moderateScale(4),
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(12),
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(8),
    borderRadius: moderateScale(11),
  },
  tabButtonActive: {
    backgroundColor: '#4A0E25',
  },
  tabText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(100),
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    marginBottom: moderateScale(10),
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardItemUnread: {
    backgroundColor: '#FFFDF9',
    borderColor: '#FDE68A',
  },
  categoryIconCircle: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateScale(12),
    marginTop: moderateScale(2),
  },
  cardContent: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(4),
  },
  notificationTitle: {
    flex: 1,
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#334155',
  },
  notificationTitleUnread: {
    color: '#0F172A',
    fontWeight: '800',
  },
  unreadDot: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: '#D97706',
    marginLeft: moderateScale(6),
  },
  notificationMessage: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    lineHeight: 17,
    marginBottom: moderateScale(6),
  },
  notificationTime: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '600',
    color: '#94A3B8',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(60),
    paddingHorizontal: moderateScale(20),
  },
  emptyIconCircle: {
    width: moderateScale(70),
    height: moderateScale(70),
    borderRadius: moderateScale(35),
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(16),
  },
  emptyTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#334155',
    marginBottom: moderateScale(6),
  },
  emptySubtitle: {
    fontSize: responsiveFontSize(12.5),
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 18,
  },
});
