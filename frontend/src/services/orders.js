import axios from "axios";
const URL_BASE = import.meta.env.VITE_BACKEND_API_URL
export async function getShippingPrice(address) {

    const completeAddress = {
        ...address,
        state: "Buenos Aires",
        country: "Argentina"
    };
    try {

        const response = await axios.post(URL_BASE + "/shippingPrice", { address: completeAddress });
        return response.data;
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data || "Ocurrió un error al calcular el precio de envío.");
    }
}

export async function createMPOrder(shippingPrice, orderId) {
    try {
        const response = await axios.post(URL_BASE + "/mercadoPago", { shippingPrice, orderId }, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error(error);
        const errorMessage =
            typeof error.response?.data === "string"
                ? error.response.data
                : error.response?.data?.message || "Ocurrió un error al crear la orden.";
        throw new Error(errorMessage);
    }
}

export async function processMPPayment(orderId, formData) {
    try {
        const response = await axios.post(
            URL_BASE + "/mercadoPago/payment",
            { orderId, formData },
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        console.error(error);
        const errorMessage =
            typeof error.response?.data === "string"
                ? error.response.data
                : error.response?.data?.message || "Ocurrió un error al procesar el pago.";
        throw new Error(errorMessage);
    }
}

export async function createOrder(cart, shippingPrice, address) {
    const completeAddress = {
        ...address,
        state: "Buenos Aires",
        country: "Argentina"
    };
    try {
        const response = await axios.post(URL_BASE + "/createOrder", { cart, shippingPrice, address: completeAddress }, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error(error);
        console.log(error.response?.data);
        throw new Error(error.response?.data || "Ocurrió un error al crear la orden.");
    }
}

export async function getUserOrders() {
    try {
        const response = await axios.get(URL_BASE + "/ordersByUserId", { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error(error);
        console.log(error.response?.data);
        throw new Error(error.response?.data || "Ocurrió un error al obtener las ordenes.");
    }
}

export async function getOrder(orderId) {
    try {
        const response = await axios.get(URL_BASE + "/orderById/" + orderId, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error(error);
        console.log(error.response?.data);
        throw new Error(error.response?.data || "Ocurrió un error al obtener las ordenes.");
    }
}

export async function getOrderProducts(orderId) {
    try {
        const response = await axios.get(URL_BASE + "/ordersById" + "/" + orderId, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error(error);
        console.log(error.response?.data);
        throw new Error(error.response?.data || "Ocurrió un error al obtener los productos de la orden.");
    }
}