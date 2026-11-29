import React from 'react';

interface HotspotIndicatorProps {
  visible: boolean;
  className?: string;
}

/**
 * Reusable pulsing green hotspot indicator (#10B981) for Framer Embed discoverability.
 * Strictly pointer-events-none so hover and click pass straight through to underlying controls.
 */
export const HotspotIndicator: React.FC<HotspotIndicatorProps> = ({
  visible,
  className = 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
}) => {
  return (
    <span
      aria-hidden="true"
      data-hotspot
      className={`pointer-events-none absolute z-10 w-[68px] h-[68px] transition-opacity duration-[250ms] ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      <span className="hotspot-ring" />
      <span className="hotspot-ring hotspot-ring-delayed" />
      <span className="hotspot-dot" />
    </span>
  );
};
