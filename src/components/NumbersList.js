export default function NumbersList() {
  const nums = [1, 2, 3, 4, 5];

  return (
    <div className="card">
      <h3>Numbers List</h3>
      <ul>
        {nums.map(n => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
