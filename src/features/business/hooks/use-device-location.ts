import * as Location from 'expo-location';
import { useState } from 'react';

import type { Point } from '../api/business-api';

export type LocationIssue = 'denied' | 'unavailable';

// Una sola lectura al pedirla: confirma el punto del negocio, sin seguimiento continuo.
export function useDeviceLocation(initialPoint: Point | null = null) {
  const [point, setPoint] = useState(initialPoint);
  const [locating, setLocating] = useState(false);
  const [issue, setIssue] = useState<LocationIssue | null>(null);

  const locate = async () => {
    setLocating(true);
    setIssue(null);
    try {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) {
        setIssue('denied');
        return;
      }
      const { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setPoint({ latitude: coords.latitude, longitude: coords.longitude });
    } catch {
      setIssue('unavailable');
    } finally {
      setLocating(false);
    }
  };

  return { point, locating, issue, locate };
}
