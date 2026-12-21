import Product from "../components/Product";

const Home = () => {
  function selectedProduct(productName) {
    console.log(productName);
  }

  return (
    <>
      <div>Home</div>

      <Product selectProduct={selectedProduct} pdtName="Laptop" />

      <Product selectProduct={selectedProduct} pdtName="Mobile" />
    </>
  );
};

export default Home;
