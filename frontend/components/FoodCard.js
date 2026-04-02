import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

// Returns true if any price value in the range string is below 150
const isBudgetMeal = (priceRange) => {
  const numbers = priceRange.match(/\d+/g);
  if (!numbers) return false;
  return numbers.some((n) => parseInt(n) < 150);
};

const FoodCard = ({ item }) => {
  const budget = isBudgetMeal(item.priceRange);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          {budget && <Text style={styles.budgetTag}>Budget Meal 💰</Text>}
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{item.priceRange}</Text>
          <Text style={styles.rating}>⭐ {item.rating}</Text>
        </View>
        <Text style={styles.addedBy}>Added by {item.addedBy}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 180,
    backgroundColor: "#f0f0f0",
  },
  body: {
    padding: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1a1a1a",
    flex: 1,
    marginRight: 8,
  },
  budgetTag: {
    fontSize: 11,
    color: "#fff",
    backgroundColor: "#FF6B35",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: "hidden",
    fontWeight: "600",
  },
  description: {
    fontSize: 13,
    color: "#666",
    marginBottom: 10,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B35",
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  addedBy: {
    fontSize: 11,
    color: "#aaa",
    marginTop: 6,
  },
});

export default FoodCard;
