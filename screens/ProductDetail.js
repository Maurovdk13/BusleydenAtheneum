import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useState } from "react";

import RemoteImage from "../components/RemoteImage";

const ProductDetail = ({ route }) => {
  const { title, description, price, image, category } = route.params;
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => setQuantity(Math.max(1, quantity - 1));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{description}</Text>

      <View style={styles.divider} />
      <Text style={styles.price}>EUR {price.toFixed(2)}</Text>
      <View style={styles.divider} />

      <View style={styles.quantityContainer}>
        <TouchableOpacity style={styles.button} onPress={decreaseQuantity}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantityText}>{quantity}</Text>
        <TouchableOpacity style={styles.button} onPress={increaseQuantity}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>TOTAAL</Text>
        <Text style={styles.totalPrice}>EUR {(price * quantity).toFixed(2)}</Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f8e9",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 36,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 8,
    marginTop: 34,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  imageFallback: {
    backgroundColor: "#e8f2d8",
  },
  category: {
    color: "#7aaa25",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 20,
    textTransform: "uppercase",
  },
  title: {
    color: "#1f2933",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 8,
    paddingHorizontal: 24,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginTop: 16,
    marginHorizontal: 24,
    fontSize: 16,
    lineHeight: 24,
  },
  price: {
    fontWeight: "800",
    fontSize: 21,
  },
  button: {
    backgroundColor: "#7aaa25",
    borderRadius: 6,
    minWidth: 44,
    padding: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  quantityText: {
    fontSize: 20,
    fontWeight: "800",
    marginHorizontal: 18,
  },
  divider: {
    width: "80%",
    height: 1,
    backgroundColor: "#c8d8b2",
    marginVertical: 20,
  },
  totalBox: {
    backgroundColor: "#fff",
    width: "85%",
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  totalLabel: {
    fontSize: 16,
    color: "#52616b",
    marginBottom: 5,
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: "900",
  },
});

export default ProductDetail;
