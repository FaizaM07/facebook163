import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

const stories = [
  {
    type: "create",
    user: "You",
    photo:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Your story",
    avatar: "https://i.pravatar.cc/150?img=32",
    photo:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Shahria Al Amin",
    avatar: "https://i.pravatar.cc/150?img=5",
    photo:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Miraj Mahee",
    avatar: "https://i.pravatar.cc/150?img=15",
    photo:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Sarah Hossain",
    avatar: "https://i.pravatar.cc/150?img=47",
    photo:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Dani rahman",
    avatar: "https://i.pravatar.cc/150?img=44",
    photo:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Emily Cooper",
    avatar: "https://i.pravatar.cc/150?img=33",
    photo:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Harry Potter",
    avatar: "https://i.pravatar.cc/150?img=18",
    photo:
      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Maisha fairooz",
    avatar: "https://i.pravatar.cc/150?img=25",
    photo:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    user: "Nafisa Binte",
    avatar: "https://i.pravatar.cc/150?img=12",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Stories() {
  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10, gap: 10 }}
      >
        {/* Create Story */}
        <View style={[styles.card, styles.createCard]}>
          <ImageBackground
            source={{ uri: stories[0].photo }}
            style={styles.bg}
            imageStyle={{ borderRadius: 12 }}
            resizeMode="cover"
          >
            <View style={styles.createInner}>
              <View style={styles.plus}>
                <Ionicons name="add" size={18} color="#fff" />
              </View>
              <Text style={styles.createText}>Create story</Text>
            </View>
          </ImageBackground>
        </View>

        {/* Other Stories */}
        {stories.slice(1).map((s, idx) => (
          <View key={idx} style={styles.card}>
            <ImageBackground
              source={{ uri: s.photo }}
              style={styles.bg}
              imageStyle={{ borderRadius: 12 }}
            >
              <Image source={{ uri: s.avatar }} style={styles.storyAvatar} />
              <View style={styles.bottomFade} />
              <Text numberOfLines={1} style={styles.userName}>
                {s.user}
              </Text>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const CARD_W = 120;
const CARD_H = 200;

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E4E6EB",
  },
  card: { width: CARD_W, height: CARD_H, borderRadius: 12, overflow: "hidden" },
  createCard: {},
  bg: { flex: 1, justifyContent: "flex-end" },
  createInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  plus: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
  },
  createText: { color: "#fff", fontWeight: "700" },
  storyAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: "#1877F2",
    position: "absolute",
    top: 8,
    left: 8,
  },
  bottomFade: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  userName: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 8,
    color: "#fff",
    fontWeight: "700",
  },
});
