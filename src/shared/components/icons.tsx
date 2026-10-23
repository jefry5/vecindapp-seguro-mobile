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
