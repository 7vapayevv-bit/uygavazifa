export default function CardImage({ title, imgUrl }) {
  return (
    <div className="card" style={{ width: 220 }}>
      <img src={imgUrl} alt={title} style={{ width: "100%", borderRadius: 6 }} />
      <h4>{title}</h4>
    </div>
  );
}
