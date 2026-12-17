import {
  Image,
  Pressable,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon, type IconName } from "./icons";
import { IconButton } from "./button";
import { ThemedText } from "./text";

export function ListingCard({
  title,
  location,
  rating,
  reviewCount,
  price,
  imageSource,
  amenities = [],
  onPress,
  onFavoritePress,
  style,
}: {
  title: string;
  location: string;
  rating: string;
  reviewCount: number;
  price: string;
  imageSource?: ImageSourcePropType;
  amenities?: string[];
  onPress: () => void;
  onFavoritePress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      className="overflow-hidden rounded-lg border border-border bg-surface"
      style={style}
    >
      <View className="relative h-48 bg-accent-lavender-soft">
        {imageSource ? (
          <Image
            source={imageSource}
            resizeMode="cover"
            className="h-full w-full"
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Icon name="cabin" size="xl" />
          </View>
        )}
        <View className="absolute right-3 top-3">
          <IconButton
            icon="heart"
            label={`Save ${title} to favorites`}
            onPress={onFavoritePress}
          />
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${price} per night`}
        onPress={onPress}
        className="gap-2 p-4"
        style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}
      >
        <ThemedText variant="heading">{title}</ThemedText>
        <View className="flex-row items-center gap-2">
          <Icon name="pin" size="xs" />
          <ThemedText variant="caption">{location}</ThemedText>
        </View>
        <View className="flex-row items-center gap-2">
          <Icon name="star" size="xs" />
          <ThemedText variant="caption" className="text-text-primary">
            {rating} ({reviewCount})
          </ThemedText>
        </View>
        {amenities.length > 0 && (
          <View className="flex-row flex-wrap gap-2">
            {amenities.map((amenity) => (
              <View
                key={amenity}
                className="min-h-9 flex-row items-center gap-2 rounded-full bg-background px-3"
              >
                <Icon name="check" size="xs" />
                <ThemedText variant="caption">{amenity}</ThemedText>
              </View>
            ))}
          </View>
        )}
        <ThemedText variant="heading">
          {price}
          <ThemedText variant="caption"> / night</ThemedText>
        </ThemedText>
      </Pressable>
    </View>
  );
}

export function PolicyCard({
  icon,
  title,
  description,
  onPress,
  style,
}: {
  icon: IconName;
  title: string;
  description: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      className="min-h-20 flex-row items-center gap-3 rounded-md bg-accent-lavender-soft p-3"
      style={({ pressed }) => [{ opacity: pressed ? 0.76 : 1 }, style]}
    >
      <View className="size-12 items-center justify-center rounded-md bg-brand-lavender">
        <Icon name={icon} size="lg" />
      </View>
      <View className="min-w-0 flex-1 gap-1">
        <ThemedText variant="caption" className="font-bold text-text-primary">
          {title}
        </ThemedText>
        <ThemedText variant="caption">{description}</ThemedText>
      </View>
      <Icon name="chevronRight" />
    </Pressable>
  );
}
