import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getAllFoods } from "../services/api";
import FoodCard from "../components/FoodCard";

const HomeScreen = ({ navigation }) => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFoods = async () => {
    try {
      setError(null);
      const res = await getAllFoods();
      setFoods(res.data);
    } catch (err) {
      setError("Could not load food spots. Is the server running?");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Refresh list every time screen comes into focus
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchFoods();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchFoods();
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Finding local gems...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchFoods}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FoodCard item={item} />}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FF6B35"]} />}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No food spots yet.{"\n"}Be the first to add one! 🍽️</Text>
          </View>
        }
        ListHeaderComponent={
          <Text style={styles.subtitle}>{foods.length} local gem{foods.length !== 1 ? "s" : ""} found</Text>
        }
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddFood")}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+ Add Spot</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  list: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  subtitle: {
    fontSize: 13,
    color: "#999",
    marginHorizontal: 16,
    marginBottom: 4,
    marginTop: 4,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#999",
    fontSize: 14,
  },
  errorText: {
    color: "#e74c3c",
    textAlign: "center",
    fontSize: 14,
    marginBottom: 16,
  },
  retryBtn: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  retryText: {
    color: "#fff",
    fontWeight: "600",
  },
  emptyText: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 15,
    lineHeight: 24,
  },
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    backgroundColor: "#FF6B35",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 30,
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});

export default HomeScreen;
