import React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";

const BlogCard = ({ title, description, category, date, image, onPress }) => (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      {image && <Image source={image} style={styles.image} />}
      <View style={styles.body}>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description} numberOfLines={3}>{description}</Text>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.buttonText}>Lees meer</Text>
      </View>
    </Pressable>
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
    height: 190,
  },
  body: {
    padding: 16,
  },
  category: {
    color: "#7aaa25",
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  title: {
    color: "#1f2933",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 8,
  },
  description: {
    fontSize: 15,
    color: "#303841",
    lineHeight: 22,
    marginTop: 8,
  },
  date: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 10,
  },
  buttonText: {
    color: "#7aaa25",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 10,
  },
});

export default BlogCard;
