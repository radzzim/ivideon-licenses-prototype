import React, { useEffect, useRef, useState } from 'react';
import {
  AVAILABLE_CAMERAS,
  formatLicenseCount,
  getCameraByName,
  LicenseItem,
} from '../data/licenses';
import { CameraInfoPopover } from './CameraInfoPopover';
import { HotspotIndicator } from './HotspotIndicator';
import { CheckSmallIcon, CopyIcon, TooltipCaretDown } from './Icons';

export type TablePopoverState =
  | { kind: 'cameraInfo'; rowId: string; placement: 'bottom' | 'top'; alignRight: boolean }
  | { kind: 'cameraPicker'; rowId: string; placement: 'bottom' | 'top' }
  | null;

interface LicensesTableProps {
  licenses: LicenseItem[];
  cameraLicenseCounts: Record<string, number>;
  hasActiveFilters: boolean;
  showHotspots: boolean;
  activePopover: TablePopoverState;
  onActivePopoverChange: (popover: TablePopoverState) => void;
  onResetFilters: () => void;
  onCopyCode: (code: string) => void;
  onCopyText: (value: string, toastMessage: string) => void;
  onAssignCamera: (licenseId: string, cameraName: string) => void;
  onFilterByCamera: (cameraName: string) => void;
}

const CAMERA_INFO_ESTIMATED_HEIGHT = 288;
const CAMERA_PICKER_ESTIMATED_HEIGHT = 295;
const CAMERA_INFO_WIDTH = 320;

export const LicensesTable: React.FC<LicensesTableProps> = ({
  licenses,
  cameraLicenseCounts,
  hasActiveFilters,
  showHotspots,
  activePopover,
  onActivePopoverChange,
  onResetFilters,
  onCopyCode,
  onCopyText,
  onAssignCamera,
  onFilterByCamera,
}) => {
  const [statusTooltipOpen, setStatusTooltipOpen] = useState(false);
  const [statusTooltipPinned, setStatusTooltipPinned] = useState(false);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [copyTooltipRowId, setCopyTooltipRowId] = useState<string | null>(null);

  const tableRef = useRef<HTMLDivElement | null>(null);
  const statusHelpRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (statusHelpRef.current && !statusHelpRef.current.contains(target)) {
        setStatusTooltipPinned(false);
        setStatusTooltipOpen(false);
      }
      if (activePopover && tableRef.current && !tableRef.current.contains(target)) {
        onActivePopoverChange(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStatusTooltipPinned(false);
        setStatusTooltipOpen(false);
        onActivePopoverChange(null);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePopover, onActivePopoverChange]);

  const handleCopy = (item: LicenseItem) => {
    onCopyCode(item.code);
    setCopiedRowId(item.id);
    window.setTimeout(() => {
      setCopiedRowId((prev) => (prev === item.id ? null : prev));
    }, 1600);
  };

  const handleToggleCameraInfo = (
    rowId: string,
    triggerEl: HTMLButtonElement
  ) => {
    if (activePopover?.kind === 'cameraInfo' && activePopover.rowId === rowId) {
      onActivePopoverChange(null);
      return;
    }
    const cellEl = triggerEl.closest('[data-camera-cell]') ?? triggerEl;
    const rect = cellEl.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const placement: 'bottom' | 'top' =
      spaceBelow < CAMERA_INFO_ESTIMATED_HEIGHT && spaceAbove > spaceBelow
        ? 'top'
        : 'bottom';
    const alignRight = window.innerWidth - rect.left < CAMERA_INFO_WIDTH + 16;

    onActivePopoverChange({
      kind: 'cameraInfo',
      rowId,
      placement,
      alignRight,
    });
  };

  const handleToggleCameraPicker = (
    rowId: string,
    triggerEl: HTMLButtonElement
  ) => {
    if (activePopover?.kind === 'cameraPicker' && activePopover.rowId === rowId) {
      onActivePopoverChange(null);
      return;
    }
    const rect = triggerEl.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const placement: 'bottom' | 'top' =
      spaceBelow < CAMERA_PICKER_ESTIMATED_HEIGHT && spaceAbove > spaceBelow
        ? 'top'
        : 'bottom';

    onActivePopoverChange({
      kind: 'cameraPicker',
      rowId,
      placement,
    });
  };

  const isFirstRowActive =
    licenses.length > 0 &&
    (hoveredRowId === licenses[0].id || activePopover?.rowId === licenses[0].id);

  return (
    <div
      ref={tableRef}
      className="w-full bg-[var(--color-bg-surface)] rounded-[24px] px-[12px] pt-[20px] pb-[10px] max-[920px]:overflow-x-auto"
      style={{ boxShadow: 'var(--shadow-table)' }}
    >
      <div className="min-w-[880px]">
        {/* Table Header */}
        <div className="w-full flex flex-col gap-[12px]">
          <div className="w-full h-[24px] px-[20px] flex items-center justify-between gap-[16px]">
            <div className="w-[155px] shrink-0">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Лицензионный код
              </span>
            </div>

            <div className="w-[152px] shrink-0">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Тариф
              </span>
            </div>

            {/* Статус + ? tooltip trigger (Block A) */}
            <div className="w-[123px] shrink-0 flex items-center gap-[6px]">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Статус
              </span>

              <div
                ref={statusHelpRef}
                className="relative flex items-center"
                onMouseEnter={() => setStatusTooltipOpen(true)}
                onMouseLeave={() => {
                  if (!statusTooltipPinned) {
                    setStatusTooltipOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onActivePopoverChange(null);
                    setStatusTooltipPinned((prev) => {
                      const next = !prev;
                      setStatusTooltipOpen(next);
                      return next;
                    });
                  }}
                  aria-label="Справка по статусам лицензий"
                  aria-expanded={statusTooltipOpen}
                  className="w-[16px] h-[16px] rounded-[5px] bg-[var(--color-blue-soft)] hover:bg-[rgba(26,150,229,0.2)] flex items-center justify-center p-0 border-0 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/50"
                >
                  <img
                    src="./assets/icon-help.svg"
                    alt="?"
                    width={6}
                    height={9}
                    className="block w-[6px] h-[9px]"
                  />
                </button>

                {/* Block A Tooltip ("Popup: License Info", 4:503) */}
                {statusTooltipOpen && (
                  <div
                    role="tooltip"
                    className="animate-popup-up absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center pointer-events-auto"
                  >
                    <div
                      className="w-[316px] bg-white rounded-[12px] p-[20px] flex flex-col gap-[16px] text-[14px] text-[var(--color-text-dark)]"
                      style={{ boxShadow: 'var(--shadow-popup)' }}
                    >
                      <div className="flex flex-col gap-[8px]">
                        <p className="m-0 font-medium leading-none">Используется</p>
                        <p className="m-0 font-normal leading-[1.4]">
                          Код&nbsp;применён для&nbsp;активации подписки на&nbsp;камере. Сейчас эта&nbsp;подписка действует.
                        </p>
                      </div>
                      <div className="flex flex-col gap-[8px]">
                        <p className="m-0 font-medium leading-none">Не используется</p>
                        <p className="m-0 font-normal leading-[1.4]">
                          Код&nbsp;применялся ранее, но&nbsp;затем подписка была отменена. Код&nbsp;можно использовать повторно до&nbsp;истечения его&nbsp;срока действия.
                        </p>
                      </div>
                    </div>
                    <TooltipCaretDown className="w-[12px] h-[6px] -mt-px drop-shadow-[0_2px_3px_rgba(128,144,154,0.08)]" />
                  </div>
                )}
              </div>
            </div>

            <div className="w-[122px] shrink-0">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Камера
              </span>
            </div>

            <div className="w-[100px] shrink-0">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Активация
              </span>
            </div>

            <div className="w-[120px] shrink-0">
              <span className="text-[14px] font-medium leading-[1.2] text-[var(--color-text-dark)] whitespace-nowrap">
                Истекает
              </span>
            </div>
          </div>

          <div
            className={`w-full h-px bg-[var(--color-gray-20)] transition-opacity duration-150 ease-in-out ${
              isFirstRowActive ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        {/* Table Rows */}
        {licenses.length === 0 ? (
          <div className="py-[52px] px-[20px] flex flex-col items-center justify-center text-center gap-[10px]">
            <p className="m-0 text-[14px] text-[var(--color-text-light)]">
              По заданным условиям лицензий не найдено
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="p-0 border-0 bg-transparent text-[14px] font-medium text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors cursor-pointer"
              >
                Сбросить фильтры
              </button>
            )}
          </div>
        ) : (
          <div className="w-full flex flex-col">
            {licenses.map((item, idx) => {
              const hasOpenPopover = activePopover?.rowId === item.id;
              const cameraInfoOpen =
                activePopover?.kind === 'cameraInfo' && activePopover.rowId === item.id;
              const cameraPickerOpen =
                activePopover?.kind === 'cameraPicker' && activePopover.rowId === item.id;

              const isRowActive = hoveredRowId === item.id || hasOpenPopover;
              const prevItem = idx > 0 ? licenses[idx - 1] : null;
              const isPrevRowActive =
                prevItem !== null &&
                (hoveredRowId === prevItem.id || activePopover?.rowId === prevItem.id);

              const cameraCount = item.camera ? cameraLicenseCounts[item.camera] ?? 0 : 0;
              const showLicenseCount = item.camera !== null && cameraCount > 1;
              const isCopied = copiedRowId === item.id;

              return (
                <React.Fragment key={item.id}>
                  {idx > 0 && (
                    <div
                      className={`w-full h-px bg-[var(--color-gray-20)] transition-opacity duration-150 ease-in-out ${
                        isRowActive || isPrevRowActive
                          ? 'opacity-0'
                          : 'opacity-100'
                      }`}
                    />
                  )}

                  <div
                    onMouseEnter={() => setHoveredRowId(item.id)}
                    onMouseLeave={() =>
                      setHoveredRowId((prev) => (prev === item.id ? null : prev))
                    }
                    className={`group/row relative w-full h-[72px] px-[20px] py-[16px] rounded-[12px] flex items-start justify-between gap-[16px] transition-colors duration-150 ${
                      isRowActive ? 'bg-[var(--color-row-hover)]' : 'bg-transparent'
                    }`}
                  >
                    {/* 1. Лицензионный код + copy_xs centered on 18px first text line */}
                    <div className="w-[155px] shrink-0 h-[18px] flex items-center gap-[8px] overflow-visible">
                      <span className="text-[14px] font-medium leading-[18px] text-[var(--color-text-dark)] whitespace-nowrap">
                        {item.code}
                      </span>

                      <div className="relative shrink-0 -my-[3px] w-[24px] h-[24px] flex items-center justify-start overflow-visible">
                        <div
                          className={`relative flex items-center transition-opacity duration-150 overflow-visible ${
                            isRowActive || isCopied
                              ? 'opacity-100 pointer-events-auto'
                              : 'opacity-0 pointer-events-none'
                          }`}
                          onMouseEnter={() => setCopyTooltipRowId(item.id)}
                          onMouseLeave={() =>
                            setCopyTooltipRowId((prev) => (prev === item.id ? null : prev))
                          }
                        >
                          <button
                            type="button"
                            onClick={() => handleCopy(item)}
                            aria-label={`Копировать код ${item.code}`}
                            className={`h-[24px] py-0 pl-0 border-0 bg-transparent flex items-center justify-center rounded cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/40 ${
                              item.code === 'LKJH-GFDS-APOI' && showHotspots
                                ? 'w-[50px] pr-[26px] -mr-[26px]'
                                : 'w-[24px] pr-0'
                            } ${
                              isCopied
                                ? 'text-[var(--color-blue-accent)]'
                                : 'text-[var(--color-gray-90)] hover:text-[var(--color-text-dark)]'
                            }`}
                          >
                            {isCopied ? (
                              <CheckSmallIcon className="w-[18px] h-[18px] shrink-0" />
                            ) : (
                              <CopyIcon className="w-[24px] h-[24px] shrink-0" />
                            )}
                          </button>

                          {/* Tooltip "Копировать" — centered over the 24x24 copy icon */}
                          {(copyTooltipRowId === item.id || isCopied) && (
                            <div
                              role="tooltip"
                              className="animate-popup-up pointer-events-none absolute bottom-[calc(100%+6px)] left-[12px] -translate-x-1/2 z-40 flex flex-col items-center"
                            >
                              <div
                                className="bg-white rounded-[12px] px-[12px] py-[7px] text-[12px] font-normal leading-none text-[var(--color-text-dark)] whitespace-nowrap"
                                style={{ boxShadow: 'var(--shadow-popup)' }}
                              >
                                {isCopied ? 'Скопировано' : 'Копировать'}
                              </div>
                              <TooltipCaretDown className="w-[12px] h-[6px] -mt-px" />
                            </div>
                          )}
                        </div>

                        {/* Hotspot #3: row 2 (LKJH-GFDS-APOI) 14px right of copy icon */}
                        {item.code === 'LKJH-GFDS-APOI' && (
                          <HotspotIndicator
                            visible={showHotspots}
                            className="top-1/2 left-[calc(100%+14px)] -translate-x-1/2 -translate-y-1/2"
                          />
                        )}
                      </div>
                    </div>

                    {/* 2. Тариф */}
                    <div className="w-[152px] shrink-0 flex flex-col items-start gap-[4px] text-[14px] font-normal leading-[18px]">
                      <span className="text-[var(--color-text-dark)] leading-[18px] whitespace-nowrap">
                        {item.tariffName}
                      </span>
                      <span className="text-[var(--color-text-light)] leading-[18px] whitespace-nowrap">
                        {item.tariffPeriod}
                      </span>
                    </div>

                    {/* 3. Статус */}
                    <div className="w-[123px] shrink-0 flex items-start">
                      <span
                        className={`text-[14px] font-medium leading-[18px] whitespace-nowrap ${
                          item.status === 'active'
                            ? 'text-[var(--color-text-dark)]'
                            : 'text-[var(--color-red)]'
                        }`}
                      >
                        {item.status === 'active'
                          ? 'Используется'
                          : 'Не\u00A0используется'}
                      </span>
                    </div>

                    {/* 4. Камера (Block B + status row table + Camera Info Popover) */}
                    <div
                      data-camera-cell
                      className="w-[122px] shrink-0 relative flex flex-col gap-[4px] items-start overflow-visible"
                    >
                      {item.camera ? (
                        <>
                          <button
                            type="button"
                            onClick={(e) =>
                              handleToggleCameraInfo(item.id, e.currentTarget)
                            }
                            aria-expanded={cameraInfoOpen}
                            aria-haspopup="dialog"
                            className="max-w-full p-0 border-0 bg-transparent text-[14px] font-normal leading-[18px] text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors truncate text-left cursor-pointer focus:outline-none focus-visible:underline block"
                          >
                            {item.camera}
                          </button>

                          {/* Independent license count filter button */}
                          {showLicenseCount && (
                            <button
                              type="button"
                              onClick={() => {
                                onActivePopoverChange(null);
                                onFilterByCamera(item.camera!);
                              }}
                              className={`group/lic relative border-0 bg-transparent text-[14px] font-normal leading-[18px] whitespace-nowrap cursor-pointer focus:outline-none overflow-visible ${
                                item.code === 'FWMN-REQR-STUV' && showHotspots
                                  ? 'py-0 pr-0 pl-[26px] -ml-[26px]'
                                  : 'p-0'
                              }`}
                            >
                              <span className="relative inline-block overflow-visible">
                                <span
                                  className={`inline-block border-b border-dashed transition-colors duration-150 ease-in-out ${
                                    isRowActive
                                      ? 'text-[#31363F] border-[#31363F] group-hover/lic:text-[rgba(49,54,63,0.8)] group-hover/lic:border-[rgba(49,54,63,0.8)]'
                                      : 'text-[var(--color-text-light)] border-transparent group-hover/lic:text-[rgba(49,54,63,0.8)] group-hover/lic:border-[rgba(49,54,63,0.8)]'
                                  }`}
                                >
                                  {formatLicenseCount(cameraCount)}
                                </span>

                                {/* Hotspot #2: row 1 (FWMN-REQR-STUV) left of "2 лицензии" */}
                                {item.code === 'FWMN-REQR-STUV' && (
                                  <HotspotIndicator
                                    visible={showHotspots}
                                    className="top-1/2 -left-[16px] -translate-x-1/2 -translate-y-1/2"
                                  />
                                )}
                              </span>
                            </button>
                          )}

                          {cameraInfoOpen &&
                            activePopover?.kind === 'cameraInfo' && (
                              <CameraInfoPopover
                                camera={getCameraByName(item.camera)}
                                placement={activePopover.placement}
                                alignRight={activePopover.alignRight}
                                onClose={() => onActivePopoverChange(null)}
                                onCopyField={onCopyText}
                                onShowLicenses={(camName) => {
                                  onFilterByCamera(camName);
                                  onActivePopoverChange(null);
                                }}
                              />
                            )}
                        </>
                      ) : (
                        <>
                          <div className="relative inline-flex items-center h-[18px] overflow-visible">
                            {isRowActive ? (
                              <button
                                type="button"
                                onClick={(e) =>
                                  handleToggleCameraPicker(item.id, e.currentTarget)
                                }
                                className={`border-0 bg-transparent text-[14px] font-normal leading-[18px] text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:underline ${
                                  item.code === 'M1O3-P4Q6-S7U9' && showHotspots
                                    ? 'py-0 pr-0 pl-[26px] -ml-[26px]'
                                    : 'p-0'
                                }`}
                              >
                                Выбрать камеру
                              </button>
                            ) : (
                              <span className="text-[14px] font-normal leading-[18px] text-[var(--color-text-light)]">
                                —
                              </span>
                            )}

                            {/* Hotspot #4: row 5 (M1O3-P4Q6-S7U9) aligned on same vertical axis as row 1 hotspot (left: -16px) */}
                            {item.code === 'M1O3-P4Q6-S7U9' && (
                              <HotspotIndicator
                                visible={showHotspots}
                                className="top-1/2 -left-[16px] -translate-x-1/2 -translate-y-1/2"
                              />
                            )}
                          </div>

                          {/* Camera Picker Popover — inherits Block A tooltip visual tokens */}
                          {cameraPickerOpen &&
                            activePopover?.kind === 'cameraPicker' && (
                              <div
                                role="dialog"
                                aria-label="Выбрать камеру"
                                className={`absolute left-0 w-[280px] bg-white border border-[var(--color-gray-20)] rounded-[12px] py-[10px] z-30 ${
                                  activePopover.placement === 'top'
                                    ? 'bottom-[calc(100%+8px)] animate-card-up'
                                    : 'top-[calc(100%+8px)] animate-card-down'
                                }`}
                                style={{ boxShadow: 'var(--shadow-popup)' }}
                              >
                                <div className="px-[16px] pb-[8px] border-b border-[var(--color-gray-20)]">
                                  <p className="m-0 text-[13px] font-medium leading-[1.3] text-[var(--color-text-dark)]">
                                    Привязать код к камере
                                  </p>
                                  <p className="m-0 mt-[2px] text-[12px] text-[var(--color-text-light)]">
                                    {item.code}
                                  </p>
                                </div>

                                <div className="py-[4px] flex flex-col">
                                  {AVAILABLE_CAMERAS.map((cam) => {
                                    const count = cameraLicenseCounts[cam.name] ?? 0;
                                    return (
                                      <button
                                        key={cam.name}
                                        type="button"
                                        onClick={() => {
                                          onAssignCamera(item.id, cam.name);
                                          onActivePopoverChange(null);
                                        }}
                                        className="w-full px-[16px] py-[9px] flex items-center justify-between gap-[10px] text-left bg-transparent border-0 hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer"
                                      >
                                        <div className="flex flex-col min-w-0">
                                          <span className="flex items-center gap-[6px] text-[14px] font-normal leading-[1.25] text-[var(--color-text-dark)]">
                                            <span
                                              className={`w-[7px] h-[7px] rounded-full shrink-0 ${
                                                cam.online
                                                  ? 'bg-[#34C759]'
                                                  : 'bg-[var(--color-gray-80)]'
                                              }`}
                                              aria-hidden="true"
                                            />
                                            <span className="truncate">{cam.name}</span>
                                          </span>
                                          <span className="pl-[13px] text-[12px] text-[var(--color-text-light)] truncate">
                                            {cam.group}
                                          </span>
                                        </div>

                                        {count > 0 && (
                                          <span className="text-[12px] text-[var(--color-text-light)] whitespace-nowrap shrink-0">
                                            {formatLicenseCount(count)}
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                        </>
                      )}
                    </div>

                    {/* 5. Активация */}
                    <div className="w-[100px] shrink-0 flex flex-col items-start">
                      {item.activatedAt ? (
                        <span className="text-[14px] font-normal leading-[18px] text-[var(--color-text-dark)] whitespace-nowrap">
                          {item.activatedAt}
                        </span>
                      ) : (
                        <span className="text-[14px] font-normal leading-[18px] text-[var(--color-text-light)]">
                          —
                        </span>
                      )}
                    </div>

                    {/* 6. Истекает */}
                    <div className="w-[120px] shrink-0 flex flex-col items-start gap-[4px] text-[14px] font-normal leading-[18px]">
                      {item.expiresAt ? (
                        <>
                          <span className="text-[var(--color-text-dark)] leading-[18px] whitespace-nowrap">
                            {item.expiresAt}
                          </span>
                          {item.expiresRemainingLabel && (
                            <span
                              className={`leading-[18px] whitespace-nowrap ${
                                item.isExpiringSoon
                                  ? 'text-[var(--color-red)]'
                                  : 'text-[var(--color-text-light)]'
                              }`}
                            >
                              {item.expiresRemainingLabel}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="leading-[18px] text-[var(--color-text-light)]">
                          —
                        </span>
                      )}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
