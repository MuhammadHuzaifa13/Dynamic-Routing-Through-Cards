import React from "react";
import { useParams } from "react-router-dom";
import { Data } from "./Data";

const SingleProduct = () => {
  const { id } = useParams();
  console.log(id);

  const filterData =
    Data &&
    Data.filter((e, i) => {
      return id == e.id;
    });
  console.log(filterData);

  return (
    <div>
      {filterData.map((e, i) => {
        return (
          <div>
            <div>
            <img width={300} src={e.image} alt="" />
            </div>
            <span>{e.category}</span>
            <br />
            <br />
            <span>{`${e.rating.rate}/5`}</span>
            <h1>{e.title}</h1>
            <h2>{`$${e.price}`}</h2>
            <p>{e.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default SingleProduct;
