import { useCallback, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { InactiveBanner } from './components/InactiveBanner';
import { ActiveFilters, ControlPanel, FilterKey } from './components/ControlPanel';
import { LicensesTable, TablePopoverState } from './components/LicensesTable';
import { Toast, ToastMessage } from './components/Toast';
import {
  ExpiryFilterKey,
  INITIAL_LICENSES,
  LicenseItem,
} from './data/licenses';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for restricted iframes (e.g. Framer Embed)
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function matchesExpiryFilter(item: LicenseItem, filter: ExpiryFilterKey): boolean {
  switch (filter) {
    case 'upTo7':
      return item.expiresRemainingDays !== null && item.expiresRemainingDays <= 7;
    case 'upTo30':
      return item.expiresRemainingDays !== null && item.expiresRemainingDays <= 30;
    case 'over30':
      return item.expiresRemainingDays !== null && item.expiresRemainingDays > 30;
    case 'noDate':
      return item.expiresAt === null;
  }
}

export default function App() {
  const [licenses, setLicenses] = useState<LicenseItem[]>(INITIAL_LICENSES);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<ActiveFilters>({
    camera: null,
    tariff: null,
    status: null,
    expiry: null,
  });
  const [openFilterMenu, setOpenFilterMenu] = useState<FilterKey | null>(null);
  const [tablePopover, setTablePopover] = useState<TablePopoverState>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (text: string, actionLabel?: string, onAction?: () => void) => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      const next: ToastMessage = {
        id: Date.now(),
        text,
        actionLabel,
        onAction,
      };
      setToast(next);
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, actionLabel ? 5000 : 2800);
    },
    []
  );

  // Coordinate popovers so opening one always closes any other
  const handleFilterMenuChange = useCallback((menu: FilterKey | null) => {
    setOpenFilterMenu(menu);
    if (menu !== null) {
      setTablePopover(null);
    }
  }, []);

  const handleTablePopoverChange = useCallback((popover: TablePopoverState) => {
    setTablePopover(popover);
    if (popover !== null) {
      setOpenFilterMenu(null);
    }
  }, []);

  // Dynamic license count per camera (Block B rule: show count only when > 1)
  const cameraLicenseCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const lic of licenses) {
      if (lic.camera) {
        counts[lic.camera] = (counts[lic.camera] ?? 0) + 1;
      }
    }
    return counts;
  }, [licenses]);

  const unusedCount = useMemo(
    () => licenses.filter((l) => l.status === 'unused').length,
    [licenses]
  );

  // Filter popover options & live counts
  const cameraOptions = useMemo(() => {
    const map = new Map<string, number>();
    let unassigned = 0;
    for (const lic of licenses) {
      if (lic.camera) {
        map.set(lic.camera, (map.get(lic.camera) ?? 0) + 1);
      } else {
        unassigned += 1;
      }
    }
    const result = Array.from(map.entries()).map(([name, count]) => ({
      value: name,
      label: name,
      count,
    }));
    if (unassigned > 0) {
      result.push({ value: '__none__', label: 'Без камеры', count: unassigned });
    }
    return result;
  }, [licenses]);

  const tariffOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const lic of licenses) {
      map.set(lic.tariffName, (map.get(lic.tariffName) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({
      value: name,
      label: name,
      count,
    }));
  }, [licenses]);

  const statusCounts = useMemo(
    () => ({
      active: licenses.filter((l) => l.status === 'active').length,
      unused: unusedCount,
    }),
    [licenses, unusedCount]
  );

  const expiryCounts = useMemo<Record<ExpiryFilterKey, number>>(
    () => ({
      upTo7: licenses.filter((l) => matchesExpiryFilter(l, 'upTo7')).length,
      upTo30: licenses.filter((l) => matchesExpiryFilter(l, 'upTo30')).length,
      over30: licenses.filter((l) => matchesExpiryFilter(l, 'over30')).length,
      noDate: licenses.filter((l) => matchesExpiryFilter(l, 'noDate')).length,
    }),
    [licenses]
  );

  const filteredLicenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return licenses.filter((item) => {
      if (filters.camera) {
        if (filters.camera === '__none__') {
          if (item.camera !== null) return false;
        } else if (item.camera !== filters.camera) {
          return false;
        }
      }
      if (filters.tariff && item.tariffName !== filters.tariff) {
        return false;
      }
      if (filters.status && item.status !== filters.status) {
        return false;
      }
      if (filters.expiry && !matchesExpiryFilter(item, filters.expiry)) {
        return false;
      }
      if (q) {
        const statusText = item.status === 'active' ? 'используется' : 'не используется';
        const haystack = [
          item.code,
          item.tariffName,
          item.tariffPeriod,
          statusText,
          item.camera ?? '',
          item.activatedAt ?? '',
          item.expiresAt ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [licenses, filters, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    filters.camera !== null ||
    filters.tariff !== null ||
    filters.status !== null ||
    filters.expiry !== null;

  const handleFilterChange = <K extends keyof ActiveFilters>(
    key: K,
    value: ActiveFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilters({ camera: null, tariff: null, status: null, expiry: null });
  };

  const handleShowUnusedFromBanner = () => {
    setTablePopover(null);
    setOpenFilterMenu(null);
    setFilters((prev) => ({ ...prev, status: 'unused' }));
    showToast('Показаны неиспользуемые лицензионные коды');
  };

  const handleCopyText = useCallback(
    async (value: string, toastMessage: string) => {
      await copyTextSafe(value);
      showToast(toastMessage);
    },
    [showToast]
  );

  const handleCopyCode = useCallback(
    (code: string) => {
      void handleCopyText(code, `Код ${code} скопирован в буфер обмена`);
    },
    [handleCopyText]
  );

  const handleAssignCamera = (licenseId: string, cameraName: string) => {
    const prevSnapshot = licenses;
    const target = licenses.find((l) => l.id === licenseId);
    if (!target) return;

    setLicenses((prev) =>
      prev.map((item) =>
        item.id === licenseId
          ? {
              ...item,
              status: 'active',
              camera: cameraName,
            }
          : item
      )
    );

    showToast(
      `Код ${target.code} привязан к камере «${cameraName}»`,
      'Отменить',
      () => {
        setLicenses(prevSnapshot);
        setBannerDismissed(false);
      }
    );
  };

  const handleRefresh = () => {
    if (isRefreshing) return;
    setTablePopover(null);
    setOpenFilterMenu(null);
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      showToast('Список лицензий обновлён');
    }, 650);
  };

  const showBanner = unusedCount > 0 && !bannerDismissed;

  return (
    <div
      onClickCapture={() => {
        if (showHotspots) setShowHotspots(false);
      }}
      className="min-h-screen w-full bg-[var(--color-bg-page)] flex flex-col"
    >
      <Header
        onAccountClick={() => showToast('Аккаунт: account@mail.com')}
        onHelpClick={() =>
          showToast('Интерактивный прототип экрана «Мои услуги → Лицензии»')
        }
      />

      <main
        className={`w-full flex-1 px-[16px] pb-[16px] flex flex-col gap-[20px] ${
          showBanner ? 'pt-[16px]' : 'pt-[20px]'
        }`}
      >
        {showBanner && (
          <InactiveBanner
            showHotspots={showHotspots}
            onShowUnused={handleShowUnusedFromBanner}
            onDismiss={() => setBannerDismissed(true)}
          />
        )}

        <section className="w-full flex flex-col gap-[16px]">
          <ControlPanel
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFilterChange={handleFilterChange}
            openMenu={openFilterMenu}
            onOpenMenuChange={handleFilterMenuChange}
            cameraOptions={cameraOptions}
            tariffOptions={tariffOptions}
            statusCounts={statusCounts}
            expiryCounts={expiryCounts}
            isRefreshing={isRefreshing}
            onRefresh={handleRefresh}
          />

          <LicensesTable
            licenses={filteredLicenses}
            cameraLicenseCounts={cameraLicenseCounts}
            hasActiveFilters={hasActiveFilters}
            showHotspots={showHotspots}
            activePopover={tablePopover}
            onActivePopoverChange={handleTablePopoverChange}
            onResetFilters={handleResetFilters}
            onCopyCode={handleCopyCode}
            onCopyText={handleCopyText}
            onAssignCamera={handleAssignCamera}
            onFilterByCamera={(cameraName) =>
              setFilters((prev) => ({ ...prev, camera: cameraName }))
            }
          />
        </section>
      </main>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
