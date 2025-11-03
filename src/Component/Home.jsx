import React, { useEffect, useState } from "react";

  function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading)
    return (
      <p className="text-center text-xl font-semibold text-gray-600 mt-10">
        Loading...
      </p>
    );
  if (error)
    return (
      <p className="text-center text-red-500 font-semibold mt-10">
        Error loading data.
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-center mb-8">🛍 Product List</h2>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col justify-between"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-contain mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-3">
              {item.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-green-600 font-bold text-lg">
                ₹{item.price}
              </span>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
