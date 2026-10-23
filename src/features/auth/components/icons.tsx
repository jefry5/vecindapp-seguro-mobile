import Svg, { Circle } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
};

const VIEWBOX = 24;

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
