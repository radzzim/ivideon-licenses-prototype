import React, { useEffect, useRef } from 'react';
import {
  EXPIRY_FILTER_OPTIONS,
  ExpiryFilterKey,
  LicenseStatus,
} from '../data/licenses';
import { CheckSmallIcon, ChipCloseIcon, RefreshArrowsIcon } from './Icons';

export interface ActiveFilters {
  camera: string | null; // camera name or '__none__'
  tariff: string | null;
  status: LicenseStatus | null;
  expiry: ExpiryFilterKey | null;
}

export type FilterKey = keyof ActiveFilters;

interface ControlPanelProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filters: ActiveFilters;
  onFilterChange: <K extends FilterKey>(key: K, value: ActiveFilters[K]) => void;
  openMenu: FilterKey | null;
  onOpenMenuChange: (menu: FilterKey | null) => void;
  cameraOptions: { value: string; label: string; count: number }[];
  tariffOptions: { value: string; label: string; count: number }[];
  statusCounts: { active: number; unused: number };
  expiryCounts: Record<ExpiryFilterKey, number>;
  isRefreshing: boolean;
  onRefresh: () => void;
}

const FILTER_TITLES: Record<FilterKey, string> = {
  camera: 'Камера',
  tariff: 'Тариф',
  status: 'Статус',
  expiry: 'Истекает',
};

export const ControlPanel: React.FC<ControlPanelProps> = ({
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
  openMenu,
  onOpenMenuChange,
  cameraOptions,
  tariffOptions,
  statusCounts,
  expiryCounts,
  isRefreshing,
  onRefresh,
}) => {
  const filtersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
        onOpenMenuChange(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenMenuChange(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu, onOpenMenuChange]);

  const getChipLabel = (key: FilterKey): string => {
    switch (key) {
      case 'camera':
        if (!filters.camera) return 'Камера';
        return filters.camera === '__none__' ? 'Камера: не выбрана' : filters.camera;
      case 'tariff':
        return filters.tariff ? filters.tariff : 'Тариф';
      case 'status':
        if (!filters.status) return 'Статус';
        return filters.status === 'active' ? 'Используется' : 'Не используется';
      case 'expiry': {
        if (!filters.expiry) return 'Истекает';
        const match = EXPIRY_FILTER_OPTIONS.find((o) => o.key === filters.expiry);
        return match ? match.label : 'Истекает';
      }
    }
  };

  const renderChip = (key: FilterKey) => {
    const isSelected = filters[key] !== null;
    const isOpen = openMenu === key;

    return (
      <div key={key} className="relative">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenMenuChange(isOpen ? null : key)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenMenuChange(isOpen ? null : key);
            }
          }}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`h-[36px] rounded-[12px] flex items-center text-[14px] font-normal leading-[1.3] select-none cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/40 ${
            isSelected
              ? 'bg-[var(--color-gray-100)] text-white pl-[12px] pr-[8px] gap-[8px] border border-transparent hover:bg-[#888f9a]'
              : isOpen
                ? 'bg-[var(--color-chip-hover-bg)] border border-[var(--color-gray-60)] text-[var(--color-text-light)] px-[12px]'
                : 'bg-transparent border border-[var(--color-gray-50)] text-[var(--color-text-light)] px-[12px] hover:bg-[var(--color-chip-hover-bg)] hover:border-[var(--color-gray-60)]'
          }`}
        >
          <span className="whitespace-nowrap">{getChipLabel(key)}</span>

          {isSelected && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFilterChange(key, null as ActiveFilters[typeof key]);
                onOpenMenuChange(null);
              }}
              className="group/close w-[20px] h-[20px] p-0 border-0 bg-transparent flex items-center justify-center cursor-pointer focus:outline-none rounded-full"
              aria-label={`Сбросить фильтр «${FILTER_TITLES[key]}»`}
            >
              <ChipCloseIcon className="w-[20px] h-[20px]" />
            </button>
          )}
        </div>

        {/* Filter Popover — inherits Block A tooltip visual tokens 1:1 */}
        {isOpen && (
          <div
            role="listbox"
            className="animate-popup-down absolute left-0 top-[calc(100%+8px)] min-w-[224px] bg-white border border-[var(--color-gray-20)] rounded-[12px] py-[8px] z-30"
            style={{ boxShadow: 'var(--shadow-popup)' }}
          >
            {key === 'camera' && (
              <>
                {cameraOptions.map((opt) => {
                  const active = filters.camera === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onFilterChange('camera', active ? null : opt.value);
                        onOpenMenuChange(null);
                      }}
                      className="w-full px-[16px] py-[9px] flex items-center justify-between gap-[12px] text-left text-[14px] leading-[1.3] text-[var(--color-text-dark)] hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer bg-transparent border-0"
                    >
                      <span className="flex items-center gap-[8px] min-w-0">
                        <span
                          className={`w-[16px] h-[16px] flex items-center justify-center shrink-0 ${
                            active ? 'text-[var(--color-blue-accent)]' : 'opacity-0'
                          }`}
                        >
                          <CheckSmallIcon />
                        </span>
                        <span className={`truncate ${active ? 'font-medium' : 'font-normal'}`}>
                          {opt.label}
                        </span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] shrink-0">
                        {opt.count}
                      </span>
                    </button>
                  );
                })}
              </>
            )}

            {key === 'tariff' && (
              <>
                {tariffOptions.map((opt) => {
                  const active = filters.tariff === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onFilterChange('tariff', active ? null : opt.value);
                        onOpenMenuChange(null);
                      }}
                      className="w-full px-[16px] py-[9px] flex items-center justify-between gap-[12px] text-left text-[14px] leading-[1.3] text-[var(--color-text-dark)] hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer bg-transparent border-0"
                    >
                      <span className="flex items-center gap-[8px] min-w-0">
                        <span
                          className={`w-[16px] h-[16px] flex items-center justify-center shrink-0 ${
                            active ? 'text-[var(--color-blue-accent)]' : 'opacity-0'
                          }`}
                        >
                          <CheckSmallIcon />
                        </span>
                        <span className={`truncate ${active ? 'font-medium' : 'font-normal'}`}>
                          {opt.label}
                        </span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] shrink-0">
                        {opt.count}
                      </span>
                    </button>
                  );
                })}
              </>
            )}

            {key === 'status' && (
              <>
                {(
                  [
                    { value: 'active', label: 'Используется', count: statusCounts.active },
                    { value: 'unused', label: 'Не используется', count: statusCounts.unused },
                  ] as const
                ).map((opt) => {
                  const active = filters.status === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onFilterChange('status', active ? null : opt.value);
                        onOpenMenuChange(null);
                      }}
                      className="w-full px-[16px] py-[9px] flex items-center justify-between gap-[12px] text-left text-[14px] leading-[1.3] hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer bg-transparent border-0"
                    >
                      <span className="flex items-center gap-[8px] min-w-0">
                        <span
                          className={`w-[16px] h-[16px] flex items-center justify-center shrink-0 ${
                            active ? 'text-[var(--color-blue-accent)]' : 'opacity-0'
                          }`}
                        >
                          <CheckSmallIcon />
                        </span>
                        <span
                          className={`${
                            opt.value === 'unused'
                              ? 'text-[var(--color-red)]'
                              : 'text-[var(--color-text-dark)]'
                          } ${active ? 'font-medium' : 'font-normal'}`}
                        >
                          {opt.label}
                        </span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] shrink-0">
                        {opt.count}
                      </span>
                    </button>
                  );
                })}
              </>
            )}

            {key === 'expiry' && (
              <>
                {EXPIRY_FILTER_OPTIONS.map((opt) => {
                  const active = filters.expiry === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onFilterChange('expiry', active ? null : opt.key);
                        onOpenMenuChange(null);
                      }}
                      className="w-full px-[16px] py-[9px] flex items-center justify-between gap-[12px] text-left text-[14px] leading-[1.3] text-[var(--color-text-dark)] hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer bg-transparent border-0"
                    >
                      <span className="flex items-center gap-[8px] min-w-0">
                        <span
                          className={`w-[16px] h-[16px] flex items-center justify-center shrink-0 ${
                            active ? 'text-[var(--color-blue-accent)]' : 'opacity-0'
                          }`}
                        >
                          <CheckSmallIcon />
                        </span>
                        <span className={active ? 'font-medium' : 'font-normal'}>
                          {opt.label}
                        </span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-light)] shrink-0">
                        {expiryCounts[opt.key]}
                      </span>
                    </button>
                  );
                })}
              </>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full flex items-center justify-between gap-[12px] flex-wrap">
      <div className="flex items-center gap-[16px] flex-wrap">
        {/* Search Text Field (250x36, rounded-12, border #D6D9DE) */}
        <div className="w-[250px] h-[36px] bg-[var(--color-bg-surface)] border border-[var(--color-gray-50)] focus-within:border-[var(--color-blue-accent)] rounded-[12px] pl-[8px] pr-[10px] flex items-center gap-[8px] transition-colors">
          <img
            src="./assets/ic-search.svg"
            alt=""
            width={24}
            height={24}
            className="block w-[24px] h-[24px] shrink-0"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск"
            aria-label="Поиск по лицензиям"
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[14px] font-normal leading-[1.4] text-[var(--color-text-dark)] placeholder:text-[var(--color-text-light)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[var(--color-gray-90)] hover:text-[var(--color-text-dark)] bg-transparent border-0 cursor-pointer p-0 text-[16px] leading-none"
              aria-label="Очистить поиск"
            >
              ×
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div ref={filtersRef} className="flex items-center gap-[8px] flex-wrap">
          {renderChip('camera')}
          {renderChip('tariff')}
          {renderChip('status')}
          {renderChip('expiry')}
        </div>
      </div>

      {/* Refresh button with label */}
      <div className="flex items-center gap-[8px] shrink-0">
        <span className="text-[14px] font-normal leading-[1.2] text-[var(--color-text-light)] whitespace-nowrap">
          Автообновление
        </span>
        <button
          type="button"
          onClick={onRefresh}
          className="w-[36px] h-[36px] rounded-full border border-[var(--color-gray-50)] bg-transparent hover:bg-[var(--color-chip-hover-bg)] hover:border-[var(--color-gray-60)] flex items-center justify-center text-[var(--color-text-light)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/40"
          aria-label="Обновить список лицензий"
          title="Обновить список"
        >
          <RefreshArrowsIcon
            className={`w-[24px] h-[24px] ${isRefreshing ? 'animate-spin-refresh' : ''}`}
          />
        </button>
      </div>
    </div>
  );
};
