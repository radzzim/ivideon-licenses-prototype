import React, { useState } from 'react';
import { CameraInfo } from '../data/licenses';
import { CheckSmallIcon, CopyIcon, FolderIcon, ServerIcon } from './Icons';

interface CameraInfoPopoverProps {
  camera: CameraInfo;
  placement: 'bottom' | 'top';
  alignRight?: boolean;
  onClose: () => void;
  onCopyField: (value: string, toastMessage: string) => void;
  onShowLicenses: (cameraName: string) => void;
}

type CopyFieldKey = 'cameraId' | 'ip' | 'mac';

export const CameraInfoPopover: React.FC<CameraInfoPopoverProps> = ({
  camera,
  placement,
  alignRight = false,
  onClose,
  onCopyField,
  onShowLicenses,
}) => {
  const [copiedField, setCopiedField] = useState<CopyFieldKey | null>(null);

  const handleCopy = (key: CopyFieldKey, value: string, toastMessage: string) => {
    onCopyField(value, toastMessage);
    setCopiedField(key);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === key ? null : prev));
    }, 1100);
  };

  const techRows: {
    key: CopyFieldKey;
    label: string;
    value: string;
    toastMessage: string;
  }[] = [
    {
      key: 'cameraId',
      label: 'ID камеры',
      value: camera.cameraId,
      toastMessage: 'ID камеры скопирован',
    },
    {
      key: 'ip',
      label: 'IP-адрес',
      value: camera.ip,
      toastMessage: 'IP-адрес скопирован',
    },
    {
      key: 'mac',
      label: 'MAC-адрес',
      value: camera.mac,
      toastMessage: 'MAC-адрес скопирован',
    },
  ];

  return (
    <div
      role="dialog"
      aria-label={`Информация о камере ${camera.name}`}
      className={`absolute z-40 w-[320px] bg-white rounded-[12px] border border-[var(--color-gray-20)] text-[var(--color-text-dark)] ${
        alignRight ? 'right-0' : 'left-0'
      } ${
        placement === 'top'
          ? 'bottom-[calc(100%+8px)] animate-card-up'
          : 'top-[calc(100%+8px)] animate-card-down'
      }`}
      style={{ boxShadow: 'var(--shadow-popup)' }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* 1. Header: 8px status dot centered inside 16x16 slot + camera name (14px bold) + close */}
      <div className="px-[16px] pt-[14px] pb-[10px] flex items-center justify-between gap-[8px]">
        <div className="flex items-center gap-[8px] min-w-0">
          <span
            title={camera.online ? 'Онлайн' : 'Офлайн'}
            aria-label={camera.online ? 'Онлайн' : 'Офлайн'}
            className="w-[16px] h-[16px] flex items-center justify-center shrink-0"
          >
            <span
              className={`w-[8px] h-[8px] rounded-full ${
                camera.online ? 'bg-[#34C759]' : 'bg-[var(--color-red)]'
              }`}
            />
          </span>
          <h3 className="m-0 text-[14px] font-semibold leading-[1.25] text-[var(--color-text-dark)] truncate">
            {camera.name}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть карточку камеры"
          className="w-[24px] h-[24px] p-0 border-0 bg-transparent rounded-[6px] flex items-center justify-center text-[var(--color-gray-90)] hover:text-[var(--color-text-dark)] hover:bg-[var(--color-row-hover)] transition-colors cursor-pointer shrink-0 text-[18px] leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/40"
        >
          ×
        </button>
      </div>

      {/* 2. Primary Info: solid gray 16x16 SVG icons + values (14px) aligned on same vertical rail */}
      <div className="px-[16px] pb-[12px] flex flex-col gap-[8px]">
        <div
          title="Группа"
          className="flex items-center gap-[8px] text-[14px] font-normal leading-[1.35] text-[var(--color-text-dark)] min-w-0"
        >
          <FolderIcon className="w-[16px] h-[16px] text-[var(--color-gray-90)] shrink-0" />
          <span className="truncate">{camera.group}</span>
        </div>

        <div
          title="Сервер"
          className="flex items-center gap-[8px] text-[14px] font-normal leading-[1.35] text-[var(--color-text-dark)] min-w-0"
        >
          <ServerIcon className="w-[16px] h-[16px] text-[var(--color-gray-90)] shrink-0" />
          <span className="truncate">{camera.server}</span>
        </div>
      </div>

      {/* 3. Divider + Technical Data (13px + tabular-nums) */}
      <div className="h-px bg-[var(--color-gray-20)] mx-[16px]" />

      <div className="px-[16px] py-[12px] flex flex-col gap-[8px]">
        {techRows.map((row) => {
          const isCopied = copiedField === row.key;
          return (
            <div
              key={row.key}
              className="flex items-center justify-between gap-[16px] min-h-[22px]"
            >
              <span className="text-[13px] font-normal leading-[1.3] text-[var(--color-text-light)] w-[78px] shrink-0">
                {row.label}
              </span>

              <div className="flex items-center justify-end gap-[6px] min-w-0 flex-1">
                <span
                  title={row.value}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                  className="text-[13px] font-normal leading-[1.3] text-[var(--color-text-dark)] truncate"
                >
                  {row.value}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy(row.key, row.value, row.toastMessage)}
                  aria-label={`Копировать ${row.label}`}
                  title={isCopied ? 'Скопировано' : `Копировать ${row.label}`}
                  className={`w-[20px] h-[20px] p-0 border-0 bg-transparent rounded flex items-center justify-center shrink-0 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-accent)]/40 ${
                    isCopied
                      ? 'text-[var(--color-blue-accent)]'
                      : 'text-[var(--color-gray-90)] hover:text-[var(--color-text-dark)]'
                  }`}
                >
                  {isCopied ? (
                    <CheckSmallIcon className="w-[15px] h-[15px]" />
                  ) : (
                    <CopyIcon className="w-[18px] h-[18px]" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Divider + Footer Action (14px) */}
      <div className="h-px bg-[var(--color-gray-20)] mx-[16px]" />

      <div className="px-[16px] py-[12px]">
        <button
          type="button"
          onClick={() => {
            onShowLicenses(camera.name);
            onClose();
          }}
          className="p-0 border-0 bg-transparent text-[14px] font-medium leading-[1.25] text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
        >
          Показать лицензии камеры
        </button>
      </div>
    </div>
  );
};
