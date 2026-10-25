import type { ConfigContext, ExpoConfig } from 'expo/config';

// Sobre app.json, con valores locales que no se versionan: la ruta a google-services.json y la
// clave de Google Maps para Android. La app solo recibe si hay clave, nunca la clave en `extra`.
export default ({ config }: ConfigContext): ExpoConfig => {
  const mapsKey = process.env.GOOGLE_MAPS_ANDROID_API_KEY;
  return {
    ...(config as ExpoConfig),
    android: {
      ...config.android,
      ...(process.env.GOOGLE_SERVICES_FILE && {
        googleServicesFile: process.env.GOOGLE_SERVICES_FILE,
      }),
      ...(mapsKey && { config: { ...config.android?.config, googleMaps: { apiKey: mapsKey } } }),
    },
    extra: { ...config.extra, googleMapsConfigured: !!mapsKey },
  };
};
