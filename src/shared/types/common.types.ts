export type TabKey = 'home' | 'buy' | 'plans' | 'orders' | 'family' | 'profile' | 'schemes' | 'history';

export interface BaseComponentProps {
  testID?: string;
}

export type DeviceType = 'phone' | 'tablet';

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}
