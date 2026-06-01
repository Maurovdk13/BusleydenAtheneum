import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import RemoteImage from "./RemoteImage";

const ProductCard = ({ title, description, price, category, image, onPress }) => (
  <View style={styles.card}>
    <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
    <View style={styles.body}>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description} numberOfLines={3}>{description}</Text>
      <Text style={styles.price}>EUR {price.toFixed(2)}</Text>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]} onPress={onPress}>
        <Text style={styles.buttonText}>Bekijk product</Text>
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
    height: 220,
  },
  imageFallback: {
    backgroundColor: "#e8f2d8",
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
    fontSize: 22,
    fontWeight: "800",
    marginTop: 8,
    color: "#1f2933",
  },
  description: {
    fontSize: 15,
    color: "#303841",
    lineHeight: 22,
    marginTop: 8,
  },
  price: {
    fontSize: 19,
    marginTop: 12,
    fontWeight: "900",
    color: "#111827",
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

export default ProductCard;
