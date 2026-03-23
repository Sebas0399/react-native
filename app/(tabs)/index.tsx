import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Link } from "expo-router";
export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.title}>Bienvenido</Text>
        <Text style={styles.subtitle}>
          Accede para continuar con tus busquedas.
        </Text>
        <Link href="/(auth)/sign-in" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.85}>
            <Text style={styles.buttonText}>Ir a iniciar sesion</Text>
          </TouchableOpacity>
        </Link>

      </View>
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f3f6fb",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 18,
    paddingVertical: 28,
    paddingHorizontal: 22,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dbe4f0",
    alignItems: "center",
    gap: 12,
  },
  logo: {
    width: 72,
    height: 72,
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "#475569",
    textAlign: "center",
    marginBottom: 10,
  },
  button: {
    width: "100%",
    borderRadius: 12,
    backgroundColor: "#1d4ed8",
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});