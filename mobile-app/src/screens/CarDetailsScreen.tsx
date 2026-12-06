import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Modal, TextInput, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CarListing } from "../data/cars";

export default function CarDetailsScreen({ car, onBack }: { car: CarListing; onBack: () => void }) {
  const [fav, setFav] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");

  const submitDeal = () => {
    setModalOpen(false);
    Alert.alert("Deal Created", `Your deal request for ${car.name} has been submitted!`);
    setBuyerName("");
    setBuyerPhone("");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={22} color="#092c6c" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Car Details</Text>
        <TouchableOpacity onPress={() => setFav(!fav)} style={styles.iconBtn}>
          <Ionicons name={fav ? "heart" : "heart-outline"} size={22} color={fav ? "#ef4444" : "#092c6c"} />
        </TouchableOpacity>
      </View>

      <Image source={car.image} style={styles.heroImg} resizeMode="cover" />

      <View style={styles.body}>
        <View style={styles.verifiedBadge}>
          <Ionicons name="checkmark-circle" size={16} color="#1d6fe8" />
          <Text style={styles.verifiedText}>Verified Seller</Text>
        </View>
        <Text style={styles.price}>{car.budgetLabel}</Text>
        <Text style={styles.name}>{car.name}</Text>

        <View style={styles.specRow}>
          <View style={styles.specCard}><Text style={styles.specLabel}>Model</Text><Text style={styles.specVal}>{car.model}</Text></View>
          <View style={styles.specCard}><Text style={styles.specLabel}>Year</Text><Text style={styles.specVal}>{car.year}</Text></View>
          <View style={styles.specCard}><Text style={styles.specLabel}>Fuel</Text><Text style={styles.specVal}>{car.fuel}</Text></View>
        </View>

        <Text style={styles.aboutTitle}>About This Car</Text>
        <Text style={styles.aboutText}>{car.about}</Text>

        <View style={styles.contactRow}>
          <View>
            <Text style={styles.specLabel}>Contact Seller</Text>
            <Text style={styles.phone}>{car.phone}</Text>
          </View>
          <TouchableOpacity style={styles.dealBtn} onPress={() => setModalOpen(true)}>
            <Text style={styles.dealBtnText}>Create a Deal  ›</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={modalOpen} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Create a Deal</Text>
            <TextInput placeholder="Your Name" value={buyerName} onChangeText={setBuyerName} style={styles.input} />
            <TextInput placeholder="Phone Number" value={buyerPhone} onChangeText={setBuyerPhone} keyboardType="phone-pad" style={styles.input} />
            <TouchableOpacity style={styles.dealBtn} onPress={submitDeal}>
              <Text style={styles.dealBtnText}>Confirm Deal Request</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalOpen(false)} style={{ marginTop: 10, alignItems: "center" }}>
              <Text style={{ color: "#64748b", fontWeight: "600" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14 },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#f3f7ff", alignItems: "center", justifyContent: "center" },
  topTitle: { fontSize: 17, fontWeight: "700", color: "#092c6c" },
  heroImg: { width: "100%", height: 220 },
  body: { padding: 18 },
  verifiedBadge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#eff6ff", alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 8 },
  verifiedText: { fontSize: 12, fontWeight: "600", color: "#092c6c" },
  price: { fontSize: 28, fontWeight: "800", color: "#092c6c" },
  name: { fontSize: 18, fontWeight: "700", color: "#1e293b", marginBottom: 14 },
  specRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  specCard: { width: "31%", backgroundColor: "#f3f7ff", borderRadius: 14, padding: 10, alignItems: "center" },
  specLabel: { fontSize: 11, color: "#64748b" },
  specVal: { fontSize: 14, fontWeight: "700", color: "#092c6c", marginTop: 2 },
  aboutTitle: { fontSize: 14, fontWeight: "700", color: "#092c6c", marginBottom: 4 },
  aboutText: { fontSize: 13, color: "#475569", lineHeight: 19, marginBottom: 18 },
  contactRow: { gap: 14 },
  phone: { fontSize: 15, fontWeight: "700", color: "#092c6c" },
  dealBtn: { backgroundColor: "#092c6c", borderRadius: 999, paddingVertical: 14, alignItems: "center" },
  dealBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  modalBg: { flex: 1, backgroundColor: "rgba(15,23,42,0.5)", justifyContent: "center", padding: 20 },
  modalCard: { backgroundColor: "#fff", borderRadius: 24, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#092c6c", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, padding: 10, marginBottom: 10 }
});
