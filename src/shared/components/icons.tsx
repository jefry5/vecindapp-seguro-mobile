import Svg, { Path } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
  strokeWidth: number;
};

const CHECK_VIEWBOX = 16;
const ARROW_VIEWBOX = 24;
const CLOSE_VIEWBOX = 24;

export function CheckIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${CHECK_VIEWBOX} ${CHECK_VIEWBOX}`}>
      <Path
        d="M3.333 8 L6 10.667 L12.667 4"
        fill="none"
        stroke={color}
        strokeWidth={(strokeWidth * CHECK_VIEWBOX) / size}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArrowLeftIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${ARROW_VIEWBOX} ${ARROW_VIEWBOX}`}>
      <Path
        d="M14.5 6 L8.5 12 L14.5 18"
        fill="none"
        stroke={color}
        strokeWidth={(strokeWidth * ARROW_VIEWBOX) / size}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CloseIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`-1 -1 ${CLOSE_VIEWBOX} ${CLOSE_VIEWBOX}`}>
      <Path
        d="M0 0 L22 22 M22 0 L0 22"
        fill="none"
        stroke={color}
        strokeWidth={(strokeWidth * CLOSE_VIEWBOX) / size}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const SHIELD_WIDTH = 16;
const SHIELD_HEIGHT = 20;

export function ShieldIcon({ color, size, strokeWidth }: IconProps) {
  const scale = size / (SHIELD_HEIGHT + strokeWidth);
  return (
    <Svg
      width={(SHIELD_WIDTH + strokeWidth) * scale}
      height={size}
      viewBox={`${-strokeWidth / 2} ${-strokeWidth / 2} ${SHIELD_WIDTH + strokeWidth} ${SHIELD_HEIGHT + strokeWidth}`}
    >
      <Path
        d="M16 11 C16 16 12.5 18.5 8.34 19.95 C8.12 20.02 7.89 20.02 7.67 19.94 C3.5 18.5 0 16 0 11 L0 4 C0 3.74 0.11 3.48 0.29 3.29 C0.48 3.11 0.73 3 1 3 C3 3 5.5 1.8 7.24 0.28 C7.45 0.1 7.72 0 8 0 C8.28 0 8.55 0.1 8.76 0.28 C10.51 1.81 13 3 15 3 C15.27 3 15.52 3.11 15.71 3.29 C15.89 3.48 16 3.74 16 4 Z M5 10 L7 12 L11 8"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const STORE_VIEWBOX = 24;

export function StoreIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${STORE_VIEWBOX} ${STORE_VIEWBOX}`}>
      <Path
        d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5 M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244 M4 12.05V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.05"
        fill="none"
        stroke={color}
        strokeWidth={(strokeWidth * STORE_VIEWBOX) / size}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
