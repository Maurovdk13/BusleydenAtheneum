import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import ProductDetail from "./screens/ProductDetail";
import BlogDetail from "./screens/BlogDetail";
import CampusDetail from "./screens/CampusDetail";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#7aaa25",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 20,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Busleyden Atheneum",
            headerRight: () => (
              <Ionicons
                name="school"
                size={26}
                color="white"
              />
            ),
          }}
        />

        <Stack.Screen
          name="Details"
          component={ProductDetail}
          options={{
            title: "Productdetail",
          }}
        />

        <Stack.Screen
          name="BlogDetail"
          component={BlogDetail}
          options={{
            title: "Nieuws",
          }}
        />

        <Stack.Screen
          name="CampusDetail"
          component={CampusDetail}
          options={{
            title: "Campus",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
