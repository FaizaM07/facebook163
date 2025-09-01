import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
    Image,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type User = { name: string; avatar: string; subtitle?: string };
type Stats = { likes: number; comments: number; shares: number };

export default function PostCard({
  user,
  time,
  privacy,
  text,
  images,
  stats,
  location,
}: {
  user: User;
  time: string;
  privacy: "Public" | "Friends" | "Only me" | string;
  text?: string;
  images?: string[];
  stats: Stats;
  location?: string;
}) {
  return (
    <View style={styles.card}>
  
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{user.name}</Text>
          <View style={styles.metaRow}>
            {user.subtitle ? (
              <Text style={styles.subtitle}>{user.subtitle} · </Text>
            ) : null}
            <Text style={styles.metaText}>{time} · </Text>
            <Ionicons
              name={
                privacy === "Public"
                  ? "earth"
                  : privacy === "Friends"
                  ? "people"
                  : "lock-closed"
              }
              size={12}
              color="#65676B"
            />
          </View>
          {location ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Ionicons name="location" size={12} color="#65676B" />
              <Text style={styles.location}>{location}</Text>
            </View>
          ) : null}
        </View>

        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#050505" />
        </TouchableOpacity>
      </View>

    
      {text ? <Text style={styles.text}>{text}</Text> : null}

  
      {images && images.length > 0 ? (
        images.length === 1 ? (
          <Image
            source={{ uri: images[0] }}
            style={styles.singleImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.grid}>
            {images.slice(0, 3).map((uri, idx) =>
              idx === 0 ? (
                <ImageBackground
                  key={idx}
                  source={{ uri }}
                  style={styles.gridBig}
                />
              ) : (
                <Image key={idx} source={{ uri }} style={styles.gridSmall} />
              )
            )}
          </View>
        )
      ) : null}

   
      <View style={styles.counters}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <View style={styles.likeDot}>
            <Ionicons name="thumbs-up" size={10} color="#fff" />
          </View>
          <Text style={styles.counterText}>{stats.likes}</Text>
        </View>
        <Text style={styles.counterText}>
          {stats.comments} Comments · {stats.shares} Shares
        </Text>
      </View>

      <View style={styles.divider} />

   
      <View style={styles.actions}>
        <Action icon={<Ionicons name="thumbs-up-outline" size={18} />} text="Like" />
        <Action icon={<Ionicons name="chatbubble-outline" size={18} />} text="Comment" />
        <Action icon={<MaterialCommunityIcons name="share-outline" size={20} />} text="Share" />
      </View>
    </View>
  );
}

function Action({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.actionBtn}>
      {icon}
      <Text style={styles.actionText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginTop: 8,
    paddingBottom: 8,
  },
  header: {
    paddingHorizontal: 12,
    paddingTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  name: { fontWeight: "700", fontSize: 15, color: "#050505" },
  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  subtitle: { color: "#65676B", fontSize: 12 },
  metaText: { color: "#65676B", fontSize: 12 },
  location: { color: "#65676B", fontSize: 12 },
  text: { paddingHorizontal: 12, paddingVertical: 8, fontSize: 15, lineHeight: 21 },
  singleImage: { width: "100%", height: 260, backgroundColor: "#ddd" },
  grid: { width: "100%", height: 260, flexDirection: "row", gap: 2 },
  gridBig: { flex: 2, marginRight: 2 },
  gridSmall: { flex: 1, height: "100%" },
  counters: {
    paddingHorizontal: 12,
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  likeDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
  },
  counterText: { color: "#65676B", fontSize: 12 },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E4E6EB",
    marginVertical: 8,
    marginHorizontal: 12,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    flex: 1,
    justifyContent: "center",
    borderRadius: 8,
  },
  actionText: { fontWeight: "600", color: "#65676B" },
});
