import ProductCard from "../components/ProductCard";

function Home() {
  const products = [
    {
      id: 1,
      name: "Men Casual Sandals",
      price: 699,
      oldPrice: 1299,
      image:
        "https://www.bing.com/th/id/OIP.HKcqmQWZ_ZSwWcRb-PLUCQHaEJ?w=272&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 2,
      name: "Sports Shoes",
      price: 899,
      oldPrice: 1599,
      image:
        "https://www.bing.com/th/id/OIP.jO62fC6JFV32eKSDTKOhYQHaE7?w=229&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 799,
      oldPrice: 1499,
      image:
        "https://www.bing.com/th/id/OIP.rvG4MfLc303wGXwH4h9s2gHaE8?w=228&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 4,
      name: "Casual Footwear",
      price: 599,
      oldPrice: 999,
      image:
        "https://www.bing.com/th/id/OIP.EBDSSSNhj2aBdei91MU78AHaE8?w=229&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 5,
      name: "Men Casual Sandals",
      price: 699,
      oldPrice: 1299,
      image:
        "https://www.bing.com/th/id/OIP.VoXXZWHOcYsMtnjlLJJUFgHaEh?w=249&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 6,
      name: "Sports Shoes",
      price: 899,
      oldPrice: 1599,
      image:
        "https://www.bing.com/th/id/OIP.3-E10ZKugqdRt0mQhmtziQHaE7?w=231&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 7,
      name: "Running Shoes",
      price: 799,
      oldPrice: 1499,
      image:
        "https://www.bing.com/th/id/OIP.rJ_ZLcJXxtLE3P7wK_YPowHaJQ?w=154&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
    {
      id: 8,
      name: "Casual Footwear",
      price: 599,
      oldPrice: 999,
      image:
        "https://www.bing.com/th/id/OIP.LwtzYNJJIDa0QHfsHFi2jgHaE8?w=228&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    },
  ];

  return (
    <div style={{ padding: "30px", background: "#f5f5f5", minHeight: "100vh" }}>
      <h2>Trending Footwear</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;
