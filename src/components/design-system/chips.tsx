import {
  Pressable,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { ThemedText } from "./text";

type FilterChipProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  tone?: "filter" | "category";
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function FilterChip({
  label,
  onPress,
  selected = false,
  tone = "filter",
  icon,
  disabled = false,
  style,
}: FilterChipProps) {
  const selectedColor =
    tone === "category" ? "bg-brand-yellow" : "bg-brand-lavender";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-11 flex-row items-center justify-center gap-2 rounded-full border border-border px-4 ${
        selected ? selectedColor : "bg-background"
      }`}
      style={({ pressed }) => [
        { opacity: disabled ? 0.45 : pressed ? 0.72 : 1 },
        style,
      ]}
    >
      {icon && <Icon name={icon} size="sm" />}
      <ThemedText variant="caption" className="text-text-primary">
        {label}
      </ThemedText>
    </Pressable>
  );
}

const badgeVariants = {
  favorite: "bg-accent-yellow-soft",
  new: "bg-accent-green-soft",
  discount: "bg-accent-pink-soft",
  superhost: "bg-accent-blue-soft",
} as const;

export function TagBadge({
  variant,
  children,
  style,
}: ViewProps & {
  variant: keyof typeof badgeVariants;
  children: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      accessibilityRole="text"
      className={`min-h-9 flex-row items-center justify-center gap-2 rounded-full px-4 ${badgeVariants[variant]}`}
      style={style}
    >
      {variant === "favorite" && <Icon name="star" size="xs" />}
      <ThemedText variant="caption" className="text-text-primary">
        {children}
      </ThemedText>
    </View>
  );
}
