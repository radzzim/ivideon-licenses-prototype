import React from 'react';

interface HeaderProps {
  onHelpClick: () => void;
  onAccountClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onHelpClick,
  onAccountClick,
}) => {
  return (
    <header className="w-full shrink-0">
      {/* Top blue header bar (49px, #1A96E5) */}
      <div className="h-[49px] w-full bg-[var(--color-blue-primary)] flex items-center justify-between pl-[24px] pr-[20px]">
        <div className="flex items-center" aria-label="Ivideon">
          <img
            src="./assets/logo-ivideon.svg"
            alt="ivideon"
            width={86}
            height={30}
            className="block w-[86px] h-[30px]"
          />
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={onAccountClick}
            className="flex items-center gap-[8px] text-white/95 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded py-1 bg-transparent border-0"
          >
            <img
              src="./assets/user.svg"
              alt=""
              width={24}
              height={24}
              className="block w-[24px] h-[24px] shrink-0"
            />
            <span className="text-[14px] font-normal leading-none whitespace-nowrap">
              account@mail.com
            </span>
          </button>

          <button
            type="button"
            onClick={onHelpClick}
            className="ml-[24px] w-[24px] h-[24px] flex items-center justify-center rounded-full opacity-95 hover:opacity-100 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 bg-transparent border-0 p-0"
            aria-label="Справка"
            title="Справка"
          >
            <img
              src="./assets/question.svg"
              alt=""
              width={24}
              height={24}
              className="block w-[24px] h-[24px]"
            />
          </button>
        </div>
      </div>

      {/* White sub-header ("Мои услуги", 80px) */}
      <div
        className="h-[80px] w-full bg-[var(--color-bg-surface)] flex items-center justify-between pl-[24px] relative z-10"
        style={{ boxShadow: 'var(--shadow-menu)' }}
      >
        <h1 className="text-[24px] font-normal leading-none text-[var(--color-text-dark)] m-0 whitespace-nowrap">
          Мои&nbsp;услуги
        </h1>

        <nav className="flex items-stretch h-full" aria-label="Разделы услуг">
          {/* Камеры — non-clickable */}
          <div
            className="relative w-[101px] h-[80px] flex flex-col items-center bg-white select-none cursor-default"
            aria-disabled="true"
          >
            <span
              className="absolute left-0 top-0 bottom-0 w-px bg-[var(--color-tab-divider)]"
              aria-hidden="true"
            />
            <img
              src="./assets/cameras.svg"
              alt=""
              width={32}
              height={32}
              className="block w-[32px] h-[32px] mt-[16px]"
            />
            <span className="mt-[6px] text-[11px] font-normal leading-[13px] uppercase text-[var(--color-text-dark)] text-center">
              Камеры
            </span>
          </div>

          {/* Лицензии — active tab */}
          <div
            className="relative w-[101px] h-[80px] flex flex-col items-center bg-white select-none"
            aria-current="page"
          >
            <span
              className="absolute left-0 top-0 bottom-0 w-px bg-[var(--color-tab-divider)]"
              aria-hidden="true"
            />
            <img
              src="./assets/key-outline.svg"
              alt=""
              width={32}
              height={32}
              className="block w-[32px] h-[32px] mt-[16px]"
            />
            <span className="mt-[6px] text-[11px] font-normal leading-[13px] uppercase text-[var(--color-text-dark)] text-center">
              Лицензии
            </span>
            <span
              className="absolute bottom-0 left-0 right-0 h-[4px] bg-[var(--color-blue-accent)]"
              aria-hidden="true"
            />
          </div>
        </nav>
      </div>
    </header>
  );
};
