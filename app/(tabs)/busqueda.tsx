import React, { Component, useRef, useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { complexSearch, ComplexSearchRequest, ComplexSearchResultItemResponse } from '@/services/busquedaAPI';
import * as SecureStore from 'expo-secure-store';
import countries from "i18n-iso-countries";
import esLocale from "i18n-iso-countries/langs/es.json";

import { ResultsModal } from '@/components/ResultsModal';
import {
    Dropdown,
    MultiSelect,
    IMultiSelectRef,
} from "react-native-element-dropdown"; 
const BusquedaScreen = () => {
    const multiSelectRef = useRef<IMultiSelectRef>(null);
    const [showResutls, setShowResults] = useState<boolean>(false);
    const [resultados, setResultados] = useState<Array<ComplexSearchResultItemResponse>>([]);
    const [searchRequest, setSearchRequest] = useState<ComplexSearchRequest>({
        mandatoryInformation: {
            firstName: "",
            lastName: "",
            idType: 1,
            identification: "",
        },
        optionalInformation: {
            middleName: undefined,
            address: undefined,
            city: undefined,
            state: undefined,
            zipCode: undefined,
            birthCountry: undefined,
            residenceCountry: undefined,
            nationalityCountry: undefined,
        },
    });
    countries.registerLocale(esLocale);

    const COUNTRY_OPTIONS = Object.entries(
        countries.getNames("es", { select: "official" })
    )
        .map(([, label]) => ({
            label,
            value: label, // nombre del pais como valor
        }))
        .sort((a, b) => a.label.localeCompare(b.label, "es"));
    const IDENTIFICATION_TYPE_OPTIONS = [
        { label: "Pasaporte", value: 1 },
        { label: "DNI", value: 2 },
        { label: "Licencia de conducir", value: 3 },
    ];
    const [loading, setLoading] = useState(false);
    const handleBusqueda = async () => {
        if (!searchRequest.mandatoryInformation.firstName.trim()) {
            Alert.alert("Campos requeridos", "Ingresa nombre y apellido.");
            return;
        }

        setLoading(true);
        try {


            const response = await complexSearch(searchRequest);
            const items = response.data?.resultOFAC ?? [];
            setResultados(items);
            setShowResults(true);


        } catch (error: unknown) {
            console.error("Error during complex search:", error);

            const message =
                error instanceof Error
                    ? error.message
                    : typeof error === "string"
                        ? error
                        : "Ocurrio un error al realizar la busqueda.";

            Alert.alert("Error de red", message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <View style={styles.container}>
            {/* Evita que el teclado se superponda */}
            <KeyboardAvoidingView behavior="padding" style={{ width: "100%" }}>
                <ScrollView>


                    <Text style={styles.title}>Complex Search</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Nombre"
                        value={searchRequest.mandatoryInformation.firstName}
                        onChangeText={(text) => setSearchRequest({ ...searchRequest, mandatoryInformation: { ...searchRequest.mandatoryInformation, firstName: text } })}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Apellido"
                        value={searchRequest.mandatoryInformation.lastName}
                        onChangeText={(text) => setSearchRequest({ ...searchRequest, mandatoryInformation: { ...searchRequest.mandatoryInformation, lastName: text } })}
                    />
                    <Text style={styles.label}>Tipo de identificacion</Text>

                    <Dropdown
                        style={styles.input}
                        data={IDENTIFICATION_TYPE_OPTIONS}
                        labelField="label"
                        valueField="value"
                        placeholder="Selecciona un tipo de identificacion"
                        value={searchRequest.mandatoryInformation.idType}
                        onChange={(item) =>
                            setSearchRequest((prev) => ({
                                ...prev,
                                mandatoryInformation: {
                                    ...prev.mandatoryInformation,
                                    idType: item.value,
                                },
                            }))
                        }
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Identificacion"
                        value={searchRequest.mandatoryInformation.identification}
                        onChangeText={(text) => setSearchRequest({ ...searchRequest, mandatoryInformation: { ...searchRequest.mandatoryInformation, identification: text } })}
                    />
                    <Text style={styles.label}>Pais de nacimiento</Text>

                    <Dropdown
                        style={styles.input}
                        data={COUNTRY_OPTIONS}
                        labelField="label"
                        valueField="value"
                        placeholder="Selecciona un pais"
                        search
                        searchPlaceholder="Buscar pais..."
                        value={searchRequest.optionalInformation.birthCountry}
                        onChange={(item) =>
                            setSearchRequest((prev) => ({
                                ...prev,
                                optionalInformation: {
                                    ...prev.optionalInformation,
                                    birthCountry: item.value,
                                },
                            }))
                        }
                    />

                    <Text style={styles.label}>Pais de residencia</Text>
                    <MultiSelect
                        ref={multiSelectRef}
                        style={styles.input}
                        data={COUNTRY_OPTIONS}
                        labelField="label"
                        valueField="value"
                        placeholder="Selecciona uno o mas paises"
                        search
                        searchPlaceholder="Buscar pais..."
                        mode="modal"
                        value={searchRequest.optionalInformation.residenceCountry ?? []}
                        onChange={(items: string[]) => {
                            setSearchRequest((prev) => ({
                                ...prev,
                                optionalInformation: {
                                    ...prev.optionalInformation,
                                    residenceCountry: items.length ? items : undefined,
                                },
                            }));

                            // Cierra el selector despues de seleccionar
                            multiSelectRef.current?.close();
                        }}
                        selectedStyle={styles.selectedItem}
                    />


                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleBusqueda}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Buscar</Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
            <ResultsModal isVisible={showResutls} onClose={() => setShowResults(false)} listaItems={resultados} />
        </View>
    )
}
const styles = {
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#f6f7fb",
    },
    label: {
        width: "100%",
        marginBottom: 6,
        color: "#0f172a",
        fontWeight: "600",
    },
    selectedItem: {
        borderRadius: 8,
        backgroundColor: "#dbeafe",
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 24,
        color: "#0f172a",
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        backgroundColor: "#fff",
        marginBottom: 12,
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
}
export default BusquedaScreen;
