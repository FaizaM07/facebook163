import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function BottomNav() {
  return (
    <View style={styles.wrap}>
      <Tab icon={<Ionicons name="home" size={22} />} active />
      <Tab icon={<Ionicons name="tv-outline" size={22} />} />
      <Tab icon={<Ionicons name="people-outline" size={22} />} />
      <Tab icon={<MaterialCommunityIcons name="storefront-outline" size={22} />} />
      <Tab icon={<Ionicons name="notifications-outline" size={22} />} badge={1} />
      <Tab icon={<Ionicons name="menu" size={22} />} />
    </View>
  );
}

function Tab({
  icon,
  active,
  badge,
}: {
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
}) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.tab}>
      <View style={[styles.icon, active && styles.active]}>
        {icon}
        {typeof badge === "number" && (
          <View style={styles.badge}>
            <View />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 58,
    backgroundColor: "#fff",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E4E6EB",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center" },
  icon: { alignItems: "center", justifyContent: "center" },
  active: { borderBottomWidth: 2, borderBottomColor: "#1877F2", paddingBottom: 4 },
  badge: {
    position: "absolute",
    top: -2,
    right: -12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#e53935",
  },
});
