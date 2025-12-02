export default function Product({ name, price }) {
  return (
    <div className="card">
      <h4>{name}</h4>
      <p>Narxi: ${price}</p>
    </div>
  );
}
