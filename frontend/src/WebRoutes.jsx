import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getProducts } from "./services/products.js";
import { fetchProducts } from "./functions/fetch.products.js";
import Home from "./pages/home/home.jsx";
import Products from "./pages/products/products.jsx";
import Cart from "./pages/cart/cart.jsx";
import Register from "./pages/register/register.jsx";
import Login from "./pages/register/login.jsx";
import { Success } from "./pages/paymentStatus/success.jsx";
import { Failure } from "./pages/paymentStatus/failure.jsx";
import { verifyToken } from "./services/users.js";
import { OnlyLogguedInRoutes } from "./middleware/OnlyLogguedInRoutes.jsx";
import Checkout from "./pages/checkout/checkout.jsx";
import { Header } from "./components/layout/header.jsx";
import { SideBar } from "./components/layout/sidebar.jsx";
import { Orders } from "./pages/orders/Orders.jsx";
import { Toaster } from "react-hot-toast";

// Vuelve al scroll al tope cada vez que se abre una página nueva (cambio de ruta)
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function WebRoutes() {
  const dispatch = useDispatch();

  useEffect(() => {
    getProducts().then((allProducts) => {
      dispatch(fetchProducts(allProducts));
    });
    verifyToken()
      .then(() => {
        dispatch({ type: "@user/setUser" });
      })
      .catch(() => {
        dispatch({ type: "@user/setInvalid" });
      });
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Toaster
        position="bottom-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
        }}
      />
      <ScrollToTop />
      <Header />
      <SideBar />
      <Routes>
        <Route
          path="/registro"
          element={<Register />}
        />
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/productos/:category"
          element={<Products />}
        />
        <Route element={<OnlyLogguedInRoutes />}>
          <Route
            path="/carrito"
            element={<Cart />}
          />
          <Route
            path="/mis-pedidos"
            element={<Orders />}
          />
          <Route
            path="/pago"
            element={<Checkout />}
          />
          <Route
            path="/pago/exitoso"
            element={<Success />}
          />
          <Route
            path="/pago/rechazado"
            element={<Failure />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default WebRoutes;
