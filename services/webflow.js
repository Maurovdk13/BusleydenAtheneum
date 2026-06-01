const API_BASE_URL = "https://api.webflow.com/v2";

export const WEBFLOW_IDS = {
  site: "6a158801da3643ad92c7dcd9",
  campussen: "6a187e18358e501d523eb1e9",
  focusgebieden: "6a187e35cb0ab38bc245172f",
  nieuws: "6a1c96c031fed60b9bf87f94",
  studiezoekers: "6a1da1faecd59171d4b33c9f",
  productCategories: "6a188ed8669dd17c0802f86e",
};

const NEWS_CATEGORY_NAMES = {
  dc8e4cc903aa208a25e4d8790778bb4b: "Nieuws",
  d85a335b2faac51e4e05bfa63e13fc8e: "Events",
  "805431488bb3812d954d1925194d807d": "Campus",
  a0eb40cfb7e873420a24c8285de33373: "Studies",
};

const LEVEL_NAMES = {
  "49abda7f432b0c7df8ca2070dac33598": "Eerste graad",
  "386f96ec0ab6f7e20415ae6b133d8970": "Tweede graad",
  db6c1e9538c3995fac827c1bbe2fa1d0: "Derde graad",
};

const token = process.env.EXPO_PUBLIC_WEBFLOW_TOKEN;

const stripHtml = (value = "") => value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const euroPrice = (sku) => ((sku?.fieldData?.price?.value || 0) / 100);

const imageSource = (url) => (url ? { uri: url } : null);

const request = async (path) => {
  if (!token) {
    throw new Error("Webflow API token ontbreekt. Zet EXPO_PUBLIC_WEBFLOW_TOKEN in .env.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Webflow gaf status ${response.status}`);
  }

  return response.json();
};

const toNameMap = (items) =>
  items.reduce((map, item) => {
    map[item.id] = item.fieldData?.name || "Onbekend";
    return map;
  }, {});

export const fetchBusleydenData = async () => {
  const [productsData, productCategoriesData, newsData, focusData, campusesData, studiesData] =
    await Promise.all([
      request(`/sites/${WEBFLOW_IDS.site}/products?limit=100`),
      request(`/collections/${WEBFLOW_IDS.productCategories}/items?limit=100`),
      request(`/collections/${WEBFLOW_IDS.nieuws}/items?limit=100`),
      request(`/collections/${WEBFLOW_IDS.focusgebieden}/items?limit=100`),
      request(`/collections/${WEBFLOW_IDS.campussen}/items?limit=100`),
      request(`/collections/${WEBFLOW_IDS.studiezoekers}/items?limit=100`),
    ]);

  const productCategoryMap = toNameMap(productCategoriesData.items || []);
  const focusMap = toNameMap(focusData.items || []);
  const campusMap = toNameMap(campusesData.items || []);

  const products = (productsData.items || []).map((item) => {
    const product = item.product;
    const sku = item.skus?.[0];
    const categoryId = product?.fieldData?.category?.[0] || "";

    return {
      id: product.id,
      title: product.fieldData?.name?.trim() || "Product",
      description: product.fieldData?.description || "",
      category: productCategoryMap[categoryId] || "Andere",
      categoryId,
      price: euroPrice(sku),
      image: imageSource(sku?.fieldData?.["main-image"]?.url),
    };
  });

  const news = (newsData.items || []).map((item) => ({
    id: item.id,
    title: item.fieldData?.name || "Nieuws",
    intro: item.fieldData?.intro || "",
    content: stripHtml(item.fieldData?.inhoud),
    category: NEWS_CATEGORY_NAMES[item.fieldData?.categorie] || "Nieuws",
    categoryId: item.fieldData?.categorie || "",
    date: item.fieldData?.datum || item.createdOn,
    image: imageSource(item.fieldData?.foto?.url),
  }));

  const campuses = (campusesData.items || []).map((item) => {
    const focusIds = item.fieldData?.focusgebieden || [];

    return {
      id: item.id,
      title: item.fieldData?.name || "Campus",
      description: stripHtml(item.fieldData?.beschrijving),
      address: item.fieldData?.adres || "",
      color: item.fieldData?.["knop-kleur"] || "#7aaa25",
      focusIds,
      focus: focusIds.map((id) => focusMap[id]).filter(Boolean),
      image: imageSource(item.fieldData?.afbeelding?.url),
    };
  });

  const studies = (studiesData.items || []).map((item) => {
    const focusIds = item.fieldData?.focusgebied || [];
    const campusId = item.fieldData?.campus || "";

    return {
      id: item.id,
      title: item.fieldData?.name || "Studie",
      description: stripHtml(item.fieldData?.beschrijving),
      focusIds,
      focus: focusIds.map((id) => focusMap[id]).filter(Boolean),
      campusId,
      campus: campusMap[campusId] || "Campus onbekend",
      level: LEVEL_NAMES[item.fieldData?.niveau] || "Alle graden",
      featured: Boolean(item.fieldData?.uitgelicht),
      image: imageSource(item.fieldData?.afbeelding?.url),
    };
  });

  return {
    products,
    news,
    campuses,
    studies,
    filters: {
      productCategories: Object.values(productCategoryMap),
      newsCategories: Object.values(NEWS_CATEGORY_NAMES),
      focusAreas: Object.values(focusMap),
      campuses: Object.values(campusMap),
      levels: Object.values(LEVEL_NAMES),
    },
  };
};

export const stripWebflowHtml = stripHtml;
