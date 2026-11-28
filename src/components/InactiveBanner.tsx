import React from 'react';
import { CloseCircleIcon } from './Icons';

interface InactiveBannerProps {
  showHotspot: boolean;
  onShowUnused: () => void;
  onDismiss: () => void;
}

export const InactiveBanner: React.FC<InactiveBannerProps> = ({
  showHotspot,
  onShowUnused,
  onDismiss,
}) => {
  return (
    <section
      className="w-full bg-[var(--color-bg-surface)] rounded-[24px] p-[16px] flex items-start gap-[16px] overflow-visible"
      style={{ boxShadow: 'var(--shadow-banner)' }}
      aria-label="Уведомление о неиспользуемых кодах"
    >
      <img
        src="./assets/icon-key.svg"
        alt=""
        width={45}
        height={45}
        className="block w-[45px] h-[45px] shrink-0"
      />

      <div className="flex-1 min-w-0 flex flex-col gap-[12px] text-[14px] overflow-visible">
        <div className="flex flex-col gap-[8px] text-[var(--color-text-dark)]">
          <h2 className="m-0 text-[14px] font-semibold leading-[1.2]">
            Есть активированные, но неиспользуемые коды
          </h2>
          <p className="m-0 text-[14px] font-normal leading-[1.4]">
            Их срок уже идёт — привяжите коды к камерам, чтобы не потерять оплаченный период
          </p>
        </div>

        <button
          type="button"
          onClick={onShowUnused}
          className="relative inline-flex items-center self-start p-0 border-0 bg-transparent text-[14px] font-medium leading-[1.2] text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors cursor-pointer focus:outline-none focus-visible:underline overflow-visible"
        >
          <span>Показать неиспользуемые коды</span>

          {/* Pulsing hotspot indicator centered over CTA link */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[68px] h-[68px] transition-opacity duration-[250ms] ease-out ${
              showHotspot ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="hotspot-ring" />
            <span className="hotspot-ring hotspot-ring-delayed" />
            <span className="hotspot-dot" />
          </span>
        </button>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 w-[24px] h-[24px] p-0 border-0 bg-transparent text-[var(--color-gray-50)] hover:text-[var(--color-gray-90)] transition-colors cursor-pointer focus:outline-none focus-visible:text-[var(--color-text-dark)] rounded-full"
        aria-label="Скрыть уведомление"
        title="Скрыть уведомление"
      >
        <CloseCircleIcon className="w-[24px] h-[24px]" />
      </button>
    </section>
  );
};
