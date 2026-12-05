import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
  strokeWidth: number;
};

type TwoToneIconProps = IconProps & {
  accentColor: string;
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

export function ChevronRightIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${ARROW_VIEWBOX} ${ARROW_VIEWBOX}`}>
      <Path
        d="M9.5 6 L15.5 12 L9.5 18"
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

const VIEWBOX = 24;
const TAB_VIEWBOX = 22;
const LOCK_VIEWBOX = 24;
const WIFI_VIEWBOX = 36;

const scaled = (strokeWidth: number, size: number, viewBox: number) =>
  (strokeWidth * viewBox) / size;

export function CameraIcon({ color, accentColor, size, strokeWidth }: TwoToneIconProps) {
  const stroke = scaled(strokeWidth, size, VIEWBOX);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} fill="none">
      <Rect x={2.5} y={6} width={19} height={13} rx={2.4} stroke={color} strokeWidth={stroke} />
      <Circle cx={12} cy={12.5} r={3.2} stroke={accentColor} strokeWidth={stroke} />
      <Path d="M8 6V4h8v2" stroke={accentColor} strokeWidth={stroke} strokeLinejoin="round" />
    </Svg>
  );
}

export function ShieldAlertIcon({ color, size, strokeWidth }: IconProps) {
  const stroke = scaled(strokeWidth, size, VIEWBOX);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} fill="none">
      <Path
        d="M12 2.8 20 6v6.1c0 4.2-3.2 7.3-8 9.1-4.8-1.8-8-4.9-8-9.1V6l8-3.2Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinejoin="round"
      />
      <Path d="M12 7.2v5.5" stroke={color} strokeWidth={stroke * 1.1} strokeLinecap="round" />
      <Circle cx={12} cy={16.1} r={1.1} fill={color} />
    </Svg>
  );
}

export function BellIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} fill="none">
      <G transform="translate(3 2)">
        <Path
          d="M7 18a2 2 0 0 0 4 0 M15 6A6 6 0 0 0 3 6c0 7-3 7-3 9h18c0-2-3-2-3-9Z"
          stroke={color}
          strokeWidth={scaled(strokeWidth, size, VIEWBOX)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}

export function LockIcon({ color, accentColor, size, strokeWidth }: TwoToneIconProps) {
  const stroke = scaled(strokeWidth, size, LOCK_VIEWBOX);
  // Encuadre ajustado al candado: con el lienzo completo se veía diminuto dentro de su círculo.
  return (
    <Svg width={size} height={size} viewBox={`8 8 ${LOCK_VIEWBOX} ${LOCK_VIEWBOX}`} fill="none">
      <Rect x={13} y={18} width={14} height={10} rx={3} stroke={color} strokeWidth={stroke} />
      <Path
        d="M16 18v-2a4 4 0 0 1 8 0v2"
        stroke={accentColor}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function HomeTabIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${TAB_VIEWBOX} ${TAB_VIEWBOX}`} fill="none">
      <Path
        d="M2 8.42 10.25 2l8.25 6.42v9.16H13v-5.5H7.5v5.5H2Z"
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, TAB_VIEWBOX)}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function WifiOffIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${WIFI_VIEWBOX} ${WIFI_VIEWBOX}`} fill="none">
      <Path
        d="M3 3L33 33M12.75 24.75C14.152 23.3758 16.0369 22.6061 18 22.6061C19.9631 22.6061 21.848 23.3758 23.25 24.75M18 30H18.015M7.5 18C8.41048 17.1801 9.41799 16.4748 10.5 15.9M15 13.8C17.4221 13.3364 19.9211 13.4771 22.2759 14.2097C24.6306 14.9423 26.7684 16.2441 28.5 18M3 12.75C4.15402 11.7237 5.41065 10.8189 6.75 10.05M12 6.75C15.7218 5.88463 19.6027 5.98137 23.2768 7.03111C26.9509 8.08085 30.2971 10.049 33 12.75"
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, WIFI_VIEWBOX)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
