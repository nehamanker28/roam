import { Text, View, type TextProps } from "react-native";

const textStyles = {
  display: "font-sans text-display font-extrabold leading-none text-text-primary",
  heading: "font-sans text-heading font-bold leading-tight text-text-primary",
  body: "font-sans text-body leading-normal text-text-primary",
  caption: "font-sans text-caption leading-normal text-text-secondary",
  button: "font-sans text-button font-bold leading-tight text-text-primary",
} as const;

export type TextVariant = keyof typeof textStyles;

export function ThemedText({
  variant = "body",
  className,
  ...props
}: TextProps & { variant?: TextVariant; className?: string }) {
  return (
    <Text
      {...props}
      className={`${textStyles[variant]} ${className ?? ""}`}
    />
  );
}

export function BrandLockup({
  tagline = "Find unforgettable stays for every kind of trip.",
}: {
  tagline?: string;
}) {
  return (
    <View className="gap-1">
      <ThemedText
        variant="display"
        accessibilityRole="header"
        className="text-wordmark tracking-wordmark"
      >
        roam
      </ThemedText>
      <ThemedText className="max-w-80 text-tagline text-text-secondary">
        {tagline}
      </ThemedText>
    </View>
  );
}

