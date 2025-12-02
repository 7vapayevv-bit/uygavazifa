export default function StudentCard({ ism, yosh, guruh }) {
  return (
    <div className="card">
      <h4>{ism}</h4>
      <p>Yoshi: {yosh}</p>
      <p>Guruh: {guruh}</p>
    </div>
  );
}
