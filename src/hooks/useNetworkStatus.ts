import { useState, useEffect } from 'react';
import * as Network from 'expo-network';
import { useAppContext } from '../context/AppContext';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    let isMounted = true;
    
    async function checkNetwork() {
      const networkState = await Network.getNetworkStateAsync();
      const online = networkState.isConnected && networkState.isInternetReachable;
      
      if (isMounted) {
        setIsOnline(!!online);
        dispatch({
          type: 'SET_CONNECTIVITY',
          payload: {
            isOnline: !!online,
            isAIReady: !!online && state.settings.ai_enabled && !state.settings.offline_only_mode
          }
        });
      }
    }

    checkNetwork();
    
    const interval = setInterval(checkNetwork, 5000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [state.settings.ai_enabled, state.settings.offline_only_mode, dispatch]);

  return state.connectivity;
}
