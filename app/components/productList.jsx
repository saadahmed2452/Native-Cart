import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
  ToastAndroid,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addItem, selectCartItems } from "../redux/cartSlice";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // For cart icon (part of Expo SDK)

export default function ProductList() {
  const dispatch = useDispatch();
  const router = useRouter();
  const cartItems = useSelector(selectCartItems);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addItem(product, 1));
    ToastAndroid.show("Added to cart successfully", ToastAndroid.SHORT);
  };

  const renderHeader = () => (
    <View style={styles.headerRow}>
      <Text style={styles.heading}>Products</Text>

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => router.push("/cart")}
      >
        <Ionicons name="cart-outline" size={24} color="black" />
        {totalCount > 0 && (
          <View style={styles.cartBadge}>
            <Text style={styles.badgeText}>{totalCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={renderHeader}
      stickyHeaderIndices={[0]} // <--- This makes the header sticky
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.product}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <Button title="Add to Cart" onPress={() => handleAddToCart(item)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 16,
  },
  cartButton: {
    position: "relative",
    padding: 4,
  },

  cartBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 18,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff", // Important for sticky header
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    zIndex: 1000,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  product: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "contain",
    marginBottom: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  price: {
    marginBottom: 10,
    fontSize: 14,
    color: "#333",
  },
});
