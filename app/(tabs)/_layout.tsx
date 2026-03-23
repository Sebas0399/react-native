import { useEffect, useState } from "react";
import { router, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import SafeScreen from "@/components/SafeScreen";
import { getValidToken } from "@/services/authService";
import * as LocalAuthentication from 'expo-local-authentication';

export default function RootLayout() {
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let mounted = true;

    const checkToken = async () => {
      try {
        const token = await getValidToken();

        if (!token) {
          router.replace("/(auth)/sign-in");
          return;
        }
      } finally {
        if (mounted) setCheckingAuth(false);
      }
    };
    LocalAuthentication.authenticateAsync().then(result => {
      if (result.success) {
        checkToken();
      }
      else {
        router.replace("/(auth)/sign-in");
      }
    }).catch(() => {
      router.replace("/(auth)/sign-in");
    });

    return () => {
      mounted = false;
    };
  }, []);

  if (checkingAuth) return null;

  return (
    <SafeScreen>
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="busqueda"
          options={{
            title: "Busqueda",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="search" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="deatiledItem"
          options={{
            href: null,
            title: "Detalle",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="information-circle" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </SafeScreen>
  );
}