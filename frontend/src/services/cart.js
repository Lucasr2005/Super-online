import axios from "axios";

const URL_BASE = import.meta.env.VITE_BACKEND_API_URL;

export async function getCart(cartId = null) {
    try {
        const params = cartId ? { cart_id: cartId } : {};
        const response = await axios.get(`${URL_BASE}/cart`, {
            params,
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function addItemToCart(productId, quantity = 1, cartId = null) {
    try {
        const response = await axios.post(
            `${URL_BASE}/cart/items`,
            { product_id: productId, quantity, cart_id: cartId },
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function updateCartItemQuantity(productId, quantity, cartId = null) {
    try {
        const response = await axios.put(
            `${URL_BASE}/cart/items/${productId}`,
            { quantity, cart_id: cartId },
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function removeItemFromCart(productId, cartId = null) {
    try {
        const response = await axios.delete(
            `${URL_BASE}/cart/items/${productId}`,
            {
                data: { cart_id: cartId },
                withCredentials: true,
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function clearCartItems(cartId = null) {
    try {
        const response = await axios.delete(
            `${URL_BASE}/cart/items`,
            {
                data: { cart_id: cartId },
                withCredentials: true,
            }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export async function createCart() {
    try {
        const response = await axios.post(
            `${URL_BASE}/cart`,
            {},
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export default {
    getCart,
    addItemToCart,
    updateCartItemQuantity,
    removeItemFromCart,
    clearCartItems,
    createCart,
};