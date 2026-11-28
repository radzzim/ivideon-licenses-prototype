export type LicenseStatus = 'active' | 'unused';

export type ExpiryFilterKey = 'upTo7' | 'upTo30' | 'over30' | 'noDate';

export interface LicenseItem {
  id: string;
  code: string;
  tariffName: string;
  tariffPeriod: string;
  status: LicenseStatus;
  camera: string | null;
  activatedAt: string | null;
  expiresAt: string | null;
  expiresRemainingLabel: string | null;
  expiresRemainingDays: number | null;
  isExpiringSoon: boolean;
}

export interface CameraInfo {
  name: string;
  group: string;
  server: string;
  cameraId: string;
  ip: string;
  mac: string;
  online: boolean;
}

/**
 * 5 исходных строк таблицы — данные и даты 1-в-1 из фрейма `default` (1:76) и `design/default.png`.
 */
export const INITIAL_LICENSES: LicenseItem[] = [
  {
    id: 'lic-1',
    code: 'FWMN-REQR-STUV',
    tariffName: 'Cloud 30 Лайт ПВЗ',
    tariffPeriod: '1 месяц',
    status: 'active',
    camera: 'Channel 4',
    activatedAt: '01.03.2026',
    expiresAt: '01.04.2026',
    expiresRemainingLabel: 'осталось 13 дней',
    expiresRemainingDays: 13,
    isExpiringSoon: false,
  },
  {
    id: 'lic-2',
    code: 'LKJH-GFDS-APOI',
    tariffName: 'Cloud 30 Лайт ПВЗ',
    tariffPeriod: '1 месяц',
    status: 'active',
    camera: 'Channel 4',
    activatedAt: null,
    expiresAt: null,
    expiresRemainingLabel: null,
    expiresRemainingDays: null,
    isExpiringSoon: false,
  },
  {
    id: 'lic-3',
    code: 'QWEI-ORTY-PASD',
    tariffName: 'Детекция Дыма / Огня',
    tariffPeriod: '3 месяца',
    status: 'unused',
    camera: null,
    activatedAt: '22.01.2026',
    expiresAt: '22.04.2026',
    expiresRemainingLabel: 'осталось 4 дня',
    expiresRemainingDays: 4,
    isExpiringSoon: true,
  },
  {
    id: 'lic-4',
    code: 'X1Z3-A4C6–D7E9',
    tariffName: 'Online',
    tariffPeriod: '1 год',
    status: 'active',
    camera: 'test-remind',
    activatedAt: '15.12.2025',
    expiresAt: '15.12.2026',
    expiresRemainingLabel: null,
    expiresRemainingDays: 258,
    isExpiringSoon: false,
  },
  {
    id: 'lic-5',
    code: 'M1O3-P4Q6-S7U9',
    tariffName: 'Облачный 3',
    tariffPeriod: '3 месяца',
    status: 'unused',
    camera: null,
    activatedAt: '13.10.2025',
    expiresAt: '19.10.2026',
    expiresRemainingLabel: null,
    expiresRemainingDays: 201,
    isExpiringSoon: false,
  },
];

export const AVAILABLE_CAMERAS: CameraInfo[] = [
  {
    name: 'Channel 4',
    group: 'Россия › Москва › Зона выдачи',
    server: 'Server MSK-01',
    cameraId: '100-knufuNzLfD4zgHs1rDCYr1:0',
    ip: '192.168.1.42',
    mac: '00:50:B6:5B:CA:6A',
    online: true,
  },
  {
    name: 'test-remind',
    group: 'Россия › Москва › Склад',
    server: 'Server MSK-02',
    cameraId: '100-rmd84KxLpQ9vBn2mWsTy7:1',
    ip: '192.168.1.108',
    mac: '00:50:B6:4A:19:F2',
    online: true,
  },
  {
    name: 'Main office',
    group: 'Россия › Санкт-Петербург › Офис',
    server: 'Server SPB-01',
    cameraId: '100-mof29PqZrX4tLk8nVbCx3:0',
    ip: '10.0.12.15',
    mac: '00:1A:2B:3C:4D:5E',
    online: true,
  },
  {
    name: 'Cute 4',
    group: 'Россия › Москва › Входная группа',
    server: 'Server MSK-01',
    cameraId: '100-ct471HjMnV6wDf3pQzKl9:2',
    ip: '192.168.1.64',
    mac: '00:50:B6:8C:22:11',
    online: true,
  },
];

export function getCameraByName(name: string): CameraInfo {
  const found = AVAILABLE_CAMERAS.find((c) => c.name === name);
  if (found) return found;
  return {
    name,
    group: 'Россия › Москва › Основная группа',
    server: 'Server MSK-01',
    cameraId: '100-defaultCamId0000000000:0',
    ip: '192.168.1.10',
    mac: '00:50:B6:00:00:01',
    online: true,
  };
}

export const EXPIRY_FILTER_OPTIONS: { key: ExpiryFilterKey; label: string }[] = [
  { key: 'upTo7', label: 'Менее 7 дней' },
  { key: 'upTo30', label: 'До 30 дней' },
  { key: 'over30', label: 'Более 30 дней' },
  { key: 'noDate', label: 'Без срока' },
];

export function formatLicenseCount(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count}\u00A0лицензия`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count}\u00A0лицензии`;
  }
  return `${count}\u00A0лицензий`;
}
