import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Composer() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=32" }}
          style={styles.avatar}
        />
        <TouchableOpacity activeOpacity={0.8} style={styles.inputFake}>
          <Text style={styles.placeholder}>What’s on your mind?</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="image" size={24} color="#45BD62" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E4E6EB",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  inputFake: {
    flex: 1,
    height: 38,
    backgroundColor: "#F0F2F5",
    borderRadius: 20,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  placeholder: { color: "#65676B" },
});
