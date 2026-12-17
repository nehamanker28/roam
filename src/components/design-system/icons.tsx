import { Color } from "expo-router";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Platform, useColorScheme } from "react-native";

const symbolNames = {
  home: { ios: "house.fill", android: "home", web: "home" },
  search: { ios: "magnifyingglass", android: "search", web: "search" },
  heart: { ios: "heart", android: "favorite_border", web: "favorite_border" },
  heartFill: { ios: "heart.fill", android: "favorite", web: "favorite" },
  calendar: { ios: "calendar", android: "calendar_month", web: "calendar_month" },
  person: { ios: "person", android: "person", web: "person" },
  settings: { ios: "gearshape", android: "settings", web: "settings" },
  pin: { ios: "mappin.and.ellipse", android: "location_on", web: "location_on" },
  sliders: { ios: "slider.horizontal.3", android: "tune", web: "tune" },
  share: { ios: "square.and.arrow.up", android: "ios_share", web: "ios_share" },
  bookmark: { ios: "bookmark", android: "bookmark_border", web: "bookmark_border" },
  arrowRight: { ios: "arrow.right", android: "arrow_forward", web: "arrow_forward" },
  chevronRight: { ios: "chevron.right", android: "chevron_right", web: "chevron_right" },
  lock: { ios: "lock", android: "lock", web: "lock" },
  eye: { ios: "eye", android: "visibility", web: "visibility" },
  eyeSlash: { ios: "eye.slash", android: "visibility_off", web: "visibility_off" },
  star: { ios: "star.fill", android: "star", web: "star" },
  cabin: { ios: "house.fill", android: "cabin", web: "cabin" },
  beach: { ios: "water.waves", android: "beach_access", web: "beach_access" },
  city: { ios: "building.2", android: "apartment", web: "apartment" },
  palm: { ios: "sun.max.fill", android: "beach_access", web: "beach_access" },
  list: { ios: "list.bullet", android: "view_list", web: "view_list" },
  map: { ios: "map", android: "map", web: "map" },
  minus: { ios: "minus", android: "remove", web: "remove" },
  plus: { ios: "plus", android: "add", web: "add" },
  check: { ios: "checkmark", android: "check", web: "check" },
  close: { ios: "xmark", android: "close", web: "close" },
  policy: { ios: "text.bubble", android: "sms", web: "sms" },
  document: { ios: "doc.text", android: "description", web: "description" },
  card: { ios: "creditcard", android: "credit_card", web: "credit_card" },
  suitcase: { ios: "suitcase", android: "luggage", web: "luggage" },
} satisfies Record<string, NonNullable<SymbolViewProps["name"]>>;

export type IconName = keyof typeof symbolNames;
const iconSizes = {
  xs: 16,
  sm: 18,
  md: 22,
  lg: 24,
  xl: 48,
} as const;

export function Icon({
  name,
  size = "md",
  color,
  ...props
}: Omit<SymbolViewProps, "name" | "size" | "tintColor"> & {
  name: IconName;
  size?: keyof typeof iconSizes;
  color?: SymbolViewProps["tintColor"];
}) {
  useColorScheme();
  const tintColor =
    color ??
    Platform.select({
      ios: Color.ios.label,
      android: Color.android.dynamic.onSurface,
      default: "black",
    });

  return (
    <SymbolView
      {...props}
      name={symbolNames[name]}
      size={iconSizes[size]}
      tintColor={tintColor}
      weight="medium"
    />
  );
}
