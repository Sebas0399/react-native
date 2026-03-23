import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, GestureResponderEvent } from "react-native";
import { ComplexSearchResultItemResponse } from "@/services/busquedaAPI";
import { router } from "expo-router";

const ComplexResultItem = (props: ComplexSearchResultItemResponse) => {
  function openScreenDetails(event: GestureResponderEvent): void {
    // Aquí puedes implementar la lógica para abrir una nueva pantalla con los detalles del resultado
    // Por ejemplo, podrías usar un router para navegar a una pantalla de detalles y pasar los datos del resultado
    console.log("Abriendo detalles para:", props.sEntityName);
    router.push({
      pathname: "/(tabs)/deatiledItem",
      params: { data: JSON.stringify(props) },
    });
  }

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{props.sEntityName}</Text>
        <Text style={styles.score}>Score: {props.sScore}</Text>
      </View>

      <Text style={styles.bestName}>Best match: {props.sBestName}</Text>
      <Text style={styles.meta}>Archivo: {props.sFile} - {props.sFileDate}</Text>

      {!!props.sDenyReason && <Text style={styles.deny}>Motivo: {props.sDenyReason}</Text>}

      <Text style={styles.listing} numberOfLines={4}>
        {props.sListing}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={openScreenDetails}
      >
        <Text style={styles.buttonText}>Ver Mas</Text>

      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },
  score: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1d4ed8",
  },
  bestName: {
    marginTop: 6,
    fontSize: 13,
    color: "#334155",
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
    color: "#64748b",
  },
  deny: {
    marginTop: 6,
    fontSize: 12,
    color: "#b91c1c",
  },
  listing: {
    marginTop: 8,
    fontSize: 12,
    color: "#475569",
    lineHeight: 18,
  },
  button: {
    width: "100%",
    marginTop: 8,
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  }
});

export default ComplexResultItem;