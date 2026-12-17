import { useState } from "react";
import {
  Pressable,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";

type InputVariant = "search" | "form" | "password";

type TextFieldProps = Omit<
  TextInputProps,
  "secureTextEntry" | "style" | "className"
> & {
  variant?: InputVariant;
  onFilterPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const leadingIcons: Record<InputVariant, IconName> = {
  search: "search",
  form: "person",
  password: "lock",
};

export function TextField({
  variant = "form",
  placeholder,
  accessibilityLabel,
  onFilterPress,
  onFocus,
  onBlur,
  style,
  ...props
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = variant === "password";

  return (
    <View
      className={`min-h-14 flex-row items-center gap-3 rounded-md border px-4 py-3 ${
        focused
          ? "border-brand-lavender bg-accent-lavender-soft"
          : "border-border bg-background"
      }`}
      style={style}
    >
      <Icon name={leadingIcons[variant]} />
      <TextInput
        {...props}
        accessibilityLabel={accessibilityLabel ?? placeholder}
        placeholder={placeholder}
        secureTextEntry={isPassword && !passwordVisible}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        className="min-w-0 flex-1 font-sans text-body text-text-primary placeholder:text-text-secondary"
      />
      {variant === "search" && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Adjust search filters"
          accessibilityState={{ disabled: !onFilterPress }}
          disabled={!onFilterPress}
          onPress={onFilterPress}
          className="size-11 items-center justify-center"
          style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}
        >
          <Icon name="sliders" />
        </Pressable>
      )}
      {isPassword && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={passwordVisible ? "Hide password" : "Show password"}
          accessibilityState={{ selected: passwordVisible }}
          onPress={() => setPasswordVisible((visible) => !visible)}
          className="size-11 items-center justify-center"
          style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}
        >
          <Icon name={passwordVisible ? "eye" : "eyeSlash"} />
        </Pressable>
      )}
    </View>
  );
}
