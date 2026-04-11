function OfferCard({ title, description, image, tag }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={title} style={styles.image} />
      <div style={styles.content}>
        <p style={styles.tag}>{tag}</p>
        <h3 style={styles.title}>{title}</h3>
        <div style={styles.line}></div>
        <p style={styles.desc}>{description}</p>
        <span style={styles.btn}>BOOK NOW →</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "row",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    width: "460px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    fontFamily: "sans-serif",
    background: "white"
  },
  image: {
    width: "140px",
    minHeight: "160px",
    objectFit: "cover"
  },
  content: {
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  tag: {
    fontSize: "11px",
    color: "#888",
    fontWeight: "bold",
    letterSpacing: "1px",
    margin: "0 0 6px"
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    margin: "0 0 6px",
    color: "#222"
  },
  line: {
    width: "40px",
    height: "3px",
    background: "#e63946",
    marginBottom: "8px"
  },
  desc: {
    fontSize: "13px",
    color: "#555",
    margin: "0 0 12px"
  },
  btn: {
    color: "#1a73e8",
    fontWeight: "bold",
    fontSize: "13px",
    cursor: "pointer",
    letterSpacing: "0.5px"
  }
};

export default OfferCard;