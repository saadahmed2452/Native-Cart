import { Button, Image, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
    removeItem,
    selectCartItems,
    selectTotalPrice,
    updateQuantity,
} from "./redux/cartSlice";


export default function Cart() {
  const cartItems = useSelector(selectCartItems);
  const totalPrice = useSelector(selectTotalPrice);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  if (cartItems.length === 0) {
    return <Text style={styles.emptyText}>Your cart is empty</Text>;
  }

  return (
    <View style={{padding:10}} >
      {cartItems.map((item) => (
        <View key={item.id} style={styles.cartItem}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.itemInfo}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>
              ${item.price.toFixed(2)} x {item.quantity}
            </Text>
            <View style={styles.actions}>
              <Button
                title="−"
                onPress={() =>
                  item.quantity > 1
                    ? handleUpdateQuantity(item.id, item.quantity - 1)
                    : handleRemove(item.id)
                }
              />
              <Button
                title="+"
                onPress={() =>
                  handleUpdateQuantity(item.id, item.quantity + 1)
                }
              />
              <Button title="Remove" onPress={() => handleRemove(item.id)} />
            </View>
          </View>
        </View>
      ))}
      <Text style={styles.total}>Total Price: ${totalPrice.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartItem: {
    flexDirection: "row",
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 12,
    resizeMode: "contain",
  },
  itemInfo: {
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    // padding:10
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    textAlign: "right",
    padding:15
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 32,
    color: "#666",
  },
});
