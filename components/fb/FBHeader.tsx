import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FBHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>facebook</Text>

      <View style={styles.actions}>
        <IconButton>
          <Ionicons name="add" size={20} />
        </IconButton>
        <IconButton>
          <Ionicons name="search" size={18} />
        </IconButton>
        <IconButton badge={2}>
          <MaterialCommunityIcons name="facebook-messenger" size={18} />
        </IconButton>
      </View>
    </View>
  );
}

function IconButton({
  children,
  badge,
}: {
  children: React.ReactNode;
  badge?: number;
}) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.iconWrap}>
      {children}
      {typeof badge === "number" && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    marginTop : 40,

  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1877F2",
    letterSpacing: -0.5,
  },
  actions: { flexDirection: "row", gap: 8 },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F0F2F5",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#e53935",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
