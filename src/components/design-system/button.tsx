import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { ThemedText } from "./text";

const buttonVariants = {
  primary: "bg-brand-yellow",
  secondary: "border border-border bg-surface",
} as const;

const buttonSizes = {
  sm: "min-h-11 px-4 py-2",
  md: "min-h-12 px-5 py-3",
  lg: "min-h-14 px-6 py-4",
} as const;

type ButtonProps = Omit<
  PressableProps,
  "children" | "style" | "className" | "onPress"
> & {
  label: string;
  onPress: () => void;
  children?: ReactNode;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  style,
  onPress,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      className={`items-center justify-center rounded-full ${buttonVariants[variant]} ${buttonSizes[size]}`}
      style={({ pressed }) => [
        { opacity: isDisabled ? 0.5 : pressed ? 0.78 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator className="text-text-primary" />
      ) : (
        children ?? <ThemedText variant="button">{label}</ThemedText>
      )}
    </Pressable>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  disabled = false,
  style,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className="size-12 items-center justify-center rounded-full border border-border bg-surface"
      style={({ pressed }) => [
        { opacity: disabled ? 0.45 : pressed ? 0.72 : 1 },
        style,
      ]}
    >
      <Icon name={icon} />
    </Pressable>
  );
}
