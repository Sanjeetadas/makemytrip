function Destination({ name, country, price, image }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <div style={styles.info}>
        <h3 style={styles.name}>{name}</h3>
        <p style={styles.country}>{country}</p>
        <p style={styles.price}>Starting from {price}</p>
        <button style={styles.btn}>Explore</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    width: "280px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "sans-serif"
  },
  image: { width: "100%", height: "160px", objectFit: "cover" },
  info: { padding: "12px" },
  name: { margin: "0 0 4px", fontSize: "18px" },
  country: { margin: "0 0 4px", color: "#888", fontSize: "13px" },
  price: { margin: "0 0 10px", color: "#e63946", fontWeight: "bold" },
  btn: {
    background: "#1a73e8",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  }
};

export default Destination;