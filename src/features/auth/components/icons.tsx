import Svg, { Circle, Path } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
};

const VIEWBOX = 24;

export function StoreIcon({ color, size }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
      <Path
        d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5 M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244 M4 12.05V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.05"
        fill="none"
        stroke={color}
        strokeWidth={(2 * VIEWBOX) / size}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// Figma dibuja la marca y el emblema con los glifos «◉» y «◎»; aquí se trazan como círculos.
export function BrandMarkIcon({ color, size }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
      <Circle cx={12} cy={12} r={10} fill="none" stroke={color} strokeWidth={2} />
      <Circle cx={12} cy={12} r={6} fill={color} />
    </Svg>
  );
}

export function EmblemIcon({ color, size }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
      <Circle cx={12} cy={12} r={11} fill="none" stroke={color} strokeWidth={1.4} />
      <Circle cx={12} cy={12} r={7} fill="none" stroke={color} strokeWidth={1.4} />
    </Svg>
  );
}
