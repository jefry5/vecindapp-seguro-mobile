import type { ConfigContext, ExpoConfig } from 'expo/config';

// Sobre app.json: la ruta a google-services.json es local y el archivo no se versiona.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  android: {
    ...config.android,
    ...(process.env.GOOGLE_SERVICES_FILE && {
      googleServicesFile: process.env.GOOGLE_SERVICES_FILE,
    }),
  },
});
