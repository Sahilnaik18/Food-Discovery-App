import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { addFood } from "../services/api";

const Field = ({ label, required, children }) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.label}>
      {label} {required && <Text style={styles.required}>*</Text>}
    </Text>
    {children}
  </View>
);

const AddFoodScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    priceRange: "",
    rating: "",
    image: "",
    latitude: "",
    longitude: "",
    addedBy: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async () => {
    const { name, description, priceRange, rating, latitude, longitude, addedBy } = form;

    if (!name || !description || !priceRange || !rating || !latitude || !longitude || !addedBy) {
      Alert.alert("Missing Fields", "Please fill in all required fields.");
      return;
    }

    const ratingNum = parseFloat(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      Alert.alert("Invalid Rating", "Rating must be a number between 1 and 5.");
      return;
    }

    setSubmitting(true);
    try {
      await addFood({
        ...form,
        rating: ratingNum,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      });
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", err?.response?.data?.error || "Failed to add food spot. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Field label="Spot Name" required>
          <TextInput style={styles.input} placeholder="e.g. Ramesh Dosa Corner" value={form.name} onChangeText={set("name")} />
        </Field>

        <Field label="Description" required>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="What makes this place special?"
            value={form.description}
            onChangeText={set("description")}
            multiline
            numberOfLines={3}
          />
        </Field>

        <Field label="Price Range" required>
          <TextInput style={styles.input} placeholder="e.g. ₹50-₹120" value={form.priceRange} onChangeText={set("priceRange")} />
        </Field>

        <Field label="Rating (1-5)" required>
          <TextInput style={styles.input} placeholder="e.g. 4.5" value={form.rating} onChangeText={set("rating")} keyboardType="decimal-pad" />
        </Field>

        <Field label="Image URL">
          <TextInput style={styles.input} placeholder="https://..." value={form.image} onChangeText={set("image")} autoCapitalize="none" keyboardType="url" />
        </Field>

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Field label="Latitude" required>
              <TextInput style={styles.input} placeholder="e.g. 12.9716" value={form.latitude} onChangeText={set("latitude")} keyboardType="decimal-pad" />
            </Field>
          </View>
          <View style={{ flex: 1 }}>
            <Field label="Longitude" required>
              <TextInput style={styles.input} placeholder="e.g. 77.5946" value={form.longitude} onChangeText={set("longitude")} keyboardType="decimal-pad" />
            </Field>
          </View>
        </View>

        <Field label="Added By" required>
          <TextInput style={styles.input} placeholder="Your name" value={form.addedBy} onChangeText={set("addedBy")} />
        </Field>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={submitting} activeOpacity={0.85}>
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Add Food Spot 🍽️</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 6,
  },
  required: {
    color: "#FF6B35",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: "#1a1a1a",
    borderWidth: 1,
    borderColor: "#e8e8e8",
  },
  textarea: {
    height: 80,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
  },
  submitBtn: {
    backgroundColor: "#FF6B35",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default AddFoodScreen;
