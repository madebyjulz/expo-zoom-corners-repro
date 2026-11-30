import { DefaultTheme, Stack, ThemeProvider } from "expo-router";

// Navigation theme with a transparent background (as in the app where the bug was found).
const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: "transparent" },
};

const detailOptions = {
  headerShown: true,
  headerTransparent: true,
  headerStyle: { backgroundColor: "transparent" },
  title: "",
} as const;

export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "List" }} />
        <Stack.Screen name="detail" options={detailOptions} />
        <Stack.Screen name="detail-no-target" options={detailOptions} />
      </Stack>
    </ThemeProvider>
  );
}
