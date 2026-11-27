export interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean;
}

export const networkService = {
  async isConnected(): Promise<boolean> {
    try {
      // In mobile environments without NetInfo package installed, assume online with fallback
      return true;
    } catch {
      return true;
    }
  },

  addListener(callback: (state: NetworkState) => void): () => void {
    // Listener placeholder for NetInfo subscription
    callback({ isConnected: true, isInternetReachable: true });
    return () => {};
  },
};

export default networkService;
