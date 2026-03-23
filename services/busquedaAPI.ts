const API_BASE_URL = "https://ec95-201-183-161-92.ngrok-free.app";
import { getValidToken } from "@/services/authService";

export type ComplexSearchRequest = {
    mandatoryInformation: {
        firstName: string;
        lastName: string;
        idType: number;
        identification: string;
    };
    optionalInformation: {
        middleName?: string;
        address?: string;
        city?: string;
        state?: string;
        zipCode?: string;
        birthCountry?: string;
        residenceCountry?: Array<string>;
        nationalityCountry?: Array<string>;
    };

};
export type ComplexSearchResponse = {
    data: {
        primaryKey: string;
        resultOFAC: ComplexSearchResultItemResponse[];
    };
    code: number;
    message: string;
    success: boolean;
};
export type ComplexSearchResultItemResponse = {
    sScore: number;
    sFile: string;
    sFileDate: string;
    sWireContent: string;
    sEntityName: string;
    sBestName: string;
    sDenyReason: string;
    sListing: string;
};
export const complexSearch = async ( searchRequest: ComplexSearchRequest) => {
    try {
        const token = await getValidToken();
        const response = await fetch(`${API_BASE_URL}/bw-api-watchList/WatchList/ComplexSearch`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(
                {
                    "mandatoryInformation": {
                        "entityType": "I",
                        "firstName": searchRequest.mandatoryInformation.firstName,
                        "lastName": searchRequest.mandatoryInformation.lastName,
                        "idType": searchRequest.mandatoryInformation.idType,
                        "identification": searchRequest.mandatoryInformation.identification,
                        "groupListId": "20250122014044",
                        "userName": "API",
                        "unit": "PC",
                        "searchMethod": "AUTO"
                    },
                    "optionalInformation": {
                        "middleName": searchRequest.optionalInformation.middleName,
                        "address": searchRequest.optionalInformation.address,
                        "city": searchRequest.optionalInformation.city,
                        "state": searchRequest.optionalInformation.state,
                        "zipCode": searchRequest.optionalInformation.zipCode,
                        "birthCountry": searchRequest.optionalInformation.birthCountry,
                        "residenceCountry": searchRequest.optionalInformation.residenceCountry,
                        "nationalityCountry": searchRequest.optionalInformation.nationalityCountry,
                        "birthDate": "",
                        "economicActivityCode": "",
                        "businessType": ""
                    }
                }
            )


        });




        if (!response.ok) {
            const raw = await response.text();
            throw new Error(raw || "Error al obtener las listas");
        }
        const data = (await response.json()) as ComplexSearchResponse;
        return data;
    } catch (error) {
        console.error("Error fetching listas:", error);
        throw error;
    }
};

