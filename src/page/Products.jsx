import React, { useEffect, useState } from "react";
import CreateProduct from "./CreateProduct";
import axios from "axios";

const Products = () => {
  const [openModal, setopenModal] = useState(false);

  const [product, setproduct] = useState([]);

  const [loading, setloading] = useState(false);

  const getAllProducts = async () => {
    try {
      const res = await axios.get(
        "https://product-api-mrbb.onrender.com/get-all"
      );
      console.log(res.data.data);
      setproduct(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      setloading(true);
      const response = await axios.delete(
        `https://product-api-mrbb.onrender.com/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      getAllProducts();
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-[70rem] bg-amber-300">
      <div className="w-full h-[9%] bg-white shadow-md flex justify-center items-center">
        <button
          onClick={() => setopenModal(true)}
          className="px-5 py-2 bg-[#4D148C] text-white rounded-md"
        >
          Create Products +
        </button>
      </div>

      <div className="w-full h-[80%] bg-white shadow-lg flex justify-around flex-wrap items-center">
        {product.map((item) => (
          <div className="w-[19%] h-[40%] bg-white rounded-md shadow-lg p-4">
            <div className=" flex ">
              <p>Product Name:</p>
              <p>{item.productName}</p>
            </div>
            <div className=" flex ">
              <p>Price:</p>
              <p>{item.price}</p>
            </div>
            <div className=" flex ">
              <p>Description : </p>
              <p>{item.description}</p>
            </div>
            <div>
              <img src={item.productImage.url} alt="" />
            </div>
            <div>
              <button
                onClick={() => handleDelete(item._id)}
                className="px-4 py-2 bg-red-500 rounded-lg mt-3 text-white"
              >
                {loading ? <span>Deleting</span> : <span>Delete</span>}
              </button>
            </div>
          </div>
        ))}
      </div>
      {openModal && <CreateProduct onclose={() => setopenModal(false)} />}
    </div>
  );
};

export default Products;
