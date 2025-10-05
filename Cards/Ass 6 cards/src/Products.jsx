import React from "react";
import Cards from "../src/Card"
import { Data } from "./Data";
import './product.css'
import { useNavigate } from "react-router-dom";

const Products = () => {
  return (
    <>
      <h1>Products</h1>
      <br />
      <br />
      <br />
      <div className="products">
        {Data.map((e, i) => {
          return (
            <div key={i}>
              <Cards
                CardID={e.id}
                category={e.category}
                description={e.description}
                price={e.price}
                rating={e.rating?.rate || 0}
                image={e.image}
                title={e.title}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Products;
