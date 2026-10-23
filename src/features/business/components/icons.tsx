import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
  strokeWidth: number;
};

type TwoToneIconProps = IconProps & {
  accentColor: string;
};

const VIEWBOX = 24;
const TAB_VIEWBOX = 22;
const RESULT_VIEWBOX = 40;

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

export function CheckIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${RESULT_VIEWBOX} ${RESULT_VIEWBOX}`} fill="none">
      <Path
        d="M13 20.5 17 24.5 27 15"
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, RESULT_VIEWBOX)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

export function ClockIcon({ color, accentColor, size, strokeWidth }: TwoToneIconProps) {
  const stroke = scaled(strokeWidth, size, VIEWBOX);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={stroke} />
      <Path
        d="M12 7v5l3 2"
        stroke={accentColor}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function LockIcon({ color, accentColor, size, strokeWidth }: TwoToneIconProps) {
  const stroke = scaled(strokeWidth, size, RESULT_VIEWBOX);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${RESULT_VIEWBOX} ${RESULT_VIEWBOX}`} fill="none">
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

export function BusinessTabIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${TAB_VIEWBOX} ${TAB_VIEWBOX}`} fill="none">
      <Path
        d="M2.92 7.58v10.09h14.66V7.58 M7.5 17.67v-6.42H13v6.42 M2 7.58h16.5L16.67 3H3.83Z"
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, TAB_VIEWBOX)}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
