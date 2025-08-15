import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import Restaurent from "./components/Restaurent";
import { BrowserRouter, Route, Routes } from "react-router";
import RestaurentMenu from "./components/Restaurentmenu";
import Searchfood from "./components/Searchfood";
import SecondryHome from "./components/SecondrHome";
import { store } from "./Stored/stores";
import { Provider } from "react-redux";
import CartCheckout from "./components/CartCheckout"


function App() {
  return (
    <>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route element={<SecondryHome></SecondryHome>}>
          <Route path="/restaurent" element={<Restaurent></Restaurent>}></Route>
          <Route
            path="/city/lucknow/:id"
            element={<RestaurentMenu></RestaurentMenu>}
          ></Route>
          <Route path="/city/lucknow/:id/search" element={<Searchfood></Searchfood>}></Route>
          </Route>
          <Route path="/Checkout" element={<CartCheckout></CartCheckout>}></Route>
        </Routes>
      </BrowserRouter>
      </Provider>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App></App>);
