const API_BASE_URL = "https://ec95-201-183-161-92.ngrok-free.app";
const AUTH_TOKEN_KEY = "auth_token";
const AUTH_EXPIRES_AT_KEY = "auth_expires_at";
const SESSION_TTL_MS = 60 * 60 * 1000; // 1 hora, ajústalo

import * as SecureStore from "expo-secure-store";

export const login = async (email: string, password: string): Promise<string> => {

    const response = await fetch(`${API_BASE_URL}/bw-api-userMan/UserManager/AuthenticationValidation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            Username: email.trim(),
            Password: password.trim(),
            TokenType: 1,
        }),
    });

    const data = await response.json();
    console.log("Login response data:", data);
    if (!response.ok || !data?.success) {
        throw new Error(data?.message || "No se pudo iniciar sesion.");
    }

    const token = data?.data?.token;
    if (!token) throw new Error("Token no proporcionado en la respuesta.");

    const expiresAt = Date.now() + SESSION_TTL_MS;
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
    await SecureStore.setItemAsync(AUTH_EXPIRES_AT_KEY, String(expiresAt));
    

    return token;
};

export const getValidToken = async (): Promise<string | null> => {
    const [token, expiresAtRaw] = await Promise.all([
        SecureStore.getItemAsync(AUTH_TOKEN_KEY),
        SecureStore.getItemAsync(AUTH_EXPIRES_AT_KEY),
    ]);

    if (!token || !expiresAtRaw) return null;

    const expiresAt = Number(expiresAtRaw);
    if (!Number.isFinite(expiresAt) || Date.now() >= expiresAt) {
        await logout();
        return null;
    }

    return token;
};

export const logout = async (): Promise<void> => {
    await Promise.all([
        SecureStore.deleteItemAsync(AUTH_TOKEN_KEY),
        SecureStore.deleteItemAsync(AUTH_EXPIRES_AT_KEY),
    ]);
};