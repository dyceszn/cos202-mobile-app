import { useFonts } from "expo-font";
import AppNavigator from "./src/AppNavigator";

export default function App() {
  const [fontsLoaded] = useFonts({
    Comfortaa: require("./assets/fonts/Comfortaa-VariableFont_wght.ttf"),
  });
  if (!fontsLoaded) {
    return null; // or <AppLoading />
  }
  return <AppNavigator />;
}
