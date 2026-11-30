import { Link } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const placeholder = require("../../assets/placeholder.png");

function ZoomCard({ href, label }: { href: "/detail" | "/detail-no-target"; label: string }) {
  return (
    <Link href={href} asChild>
      <Link.Trigger>
        <Pressable style={styles.card}>
          <Link.AppleZoom>
            <View collapsable={false} style={styles.imageWrap}>
              <Image source={placeholder} style={styles.image} />
            </View>
          </Link.AppleZoom>
          <Text style={styles.cardTitle}>{label}</Text>
        </Pressable>
      </Link.Trigger>
    </Link>
  );
}

export default function ListScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <ZoomCard href="/detail" label="Tap me (with Link.AppleZoomTarget)" />
      <ZoomCard href="/detail-no-target" label="Variant: without Link.AppleZoomTarget" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f4f1ec" },
  content: { padding: 20, gap: 20 },
  card: { backgroundColor: "#ffffff", borderRadius: 16, padding: 12, gap: 10 },
  imageWrap: { width: 160, height: 160, borderRadius: 12, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#1c1c1e" },
});
