import axios from "axios";
import { API_BASE_URL } from "./config";

const foodEndpoint = `${API_BASE_URL}/food`;

function getAuthConfig(token) {
    return {
        headers: {
            Authorization: token
        }
    };
}

export async function getAvailableFood(filter, token) {
    const { data } = await axios.get(
        `${foodEndpoint}/all?filter=${encodeURIComponent(filter)}`,
        getAuthConfig(token)
    );
    return data.data;
}

export async function getMyFoodDonations(token) {
    const { data } = await axios.get(`${foodEndpoint}/my`, getAuthConfig(token));
    return data.data;
}

export async function getFoodDonation(id, token) {
    const { data } = await axios.get(`${foodEndpoint}/info/${id}`, getAuthConfig(token));
    return data.food;
}

export function createFoodDonation({ name, category }, token) {
    return axios.post(
        `${foodEndpoint}/`,
        { name, category },
        getAuthConfig(token)
    );
}

export function removeFoodDonation(id, token) {
    return axios.delete(`${foodEndpoint}/${id}`, getAuthConfig(token));
}
