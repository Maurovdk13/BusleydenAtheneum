import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import RemoteImage from "./RemoteImage";

const StudyCard = ({ title, description, focus, campus, level, image }) => (
  <View style={styles.card}>
    <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
    <View style={styles.body}>
      <Text style={styles.eyebrow}>{level}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>{campus}</Text>
      <Text style={styles.description} numberOfLines={3}>{description}</Text>
      <View style={styles.tags}>
        {focus.map((item) => (
          <Text key={item} style={styles.tag}>{item}</Text>
        ))}
      </View>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Bekijk richting</Text>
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
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 170,
  },
  imageFallback: {
    backgroundColor: "#e8f2d8",
  },
  body: {
    padding: 16,
  },
  eyebrow: {
    color: "#7aaa25",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#1f2933",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 6,
  },
  meta: {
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
  pressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
});

export default StudyCard;
