import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Button,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

import BlogCard from "../components/BlogCard";
import CampusCard from "../components/CampusCard";
import ProductCard from "../components/ProductCard";
import StudyCard from "../components/StudyCard";
import { fetchBusleydenData } from "../services/webflow";

const ALL = "";

const formatDate = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("nl-BE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
};

const includesSearch = (value, query) =>
  value.toLowerCase().includes(query.trim().toLowerCase());

const sortByOption = (items, option) => {
  const sorted = [...items];

  if (option === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (option === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (option === "name-asc") sorted.sort((a, b) => a.title.localeCompare(b.title));
  if (option === "name-desc") sorted.sort((a, b) => b.title.localeCompare(a.title));
  if (option === "date-desc") sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (option === "date-asc") sorted.sort((a, b) => new Date(a.date) - new Date(b.date));

  return sorted;
};

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [news, setNews] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [studies, setStudies] = useState([]);
  const [filters, setFilters] = useState({
    productCategories: [],
    newsCategories: [],
    focusAreas: [],
    campuses: [],
    levels: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [productCategory, setProductCategory] = useState(ALL);
  const [newsCategory, setNewsCategory] = useState(ALL);
  const [focusArea, setFocusArea] = useState(ALL);
  const [studyCampus, setStudyCampus] = useState(ALL);
  const [studyLevel, setStudyLevel] = useState(ALL);
  const [productSort, setProductSort] = useState("name-asc");
  const [newsSort, setNewsSort] = useState("date-desc");
  const [showNews, setShowNews] = useState(true);
  const [showCampuses, setShowCampuses] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchBusleydenData();
        setProducts(data.products);
        setNews(data.news);
        setCampuses(data.campuses);
        setStudies(data.studies);
        setFilters(data.filters);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const resetFilters = () => {
    setSearchQuery("");
    setProductCategory(ALL);
    setNewsCategory(ALL);
    setFocusArea(ALL);
    setStudyCampus(ALL);
    setStudyLevel(ALL);
    setProductSort("name-asc");
    setNewsSort("date-desc");
  };

  const visibleProducts = useMemo(() => {
    const filtered = products.filter(
      (product) =>
        includesSearch(`${product.title} ${product.description}`, searchQuery) &&
        (productCategory === ALL || product.category === productCategory),
    );

    return sortByOption(filtered, productSort);
  }, [products, productCategory, productSort, searchQuery]);

  const visibleNews = useMemo(() => {
    const filtered = news.filter(
      (item) =>
        includesSearch(`${item.title} ${item.intro}`, searchQuery) &&
        (newsCategory === ALL || item.category === newsCategory),
    );

    return sortByOption(filtered, newsSort);
  }, [news, newsCategory, newsSort, searchQuery]);

  const visibleCampuses = useMemo(
    () =>
      campuses.filter(
        (campus) =>
          includesSearch(`${campus.title} ${campus.description} ${campus.address}`, searchQuery) &&
          (focusArea === ALL || campus.focus.includes(focusArea)),
      ),
    [campuses, focusArea, searchQuery],
  );

  const visibleStudies = useMemo(
    () =>
      studies.filter(
        (study) =>
          includesSearch(`${study.title} ${study.description} ${study.campus}`, searchQuery) &&
          (focusArea === ALL || study.focus.includes(focusArea)) &&
          (studyCampus === ALL || study.campus === studyCampus) &&
          (studyLevel === ALL || study.level === studyLevel),
      ),
    [studies, focusArea, searchQuery, studyCampus, studyLevel],
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#7aaa25" size="large" />
        <Text style={styles.loadingText}>Data uit Webflow wordt geladen...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Er ging iets mis</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroKicker}>Een school, acht campussen</Text>
        <Text style={styles.heroTitle}>Busleyden Atheneum</Text>
        <Text style={styles.heroText}>
          Ontdek producten, nieuws, campussen en studierichtingen rechtstreeks uit het Webflow CMS.
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Zoek in producten, nieuws, campussen en studies..."
        placeholderTextColor="#718096"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <View style={styles.resetButton}>
        <Button title="Reset filters" color="#7aaa25" onPress={resetFilters} />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Toon nieuws</Text>
        <Switch value={showNews} onValueChange={setShowNews} />
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Toon campussen</Text>
        <Switch value={showCampuses} onValueChange={setShowCampuses} />
      </View>

      <Text style={styles.sectionTitle}>Producten</Text>
      <PickerBox value={productCategory} onValueChange={setProductCategory}>
        <Picker.Item label="Alle productcategorieën" value={ALL} />
        {filters.productCategories.map((category) => (
          <Picker.Item key={category} label={category} value={category} />
        ))}
      </PickerBox>
      <PickerBox value={productSort} onValueChange={setProductSort}>
        <Picker.Item label="Naam A-Z" value="name-asc" />
        <Picker.Item label="Naam Z-A" value="name-desc" />
        <Picker.Item label="Prijs laag-hoog" value="price-asc" />
        <Picker.Item label="Prijs hoog-laag" value="price-desc" />
      </PickerBox>
      <ResultCount count={visibleProducts.length} />
      {visibleProducts.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onPress={() => navigation.navigate("Details", product)}
        />
      ))}

      {showNews && (
        <>
          <Text style={styles.sectionTitle}>Nieuws</Text>
          <PickerBox value={newsCategory} onValueChange={setNewsCategory}>
            <Picker.Item label="Alle nieuwscategorieën" value={ALL} />
            {filters.newsCategories.map((category) => (
              <Picker.Item key={category} label={category} value={category} />
            ))}
          </PickerBox>
          <PickerBox value={newsSort} onValueChange={setNewsSort}>
            <Picker.Item label="Nieuwste eerst" value="date-desc" />
            <Picker.Item label="Oudste eerst" value="date-asc" />
            <Picker.Item label="Naam A-Z" value="name-asc" />
            <Picker.Item label="Naam Z-A" value="name-desc" />
          </PickerBox>
          <ResultCount count={visibleNews.length} />
          {visibleNews.map((item) => (
            <BlogCard
              key={item.id}
              {...item}
              date={formatDate(item.date)}
              onPress={() =>
                navigation.navigate("BlogDetail", {
                  ...item,
                  date: formatDate(item.date),
                })
              }
            />
          ))}
        </>
      )}

      {showCampuses && (
        <>
          <Text style={styles.sectionTitle}>Campussen</Text>
          <PickerBox value={focusArea} onValueChange={setFocusArea}>
            <Picker.Item label="Alle focusgebieden" value={ALL} />
            {filters.focusAreas.map((focus) => (
              <Picker.Item key={focus} label={focus} value={focus} />
            ))}
          </PickerBox>
          <ResultCount count={visibleCampuses.length} />
          {visibleCampuses.map((campus) => (
            <CampusCard
              key={campus.id}
              {...campus}
              onPress={() => navigation.navigate("CampusDetail", campus)}
            />
          ))}
        </>
      )}

      <Text style={styles.sectionTitle}>Studiezoeker</Text>
      <PickerBox value={studyCampus} onValueChange={setStudyCampus}>
        <Picker.Item label="Alle campussen" value={ALL} />
        {filters.campuses.map((campus) => (
          <Picker.Item key={campus} label={campus} value={campus} />
        ))}
      </PickerBox>
      <PickerBox value={studyLevel} onValueChange={setStudyLevel}>
        <Picker.Item label="Alle graden" value={ALL} />
        {filters.levels.map((level) => (
          <Picker.Item key={level} label={level} value={level} />
        ))}
      </PickerBox>
      <ResultCount count={visibleStudies.length} />
      {visibleStudies.map((study) => (
        <StudyCard key={study.id} {...study} />
      ))}

      <StatusBar style="auto" />
    </ScrollView>
  );
};

const PickerBox = ({ children, value, onValueChange }) => (
  <View style={styles.pickerContainer}>
    <Picker selectedValue={value} onValueChange={onValueChange} style={styles.picker}>
      {children}
    </Picker>
  </View>
);

const ResultCount = ({ count }) => (
  <Text style={styles.resultCount}>
    {count === 0 ? "Geen resultaten gevonden" : `${count} resultaten`}
  </Text>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f8e9",
  },
  content: {
    alignItems: "center",
    padding: 20,
    paddingBottom: 40,
  },
  centered: {
    alignItems: "center",
    backgroundColor: "#f2f8e9",
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  loadingText: {
    color: "#303841",
    fontSize: 16,
    marginTop: 12,
  },
  errorTitle: {
    color: "#9f1239",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 10,
  },
  errorText: {
    color: "#303841",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  hero: {
    width: "100%",
    maxWidth: 430,
    marginTop: 10,
    marginBottom: 18,
  },
  heroKicker: {
    color: "#7aaa25",
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  heroTitle: {
    color: "#1f2933",
    fontSize: 34,
    fontWeight: "900",
    marginTop: 6,
  },
  heroText: {
    color: "#303841",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
  },
  search: {
    width: "100%",
    maxWidth: 430,
    padding: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#7aaa25",
    backgroundColor: "#fff",
    fontSize: 16,
  },
  resetButton: {
    width: "100%",
    maxWidth: 430,
    marginTop: 10,
    marginBottom: 8,
  },
  switchRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    maxWidth: 430,
    width: "100%",
    paddingVertical: 6,
  },
  switchText: {
    color: "#1f2933",
    fontSize: 17,
    fontWeight: "700",
  },
  sectionTitle: {
    alignSelf: "center",
    color: "#1f2933",
    fontSize: 25,
    fontWeight: "900",
    marginTop: 30,
    marginBottom: 12,
    maxWidth: 430,
    width: "100%",
  },
  pickerContainer: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#fff",
    borderColor: "#d6e8bd",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 10,
    overflow: "hidden",
  },
  picker: {
    color: "#1f2933",
  },
  resultCount: {
    color: "#52616b",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 12,
    maxWidth: 430,
    width: "100%",
  },
});

export default HomeScreen;
