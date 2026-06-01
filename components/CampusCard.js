import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import RemoteImage from "./RemoteImage";

const CampusCard = ({ title, description, address, focus = [], color = "#7aaa25", image, onPress }) => (
  <View style={styles.card}>
    <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
    <View style={styles.body}>
      <View style={[styles.colorLine, { backgroundColor: color }]} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.description} numberOfLines={3}>{description}</Text>
      <View style={styles.tags}>
        {focus.map((item) => (
          <Text key={item} style={styles.tag}>{item}</Text>
        ))}
      </View>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]} onPress={onPress}>
        <Text style={styles.buttonText}>Bekijk campus</Text>
      </Pressable>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  pressed: { opacity: 0.78 },
  image: {
    width: "100%",
    height: 210,
  },
  imageFallback: {
    backgroundColor: "#e8f2d8",
  },
  body: {
    padding: 16,
  },
  colorLine: {
    borderRadius: 999,
    height: 5,
    width: 64,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1f2933",
  },
  address: {
    color: "#52616b",
    fontSize: 15,
    marginTop: 4,
  },
  description: {
    color: "#303841",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  tag: {
    backgroundColor: "#eef6df",
    borderRadius: 999,
    color: "#456a12",
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#7aaa25",
    borderRadius: 6,
    marginTop: 14,
    paddingVertical: 11,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
});

export default CampusCard;
