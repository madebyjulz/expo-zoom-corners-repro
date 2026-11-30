import { Link } from "expo-router";
import type { ReactNode } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const placeholder = require("../../assets/placeholder.png");

export function DetailContent({ withTarget }: { withTarget: boolean }) {
  const image: ReactNode = (
    <View collapsable={false} style={styles.imageWrap}>
      <Image source={placeholder} style={styles.image} />
    </View>
  );

  return (
    <ScrollView
      style={styles.screen}
      contentInsetAdjustmentBehavior="never"
      bounces={false}
    >
      {/* Dark full-bleed backdrop, extends under the status bar / transparent header */}
      <View style={styles.backdrop}>
        {withTarget ? <Link.AppleZoomTarget>{image}</Link.AppleZoomTarget> : image}
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Detail screen</Text>
        <Text style={styles.text}>
          Watch the top corners while the zoom transition finishes. The screen
          reaches full size but stays rounded (~50pt radius) for ~0.5s, showing
          the light list screen through the corners, then snaps square.
        </Text>
        {Array.from({ length: 6 }, (_, i) => (
          <View key={i} style={styles.row} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f4f1ec" },
  backdrop: {
    backgroundColor: "#2a2118",
    paddingTop: 120,
    paddingBottom: 40,
    alignItems: "center",
  },
  imageWrap: { width: 240, height: 240, borderRadius: 12, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  body: { padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: "700", color: "#1c1c1e" },
  text: { fontSize: 16, lineHeight: 22, color: "#3a3a3c" },
  row: { height: 56, borderRadius: 12, backgroundColor: "#ffffff" },
});
