import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CARS, CarListing } from "../data/cars";

export default function DashboardScreen({ onSelectCar }: { onSelectCar: (car: CarListing) => void }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.brand}>22G CAR POINT</Text>
          <Text style={styles.tagline}>Drive Your Dream</Text>
        </View>
        <View style={styles.bellBtn}>
          <Ionicons name="notifications-outline" size={22} color="#092c6c" />
          <View style={styles.bellDot} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Cars Under Your <Text style={{ color: "#1d6fe8" }}>Budget</Text>
      </Text>

      <View style={styles.grid}>
        {CARS.map((car) => (
          <TouchableOpacity key={car.id} style={styles.card} onPress={() => onSelectCar(car)} activeOpacity={0.85}>
            <Image source={car.image} style={styles.carImg} resizeMode="cover" />
            <Text style={styles.carMeta} numberOfLines={1}>{car.name} • {car.year}</Text>
            <View style={styles.pricePill}>
              <Text style={styles.priceText}>{car.budgetLabel}</Text>
              <Ionicons name="chevron-forward" size={16} color="#fff" />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f7ff", paddingHorizontal: 16, paddingTop: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  brand: { fontSize: 22, fontWeight: "800", color: "#092c6c" },
  tagline: { fontSize: 12, color: "#64748b", fontWeight: "500" },
  bellBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  bellDot: { position: "absolute", top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: "#ef4444" },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#092c6c", marginBottom: 14 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#fff", borderRadius: 20, padding: 10, marginBottom: 14, borderWidth: 1, borderColor: "#dbeafe" },
  carImg: { width: "100%", height: 96, borderRadius: 14, marginBottom: 8 },
  carMeta: { fontSize: 11, color: "#64748b", fontWeight: "600", marginBottom: 6 },
  pricePill: { backgroundColor: "#092c6c", borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  priceText: { color: "#fff", fontWeight: "700", fontSize: 14 }
});
