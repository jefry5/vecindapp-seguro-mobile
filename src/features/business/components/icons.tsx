import Svg, { Circle, Path } from 'react-native-svg';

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

const scaled = (strokeWidth: number, size: number, viewBox: number) =>
  (strokeWidth * viewBox) / size;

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
