import { useState, useEffect } from 'react';
import { networkService, NetworkState } from '../../core/services/network.service';

export function useNetworkStatus(): NetworkState {
  const [networkState, setNetworkState] = useState<NetworkState>({
    isConnected: true,
    isInternetReachable: true,
  });

  useEffect(() => {
    const unsubscribe = networkService.addListener((state) => {
      setNetworkState(state);
    });
    return unsubscribe;
  }, []);

  return networkState;
}

export default useNetworkStatus;
