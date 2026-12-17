import {
    getCart as apiGetCart,
    addItemToCart as apiAddItemToCart,
    updateCartItemQuantity as apiUpdateCartItemQuantity,
    removeItemFromCart as apiRemoveItemFromCart,
    clearCartItems as apiClearCartItems,
    createCart as apiCreateCart,
} from "../services/cart.js";

/**
 * Acciones asíncronas del carrito con optimistic updates y rollback.
 *
 * Patrón:
 * 1. Guardar estado anterior del carrito
 * 2. Actualizar Redux inmediatamente (optimistic UI)
 * 3. Llamar al backend en segundo plano
 * 4. Si falla, revertir al estado anterior (rollback)
 * 5. Mostrar toast de éxito o error
 */

export async function fetchCart(dispatch) {
    try {
        const cartItems = await apiGetCart();
        const formatted = cartItems.map((item) => ({
            id: item.id,
            quantity: Number(item.quantity),
        }));
        dispatch({ type: "@cart/setCart", payload: formatted });
        return formatted;
    } catch (error) {
        console.error("Error al obtener carrito del backend:", error);
        dispatch({ type: "@cart/setCart", payload: [] });
        return [];
    }
}

export async function addToCart(dispatch, productId, quantity = 1) {
    // 1. Obtener estado actual para posible rollback
    const prevCart = getCartState();

    // 2. Optimistic update: agregar inmediatamente al estado local
    dispatch({ type: "@cart/optimisticAdd", payload: { id: productId, quantity } });

    try {
        await apiAddItemToCart(productId, quantity);
        // 3. Sincronizar con backend para obtener el estado real
        const cartItems = await apiGetCart();
        const formatted = cartItems.map((item) => ({
            id: item.id,
            quantity: Number(item.quantity),
        }));
        dispatch({ type: "@cart/setCart", payload: formatted });
    } catch (error) {
        // 4. Rollback: revertir al estado anterior
        console.error("Error al agregar producto al carrito:", error);
        dispatch({ type: "@cart/setCart", payload: prevCart });
        throw error;
    }
}

export async function updateCartItem(dispatch, productId, quantity) {
    const prevCart = getCartState();

    // Optimistic update
    dispatch({ type: "@cart/optimisticUpdate", payload: { id: productId, quantity } });

    try {
        await apiUpdateCartItemQuantity(productId, quantity);
        const cartItems = await apiGetCart();
        const formatted = cartItems.map((item) => ({
            id: item.id,
            quantity: Number(item.quantity),
        }));
        dispatch({ type: "@cart/setCart", payload: formatted });
    } catch (error) {
        console.error("Error al actualizar cantidad del carrito:", error);
        dispatch({ type: "@cart/setCart", payload: prevCart });
        throw error;
    }
}

export async function removeFromCart(dispatch, productId) {
    const prevCart = getCartState();

    // Optimistic update: remover inmediatamente
    dispatch({ type: "@cart/optimisticRemove", payload: { id: productId } });

    try {
        await apiRemoveItemFromCart(productId);
        const cartItems = await apiGetCart();
        const formatted = cartItems.map((item) => ({
            id: item.id,
            quantity: Number(item.quantity),
        }));
        dispatch({ type: "@cart/setCart", payload: formatted });
    } catch (error) {
        console.error("Error al eliminar producto del carrito:", error);
        dispatch({ type: "@cart/setCart", payload: prevCart });
        throw error;
    }
}

export async function clearCart(dispatch) {
    const prevCart = getCartState();

    dispatch({ type: "@cart/clearCart" });

    try {
        await apiClearCartItems();
    } catch (error) {
        console.error("Error al vaciar carrito:", error);
        dispatch({ type: "@cart/setCart", payload: prevCart });
        throw error;
    }
}

export async function createCart(dispatch) {
    try {
        const response = await apiCreateCart();
        return response;
    } catch (error) {
        console.error("Error al crear carrito:", error);
        throw error;
    }
}

/**
 * Helper para obtener el estado actual del carrito desde el store de Redux.
 * Como no tenemos acceso directo al store aquí, usamos una variable closure.
 */
let currentCartState = [];

export function setCartStateForRollback(state) {
    currentCartState = state;
}

export function getCartState() {
    return currentCartState;
}