import * as Location from 'expo-location';
import { useState } from 'react';

import type { Point } from '../api/business-api';

export type LocationIssue = 'denied' | 'unavailable';

// Una sola lectura al pedirla, para proponer el punto del negocio; sin seguimiento continuo.
export function useDeviceLocation() {
  const [locating, setLocating] = useState(false);
  const [issue, setIssue] = useState<LocationIssue | null>(null);

  const locate = async (): Promise<Point | null> => {
    setLocating(true);
    setIssue(null);
    try {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) {
        setIssue('denied');
        return null;
      }
      const { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      return { latitude: coords.latitude, longitude: coords.longitude };
    } catch {
      setIssue('unavailable');
      return null;
    } finally {
      setLocating(false);
    }
  };

  return { locating, issue, locate };
}
