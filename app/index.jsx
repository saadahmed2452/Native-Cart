import {  StyleSheet } from "react-native";
import ProductList from "./components/productList";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ Correct import


export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ProductList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 10 },
});
