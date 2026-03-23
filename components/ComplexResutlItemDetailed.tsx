import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, GestureResponderEvent } from "react-native";
import { ComplexSearchResultItemResponse } from "@/services/busquedaAPI";

const ComplexResultItemDetailed = (props: ComplexSearchResultItemResponse) => {


  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{props.sEntityName}</Text>
        <Text style={styles.score}>Score: {props.sScore}</Text>
      </View>

      <Text style={styles.bestName}>Best match: {props.sBestName}</Text>
      <Text style={styles.meta}>Archivo: {props.sFile} - {props.sFileDate}</Text>

      {!!props.sDenyReason && <Text style={styles.deny}>Motivo: {props.sDenyReason}</Text>}

      <Text style={styles.listing}>
        {props.sListing}
      </Text>
      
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

export default ComplexResultItemDetailed;