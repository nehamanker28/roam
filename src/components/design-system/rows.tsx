import type { ReactNode } from "react";
import {
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { ThemedText } from "./text";

export function ProfileRow({
  icon,
  title,
  onPress,
  style,
}: {
  icon: IconName;
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      className="min-h-14 flex-row items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
      style={({ pressed }) => [{ opacity: pressed ? 0.72 : 1 }, style]}
    >
      <Icon name={icon} />
      <ThemedText variant="caption" className="flex-1 text-text-primary">
        {title}
      </ThemedText>
      <Icon name="chevronRight" size="sm" />
    </Pressable>
  );
}

export function ProfileMenu({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      className="overflow-hidden rounded-md border border-border bg-surface"
      style={style}
    >
      {children}
    </View>
  );
}
