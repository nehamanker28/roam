import {
  BottomNavigation,
  BrandLockup,
  Button,
  FilterChip,
  Icon,
  IconButton,
  ListingCard,
  PolicyCard,
  ProfileMenu,
  ProfileRow,
  SegmentedControl,
  StatusAlert,
  Stepper,
  TagBadge,
  TextField,
  ThemedText,
  Toggle,
} from "@/components/design-system";
import { useState, type ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const palette = [
  { name: "Primary yellow", color: "bg-brand-yellow" },
  { name: "Lavender", color: "bg-brand-lavender" },
  { name: "Primary text", color: "bg-text-primary" },
  { name: "Secondary text", color: "bg-text-secondary" },
  { name: "Surface white", color: "border border-border bg-surface" },
  { name: "Surface gray", color: "bg-background" },
  { name: "Border gray", color: "bg-border" },
  { name: "Glass blur", color: "border border-border bg-glass" },
] as const;

const navigationItems = [
  { id: "home", label: "Home", icon: "home" },
  { id: "search", label: "Search", icon: "search" },
  { id: "trips", label: "Trips", icon: "calendar" },
  { id: "profile", label: "Profile", icon: "person" },
] as const;

const sectionTitles = [
  "01. Brand",
  "02. Color palette",
  "03. Typography",
  "04. Buttons",
  "05. Input fields",
  "06. Filter chips",
  "07. Listing card",
  "08. Policy card",
  "09. Profile row",
  "10. Bottom navigation",
  "11. Iconography",
  "12. Segmented control",
  "13. Toggles / Steppers",
  "14. Status / Alerts",
  "15. Tags / Badges",
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-4 rounded-md bg-surface p-4">
      <ThemedText variant="body" className="font-bold">
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

export default function Index() {
  const [query, setQuery] = useState("Cabins in California");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("roamstay");
  const [selectedFilter, setSelectedFilter] = useState("Cabins");
  const [selectedCategory, setSelectedCategory] = useState("All stays");
  const [selectedNavigation, setSelectedNavigation] = useState("home");
  const [selectedView, setSelectedView] = useState("list");
  const [toggleEnabled, setToggleEnabled] = useState(true);
  const [guestCount, setGuestCount] = useState(1);
  const [successVisible, setSuccessVisible] = useState(true);
  const [errorVisible, setErrorVisible] = useState(true);
  const [notice, setNotice] = useState("Tap a control to preview its state.");

  return (
    <SafeAreaView className="bg-background" style={{ flex: 1 }}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 px-4 py-4"
        keyboardShouldPersistTaps="handled"
      >
        <Section title={sectionTitles[0]}>
          <BrandLockup />
        </Section>

        <Section title={sectionTitles[1]}>
          <View className="flex-row flex-wrap gap-3">
            {palette.map((swatch) => (
              <View key={swatch.name} className="min-w-40 flex-1 gap-2">
                <View className={`h-12 rounded-sm ${swatch.color}`} />
                <ThemedText variant="caption" className="text-text-primary">
                  {swatch.name}
                </ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <Section title={sectionTitles[2]}>
          <ThemedText variant="display">Find your next stay</ThemedText>
          <ThemedText variant="heading">Modern Cabin with Hot Tub</ThemedText>
          <ThemedText>
            From mountain cabins to oceanfront villas, roam helps you find
            unforgettable stays for every kind of trip.
          </ThemedText>
          <ThemedText variant="caption">Lake Arrowhead, CA</ThemedText>
          <ThemedText variant="button">Book this stay</ThemedText>
        </Section>

        <Section title={sectionTitles[3]}>
          <Button
            label="Book this stay"
            onPress={() => setNotice("Primary action pressed.")}
          >
            <View className="w-full items-center justify-center">
              <ThemedText variant="button" className="px-8 text-center">
                Book this stay
              </ThemedText>
              <View className="absolute right-0">
                <Icon name="arrowRight" />
              </View>
            </View>
          </Button>
          <Button
            label="Continue with Google"
            variant="secondary"
            onPress={() => setNotice("Secondary action pressed.")}
          />
          <View className="flex-row flex-wrap justify-between gap-3">
            <IconButton
              icon="heart"
              label="Save this stay"
              onPress={() => setNotice("Favorite action pressed.")}
            />
            <IconButton
              icon="share"
              label="Share this stay"
              onPress={() => setNotice("Share action pressed.")}
            />
            <IconButton
              icon="search"
              label="Search stays"
              onPress={() => setNotice("Search action pressed.")}
            />
            <IconButton
              icon="bookmark"
              label="Bookmark this stay"
              onPress={() => setNotice("Bookmark action pressed.")}
            />
          </View>
        </Section>

        <Section title={sectionTitles[4]}>
          <TextField
            variant="search"
            value={query}
            onChangeText={setQuery}
            onFilterPress={() => setNotice("Search filters opened.")}
            accessibilityLabel="Search stays"
          />
          <TextField
            variant="form"
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            accessibilityLabel="Your name"
          />
          <TextField
            variant="password"
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            accessibilityLabel="Password"
          />
        </Section>

        <Section title={sectionTitles[5]}>
          <View className="flex-row flex-wrap gap-2">
            {["Cabins", "Under $300", "Pet friendly", "Quiet"].map((filter) => (
              <FilterChip
                key={filter}
                label={filter}
                selected={selectedFilter === filter}
                onPress={() => setSelectedFilter(filter)}
              />
            ))}
          </View>
          <View className="flex-row flex-wrap gap-2">
            {(
              [
                { label: "All stays", icon: "home" },
                { label: "Cabins", icon: "cabin" },
                { label: "Beach", icon: "beach" },
                { label: "City", icon: "city" },
                { label: "Villas", icon: "palm" },
              ] as const
            ).map((category) => (
              <FilterChip
                key={category.label}
                label={category.label}
                icon={category.icon}
                tone="category"
                selected={selectedCategory === category.label}
                onPress={() => setSelectedCategory(category.label)}
              />
            ))}
          </View>
        </Section>

        <Section title={sectionTitles[6]}>
          <ListingCard
            title="Modern Cabin with Hot Tub"
            location="Lake Arrowhead, CA"
            rating="4.9"
            reviewCount={342}
            price="$280"
            amenities={["Hot tub", "Pet friendly"]}
            onPress={() => setNotice("Stay card opened.")}
            onFavoritePress={() => setNotice("Stay saved to favorites.")}
          />
        </Section>

        <Section title={sectionTitles[7]}>
          <PolicyCard
            icon="policy"
            title="Ask about policies"
            description="Cancellation, house rules, pets, check-in and more."
            onPress={() => setNotice("Policy information selected.")}
          />
          <PolicyCard
            icon="document"
            title="Free cancellation"
            description="Full refund up to 7 days before check-in."
            onPress={() => setNotice("Cancellation details selected.")}
          />
        </Section>

        <Section title={sectionTitles[8]}>
          <ProfileMenu>
            <ProfileRow
              icon="person"
              title="Personal info"
              onPress={() => setNotice("Personal info selected.")}
            />
            <ProfileRow
              icon="card"
              title="Payment methods"
              onPress={() => setNotice("Payment methods selected.")}
            />
            <ProfileRow
              icon="suitcase"
              title="Trips"
              onPress={() => setNotice("Trips selected.")}
            />
          </ProfileMenu>
        </Section>

        <Section title={sectionTitles[9]}>
          <BottomNavigation
            items={[...navigationItems]}
            selectedId={selectedNavigation}
            onSelect={setSelectedNavigation}
          />
        </Section>

        <Section title={sectionTitles[10]}>
          <View className="flex-row flex-wrap gap-3">
            {(
              [
                "home",
                "search",
                "heart",
                "calendar",
                "person",
                "settings",
                "pin",
                "sliders",
                "share",
                "bookmark",
              ] as const
            ).map((name) => (
              <View
                key={name}
                accessible
                accessibilityLabel={`${name} icon`}
                className="size-12 items-center justify-center rounded-full border border-border bg-surface"
              >
                <Icon name={name} />
              </View>
            ))}
          </View>
        </Section>

        <Section title={sectionTitles[11]}>
          <SegmentedControl
            options={[
              { id: "list", label: "List", icon: "list" },
              { id: "map", label: "Map", icon: "map" },
            ]}
            selectedId={selectedView}
            onChange={setSelectedView}
          />
        </Section>

        <Section title={sectionTitles[12]}>
          <View className="flex-row flex-wrap items-center justify-between gap-4">
            <Toggle
              label="Notifications"
              value={toggleEnabled}
              onValueChange={setToggleEnabled}
            />
            <Stepper
              label="guest count"
              value={guestCount}
              min={1}
              max={12}
              onValueChange={setGuestCount}
            />
          </View>
        </Section>

        <Section title={sectionTitles[13]}>
          <ThemedText variant="caption">{notice}</ThemedText>
          {successVisible && (
            <StatusAlert
              variant="success"
              message="Account created successfully"
              onDismiss={() => setSuccessVisible(false)}
            />
          )}
          {errorVisible && (
            <StatusAlert
              variant="error"
              message="Something went wrong. Please try again."
              onDismiss={() => setErrorVisible(false)}
            />
          )}
        </Section>

        <Section title={sectionTitles[14]}>
          <View className="flex-row flex-wrap gap-2">
            <TagBadge variant="favorite">Guest favorite</TagBadge>
            <TagBadge variant="new">New</TagBadge>
            <TagBadge variant="discount">20% off</TagBadge>
            <TagBadge variant="superhost">Superhost</TagBadge>
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}
