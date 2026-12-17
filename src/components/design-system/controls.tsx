import {
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { ThemedText } from "./text";

export function Toggle({
  label,
  value,
  onValueChange,
  disabled = false,
  style,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      className={`h-8 w-14 justify-center rounded-full p-1 ${
        value ? "bg-brand-yellow" : "border border-border bg-background"
      }`}
      style={({ pressed }) => [
        { opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <View
        className={`size-6 rounded-full bg-surface ${value ? "self-end" : "self-start"}`}
      />
    </Pressable>
  );
}

export function Stepper({
  label,
  value,
  onValueChange,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  style,
}: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const decrementDisabled = value <= min;
  const incrementDisabled = value >= max;

  return (
    <View
      className="min-h-12 flex-row self-start items-center rounded-full border border-border bg-surface px-1"
      style={style}
    >
      <StepButton
        icon="minus"
        label={`Decrease ${label}`}
        disabled={decrementDisabled}
        onPress={() => onValueChange(Math.max(min, value - 1))}
      />
      <ThemedText
        variant="button"
        className="min-w-8 text-center"
        accessibilityLabel={`${label}: ${value}`}
        accessibilityValue={{ now: value, min, max }}
      >
        {value}
      </ThemedText>
      <StepButton
        icon="plus"
        label={`Increase ${label}`}
        disabled={incrementDisabled}
        onPress={() => onValueChange(Math.min(max, value + 1))}
      />
    </View>
  );
}

function StepButton({
  icon,
  label,
  disabled,
  onPress,
}: {
  icon: IconName;
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className="size-11 items-center justify-center rounded-full"
      style={({ pressed }) => ({
        opacity: disabled ? 0.4 : pressed ? 0.72 : 1,
      })}
    >
      <Icon name={icon} size="sm" />
    </Pressable>
  );
}

type AlertVariant = "success" | "error";

const alertStyles: Record<
  AlertVariant,
  { surface: string; icon: IconName; label: string }
> = {
  success: {
    surface: "bg-success-surface",
    icon: "check",
    label: "Success",
  },
  error: {
    surface: "bg-danger-surface",
    icon: "close",
    label: "Error",
  },
};

export function StatusAlert({
  variant,
  message,
  onDismiss,
  style: containerStyle,
}: {
  variant: AlertVariant;
  message: string;
  onDismiss?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const alertStyle = alertStyles[variant];

  return (
    <View
      accessibilityLiveRegion="polite"
      className={`min-h-14 flex-row items-center gap-3 rounded-md px-4 py-3 ${alertStyle.surface}`}
      style={containerStyle}
    >
      <View
        className={`size-8 items-center justify-center rounded-full ${
          variant === "success" ? "bg-success" : "bg-danger"
        }`}
      >
        <Icon name={alertStyle.icon} size="sm" color="white" />
      </View>
      <ThemedText
        variant="caption"
        className="min-w-0 flex-1 text-text-primary"
        accessibilityLabel={`${alertStyle.label}: ${message}`}
      >
        {message}
      </ThemedText>
      {onDismiss && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss alert"
          onPress={onDismiss}
          className="size-11 items-center justify-center"
          style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}
        >
          <Icon name="close" size="sm" />
        </Pressable>
      )}
    </View>
  );
}
