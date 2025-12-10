import React from "react";
import Product from "./Product.jsx";
import Data from "../../Components/products/db/data.js";
function Products() {
  return (
    <>
      <div className="flex flex-col items-center gap-5 p-5 bg-gray-50 min-h-screen">
        <h1 className="text-4xl font-bold text-gray-800 my-8">My Store Site</h1>
        {Data.map((e) => {
          return <Product pro={e} key={e.id} />;
        })}
      </div>
    </>
  );
}

export default Products;
