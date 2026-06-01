import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import RemoteImage from "../components/RemoteImage";

const CampusDetail = ({ route }) => {
  const { title, description, image, address, focus = [], color = "#7aaa25" } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <RemoteImage source={image} style={styles.image} fallbackStyle={styles.imageFallback} />
      <View style={[styles.colorLine, { backgroundColor: color }]} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{address}</Text>
      <View style={styles.tags}>
        {focus.map((item) => (
          <Text key={item} style={styles.tag}>{item}</Text>
        ))}
      </View>
      <Text style={styles.body}>{description}</Text>

      <Text style={styles.sectionTitle}>Waarom kiezen voor deze campus?</Text>
      <Text style={styles.benefits}>
        Moderne leslokalen{"\n"}
        Praktijkgerichte opleidingen{"\n"}
        Ervaren leerkrachten{"\n"}
        Persoonlijke begeleiding
      </Text>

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
    paddingBottom: 36,
  },
  image: {
    alignSelf: "center",
    width: 350,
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
  colorLine: {
    borderRadius: 999,
    height: 6,
    marginLeft: 25,
    marginTop: 22,
    width: 72,
  },
  title: {
    color: "#1f2933",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 16,
    marginLeft: 25,
    marginBottom: 8,
  },
  subtitle: {
    color: "#52616b",
    fontSize: 17,
    marginBottom: 14,
    marginHorizontal: 25,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginHorizontal: 25,
    marginBottom: 18,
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
  body: {
    fontSize: 17,
    lineHeight: 26,
    marginBottom: 20,
    marginHorizontal: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginTop: 15,
    marginBottom: 10,
    marginHorizontal: 25,
  },
  benefits: {
    fontSize: 17,
    lineHeight: 30,
    marginHorizontal: 25,
    marginBottom: 40,
    padding: 15,
    backgroundColor: "#e8f2d8",
    borderRadius: 8,
  },
});

export default CampusDetail;
