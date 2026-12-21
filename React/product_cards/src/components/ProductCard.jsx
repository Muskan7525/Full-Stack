function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />

      <div style={styles.info}>
        <h3>{product.name}</h3>

        <p>
          ₹{product.price}
          <span style={styles.oldPrice}>₹{product.oldPrice}</span>
        </p>

        <p style={{ color: "green" }}>Free Delivery</p>

        <button style={styles.button}>Add to Cart</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 3px 10px #ddd",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  info: {
    padding: "15px",
  },

  oldPrice: {
    marginLeft: "10px",
    color: "gray",
    textDecoration: "line-through",
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "purple",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ProductCard;
