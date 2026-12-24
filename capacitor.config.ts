import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.qgames40.app',
  appName: 'Q Games 40',
  webDir: 'www',
  server: {
    // Keep the previous WebView origin so existing localStorage remains accessible.
    hostname: 'dhomekhalid1-blip.github.io',
    androidScheme: 'https'
  }
};

export default config;
