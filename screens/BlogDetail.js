import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text } from "react-native";

import RemoteImage from "../components/RemoteImage";

const BlogDetail = ({ route }) => {
  const { title, intro, image, content, category, date } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.subtitle}>{intro}</Text>
      <Text style={styles.body}>{content}</Text>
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
    width: 320,
    height: 250,
    borderRadius: 8,
    marginTop: 24,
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
    marginBottom: 8,
    paddingHorizontal: 24,
    textAlign: "center",
  },
  date: {
    color: "#6b7280",
    fontSize: 14,
    marginBottom: 16,
  },
  subtitle: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 26,
    marginBottom: 20,
    marginHorizontal: 25,
  },
  body: {
    textAlign: "left",
    fontSize: 17,
    lineHeight: 26,
    marginBottom: 20,
    marginHorizontal: 25,
  },
});

export default BlogDetail;
