import React from "react";
import Products from "./Products";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import SingleProduct from "./SingleProduct";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Products/>} />
        <Route path="/singleproduct/:id" element={<SingleProduct />} />
      </Routes>
    </>
  );
};

export default App;
