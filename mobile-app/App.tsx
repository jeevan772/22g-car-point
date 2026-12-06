import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import DashboardScreen from "./src/screens/DashboardScreen";
import CarDetailsScreen from "./src/screens/CarDetailsScreen";
import { CarListing } from "./src/data/cars";

export default function App() {
  const [tab, setTab] = useState<"dashboard" | "support" | "location">("dashboard");
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f7ff" }}>
        <StatusBar style="dark" />
        <View style={{ flex: 1 }}>
          {selectedCar ? (
            <CarDetailsScreen car={selectedCar} onBack={() => setSelectedCar(null)} />
          ) : tab === "dashboard" ? (
            <DashboardScreen onSelectCar={setSelectedCar} />
          ) : tab === "support" ? (
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>Contact & Support</Text>
              <Text style={styles.infoSub}>22G CAR POINT Helpline: +91 98765 43210</Text>
              <Text style={styles.infoSub}>Email: support@22gcarpoint.in</Text>
            </View>
          ) : (
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>22G CAR POINT Location</Text>
              <Text style={styles.infoSub}>GT Road, Near Bus Stand, Punjab, India</Text>
              <Text style={styles.infoSub}>Open Daily: 9:30 AM – 7:30 PM</Text>
            </View>
          )}
        </View>

        {!selectedCar && (
          <View style={styles.bottomBar}>
            <TouchableOpacity style={[styles.tabBtn, tab === "dashboard" && styles.tabActive]} onPress={() => setTab("dashboard")}>
              <Ionicons name="home" size={18} color={tab === "dashboard" ? "#fff" : "#475569"} />
              <Text style={[styles.tabText, tab === "dashboard" && { color: "#fff" }]}>Dashboard</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabBtn, tab === "support" && styles.tabActive]} onPress={() => setTab("support")}>
              <Ionicons name="headset" size={18} color={tab === "support" ? "#fff" : "#475569"} />
              <Text style={[styles.tabText, tab === "support" && { color: "#fff" }]}>Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabBtn, tab === "location" && styles.tabActive]} onPress={() => setTab("location")}>
              <Ionicons name="location" size={18} color={tab === "location" ? "#fff" : "#475569"} />
              <Text style={[styles.tabText, tab === "location" && { color: "#fff" }]}>Location</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  bottomBar: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#fff", paddingVertical: 8, borderTopWidth: 1, borderColor: "#dbeafe" },
  tabBtn: { alignItems: "center", paddingHorizontal: 16, paddingVertical: 6, borderRadius: 999 },
  tabActive: { backgroundColor: "#092c6c" },
  tabText: { fontSize: 11, fontWeight: "600", color: "#475569", marginTop: 2 },
  infoBox: { margin: 20, padding: 20, backgroundColor: "#fff", borderRadius: 20, borderWidth: 1, borderColor: "#dbeafe" },
  infoTitle: { fontSize: 18, fontWeight: "800", color: "#092c6c", marginBottom: 8 },
  infoSub: { fontSize: 14, color: "#475569", marginBottom: 4 }
});
