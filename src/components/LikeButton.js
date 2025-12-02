import { useState } from "react";

export default function LikeButton() {
  const [like, setLike] = useState(0);

  return (
    <div className="card">
      <h3>Likes: {like}</h3>
      <button onClick={() => setLike(like + 1)}>Like</button>
    </div>
  );
}
