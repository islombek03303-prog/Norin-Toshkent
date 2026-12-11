import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'uz.ilova.meningilovam',
  appName: 'Norin Toshkent ',
  webDir: 'www',
  // Oflayn HTML rejimi: www/index.html fayli to'g'ridan-to'g'ri APK ichidan ochiladi
  android: {
    backgroundColor: '#0F172A',
    allowMixedContent: true,
  },
};

export default config;
