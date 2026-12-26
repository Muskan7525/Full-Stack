import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";

import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";
import { FaStar } from "react-icons/fa";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch products from API
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-5 py-8">
      {/* Page Heading */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Our Products</h1>
        <p className="text-gray-500 mt-2">Explore our latest collection.</p>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="h-[60vh] flex justify-center items-center">
          <AiOutlineLoading className="text-5xl text-green-600 animate-spin" />
        </div>
      ) : error ? (
        /* Error */
        <div className="h-[60vh] flex flex-col justify-center items-center gap-3">
          <VscErrorCompact className="text-6xl text-red-500" />
          <p className="text-gray-700">{error}</p>

          <button
            onClick={fetchProducts}
            className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      ) : products.length > 0 ? (
        /* Product Cards */
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Product Image */}
              <div className="h-56 bg-white flex justify-center items-center p-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Information */}
              <div className="p-5 border-t border-gray-100">
                <p className="text-sm text-green-700 capitalize mb-2">
                  {item.category}
                </p>

                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-14">
                  {item.title}
                </h2>

                <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                  {item.description}
                </p>

                {/* Price and Rating */}
                <div className="flex justify-between items-center mt-5">
                  <p className="text-xl font-bold text-gray-900">
                    {item.price}
                  </p>

                  <div className="flex items-center gap-1 text-yellow-500">
                    <FaStar />
                    <span className="text-gray-700 font-medium">
                      {item.rating?.rate}
                    </span>
                    <span className="text-gray-400 text-sm">
                      ({item.rating?.count})
                    </span>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full mt-5 bg-green-600 text-white py-2.5 rounded-md hover:bg-green-700 transition">
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty Products */
        <div className="h-[60vh] flex flex-col justify-center items-center gap-3">
          <TfiFaceSad className="text-6xl text-gray-400" />
          <p className="text-gray-600 text-lg">No Products Found</p>
        </div>
      )}
    </div>
  );
};

export default Products;
