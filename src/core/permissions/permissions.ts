import { Platform, PermissionsAndroid, Permission } from 'react-native';

export type AppPermissionType = 'camera' | 'notifications' | 'location' | 'storage';

export const permissions = {
  async requestNotificationPermission(): Promise<boolean> {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      try {
        const granted = await PermissionsAndroid.request(
          'android.permission.POST_NOTIFICATIONS' as Permission
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (error) {
        console.warn('[Permissions] Failed to request notification permission:', error);
        return false;
      }
    }
    return true;
  },

  async requestCameraPermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (error) {
        console.warn('[Permissions] Failed to request camera permission:', error);
        return false;
      }
    }
    return true;
  },

  async checkPermission(type: AppPermissionType): Promise<boolean> {
    if (Platform.OS === 'android') {
      let permissionKey: Permission | null = null;
      switch (type) {
        case 'camera':
          permissionKey = PermissionsAndroid.PERMISSIONS.CAMERA;
          break;
        case 'notifications':
          if (Platform.Version >= 33) {
            permissionKey = 'android.permission.POST_NOTIFICATIONS' as Permission;
          }
          break;
        case 'location':
          permissionKey = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;
          break;
      }
      if (permissionKey) {
        return await PermissionsAndroid.check(permissionKey);
      }
    }
    return true;
  },
};

export default permissions;
