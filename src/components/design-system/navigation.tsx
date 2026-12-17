import { GlassView } from "expo-glass-effect";
import {
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { ThemedText } from "./text";

export type NavigationItem = {
  id: string;
  label: string;
  icon: IconName;
};

export function BottomNavigation({
  items,
  selectedId,
  onSelect,
  style,
}: {
  items: NavigationItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      className="relative overflow-hidden rounded-full border border-surface/80 bg-glass p-2"
      style={style}
    >
      <GlassView
        pointerEvents="none"
        glassEffectStyle="clear"
        style={StyleSheet.absoluteFill}
      />
      <View className="flex-row items-center justify-between gap-1">
        {items.map((item) => {
          const selected = item.id === selectedId;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected }}
              onPress={() => onSelect(item.id)}
              className={`min-h-14 min-w-14 flex-1 items-center justify-center gap-1 rounded-full px-3 ${
                selected ? "bg-brand-yellow" : "bg-transparent"
              }`}
              style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}
            >
              <Icon name={item.icon} />
              <ThemedText
                variant="caption"
                className="text-center text-text-primary"
              >
                {item.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function SegmentedControl({
  options,
  selectedId,
  onChange,
  style,
}: {
  options: NavigationItem[];
  selectedId: string;
  onChange: (id: string) => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      accessibilityRole="tablist"
      className="flex-row rounded-full border border-border bg-background p-1"
      style={style}
    >
      {options.map((option) => {
        const selected = option.id === selectedId;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{ selected }}
            onPress={() => onChange(option.id)}
            className={`min-h-11 flex-1 flex-row items-center justify-center gap-2 rounded-full px-4 ${
              selected ? "bg-text-primary" : "bg-transparent"
            }`}
            style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}
          >
            <Icon name={option.icon} size="sm" />
            <ThemedText
              variant="caption"
              className={selected ? "text-surface" : "text-text-primary"}
            >
              {option.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}
