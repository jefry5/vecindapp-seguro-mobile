import Svg, { Path } from 'react-native-svg';

type IconProps = {
  color: string;
  size: number;
  strokeWidth: number;
};

const TAB_VIEWBOX = 22;
const ARROW_VIEWBOX = 24;

const scaled = (strokeWidth: number, size: number, viewBox: number) =>
  (strokeWidth * viewBox) / size;

function TabIcon({ d, color, size, strokeWidth }: IconProps & { d: string }) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${TAB_VIEWBOX} ${TAB_VIEWBOX}`} fill="none">
      <Path
        d={d}
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, TAB_VIEWBOX)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IncidentsTabIcon(props: IconProps) {
  return (
    <TabIcon
      {...props}
      d="M6.41667 3.66667H15.5833C16.5959 3.66667 17.4167 4.48748 17.4167 5.5V17.4167C17.4167 18.4292 16.5959 19.25 15.5833 19.25H6.41667C5.40414 19.25 4.58333 18.4292 4.58333 17.4167V5.5C4.58333 4.48748 5.40414 3.66667 6.41667 3.66667Z M8.25 3.66667V1.83333H13.75V3.66667M8.25 8.25H13.75M8.25 11.9167H13.75M8.25 15.5833H11"
    />
  );
}

export function HistoryTabIcon(props: IconProps) {
  return (
    <TabIcon
      {...props}
      d="M2.75 11C2.74828 12.8893 3.39506 14.7219 4.58226 16.1916C5.76945 17.6613 7.42511 18.679 9.27253 19.0746C11.1199 19.4702 13.0472 19.2198 14.7321 18.3651C16.417 17.5104 17.7576 16.1033 18.5296 14.379C19.3017 12.6547 19.4586 10.7176 18.974 8.89149C18.4894 7.06539 17.3928 5.46095 15.8673 4.34631C14.3418 3.23166 12.48 2.67437 10.593 2.76757C8.70604 2.86076 6.9082 3.5988 5.5 4.85833L2.75 7.33333M7.33333 7.33333H2.75V2.75M11 6.41667V11L13.75 12.8333"
    />
  );
}

export function AccountTabIcon(props: IconProps) {
  return (
    <TabIcon
      {...props}
      d="M14.6667 7.33333C14.6667 9.35838 13.025 11 11 11C8.97496 11 7.33333 9.35838 7.33333 7.33333C7.33333 5.30829 8.97496 3.66667 11 3.66667C13.025 3.66667 14.6667 5.30829 14.6667 7.33333Z M4.58333 19.25V17.4167C4.58333 15.7149 5.25937 14.0828 6.46273 12.8794C7.66609 11.676 9.29819 11 11 11C12.7018 11 14.3339 11.676 15.5373 12.8794C16.7406 14.0828 17.4167 15.7149 17.4167 17.4167V19.25"
    />
  );
}

export function ArrowRightIcon({ color, size, strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${ARROW_VIEWBOX} ${ARROW_VIEWBOX}`} fill="none">
      <Path
        d="M5 12H19M13 18L19 12L13 6"
        stroke={color}
        strokeWidth={scaled(strokeWidth, size, ARROW_VIEWBOX)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const EYE_VIEWBOX = 18;

export function EyeIcon({ color, size, strokeWidth }: IconProps) {
  const stroke = scaled(strokeWidth, size, EYE_VIEWBOX);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${EYE_VIEWBOX} ${EYE_VIEWBOX}`} fill="none">
      <Path
        d="M1.5 9C1.5 9 4.125 3.75 9 3.75C13.875 3.75 16.5 9 16.5 9C16.5 9 13.875 14.25 9 14.25C4.125 14.25 1.5 9 1.5 9Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinejoin="round"
      />
      <Path
        d="M11.25 9C11.25 10.2426 10.2426 11.25 9 11.25C7.75736 11.25 6.75 10.2426 6.75 9C6.75 7.75736 7.75736 6.75 9 6.75C10.2426 6.75 11.25 7.75736 11.25 9Z"
        stroke={color}
        strokeWidth={stroke}
      />
    </Svg>
  );
}
