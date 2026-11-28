import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Exact paths from `assets/copy_xs.svg` — rendered inline so hover color transitions work cleanly.
 */
export const CopyIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M7 6V14H13V6H7ZM6 4C5.44772 4 5 4.44772 5 5V15C5 15.5523 5.44772 16 6 16H14C14.5523 16 15 15.5523 15 15V5C15 4.44772 14.5523 4 14 4H6Z"
      fillRule="evenodd"
      clipRule="evenodd"
      fill="currentColor"
    />
    <path
      d="M18 8C18.5523 8 19 8.44772 19 9V19C19 19.5523 18.5523 20 18 20H10C9.44772 20 9 19.5523 9 19V17H11V18H17V10H16V8H18Z"
      fill="currentColor"
    />
  </svg>
);

export const CheckSmallIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3.5 8.5L6.5 11.5L12.5 4.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Exact path from `assets/close-circle.svg` — inline so hover color transitions cleanly.
 */
export const CloseCircleIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2C17.53 2 22 6.47 22 12C22 17.53 17.53 22 12 22C6.47 22 2 17.53 2 12C2 6.47 6.47 2 12 2ZM15.59 7L12 10.59L8.41 7L7 8.41L10.59 12L7 15.59L8.41 17L12 13.41L15.59 17L17 15.59L13.41 12L17 8.41L15.59 7Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * Exact paths from `assets/close.svg` (20x20 white chip clear icon).
 */
export const ChipCloseIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle
      className="transition-opacity duration-150 opacity-50 group-hover/close:opacity-90"
      cx="10"
      cy="10"
      r="9.5"
      stroke="white"
    />
    <path
      d="M14.2432 7.17139L11.4141 9.99951L14.2432 12.8286L12.8291 14.2427L10 11.4136L7.17188 14.2427L5.75781 12.8286L8.58594 9.99951L5.75781 7.17139L7.17188 5.75732L10 8.58545L12.8291 5.75732L14.2432 7.17139Z"
      fill="white"
    />
  </svg>
);

/**
 * Exact arrows path from `assets/Icon Button.svg` (centered inside 36x36 circular button).
 */
export const RefreshArrowsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    width="24"
    height="24"
    viewBox="6 6 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g opacity="0.85">
      <path
        d="M25 14L21 18H24C24 19.5913 23.3679 21.1174 22.2426 22.2426C21.1174 23.3679 19.5913 24 18 24C17 24 16.03 23.75 15.2 23.3L13.74 24.76C14.97 25.54 16.43 26 18 26C20.1217 26 22.1566 25.1571 23.6569 23.6569C25.1571 22.1566 26 20.1217 26 18H29L25 14ZM12 18C12 16.4087 12.6321 14.8826 13.7574 13.7574C14.8826 12.6321 16.4087 12 18 12C19 12 19.97 12.25 20.8 12.7L22.26 11.24C21.03 10.46 19.57 10 18 10C15.8783 10 13.8434 10.8429 12.3431 12.3431C10.8429 13.8434 10 15.8783 10 18H7L11 22L15 18"
        fill="currentColor"
      />
    </g>
  </svg>
);

/**
 * Downward-pointing 12x6 tooltip caret matching Block A (`Vector 142`, 4:511).
 */
export const TooltipCaretDown: React.FC<IconProps> = ({ className = 'w-[12px] h-[6px]' }) => (
  <svg
    width="12"
    height="6"
    viewBox="0 0 12 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 6L0 0H12L6 6Z" fill="#FFFFFF" />
  </svg>
);

/**
 * Solid folder icon (16x16) for camera group row.
 */
export const FolderIcon: React.FC<IconProps> = ({ className = 'w-[16px] h-[16px]' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 4.25C2 3.2835 2.7835 2.5 3.75 2.5H6.08579C6.54992 2.5 6.99504 2.68437 7.32322 3.01256L8.06066 3.75H12.25C13.2165 3.75 14 4.5335 14 5.5V11.75C14 12.7165 13.2165 13.5 12.25 13.5H3.75C2.7835 13.5 2 12.7165 2 11.75V4.25Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * Solid server icon (16x16) for camera server row.
 */
export const ServerIcon: React.FC<IconProps> = ({ className = 'w-[16px] h-[16px]' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.5 2C2.67157 2 2 2.67157 2 3.5V5.75C2 6.57843 2.67157 7.25 3.5 7.25H12.5C13.3284 7.25 14 6.57843 14 5.75V3.5C14 2.67157 13.3284 2 12.5 2H3.5ZM4.75 5.5C5.23325 5.5 5.625 5.10825 5.625 4.625C5.625 4.14175 5.23325 3.75 4.75 3.75C4.26675 3.75 3.875 4.14175 3.875 4.625C3.875 5.10825 4.26675 5.5 4.75 5.5ZM3.5 8.75C2.67157 8.75 2 9.42157 2 10.25V12.5C2 13.3284 2.67157 14 3.5 14H12.5C13.3284 14 14 13.3284 14 12.5V10.25C14 9.42157 13.3284 8.75 12.5 8.75H3.5ZM5.625 11.375C5.625 11.8582 5.23325 12.25 4.75 12.25C4.26675 12.25 3.875 11.8582 3.875 11.375C3.875 10.8918 4.26675 10.5 4.75 10.5C5.23325 10.5 5.625 10.8918 5.625 11.375Z"
      fill="currentColor"
    />
  </svg>
);
