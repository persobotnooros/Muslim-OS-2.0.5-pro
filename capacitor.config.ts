import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.elaybanizar.muslimos',
  appName: 'MUSLIM OS',
  webDir: 'dist',
  backgroundColor: '#022c22',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#022c22',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'native',
      style: 'DARK',
      hidden: false,
    },
  },
};

export default config;
