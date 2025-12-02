import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Content from "./components/Content";
import Product from "./components/Product";
import StudentCard from "./components/StudentCard";
import NumbersList from "./components/NumbersList";
import Counter from "./components/Counter";
import TextSwap from "./components/TextSwap";
import LikeButton from "./components/LikeButton";
import NameInput from "./components/NameInput";
import ThemeToggle from "./components/ThemeToggle";
import CardImage from "./components/CardImage";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const products = [
    { id: 1, name: "Product A", price: 10 },
    { id: 2, name: "Product B", price: 15 },
    { id: 3, name: "Product C", price: 20 },
    { id: 4, name: "Product D", price: 25 },
    { id: 5, name: "Product E", price: 30 },
  ];

  const students = [
    { id: 1, ism: "Ali", yosh: 18, guruh: "Web-1" },
    { id: 2, ism: "Laylo", yosh: 19, guruh: "Web-2" },
    { id: 3, ism: "Rustam", yosh: 20, guruh: "Web-1" },
  ];

  const imgCards = [
    { id: 1, title: "Tog' manzarasi", imgUrl: "https://picsum.photos/seed/1/400/300" },
    { id: 2, title: "Shahar", imgUrl: "https://picsum.photos/seed/2/400/300" },
    { id: 3, title: "Dengiz", imgUrl: "https://picsum.photos/seed/3/400/300" },
  ];

  return (
    <div className={`container ${theme === "dark" ? "dark" : ""}`}>
      <Header />

      <Content>
        <div className="section">
          <h3>1. Oddiy componentlar</h3>
          <p className="small">Header, Content, Footer ishlamoqda.</p>
        </div>

        <div className="section">
          <h3>2. Products</h3>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {products.map((p) => (
              <Product key={p.id} name={p.name} price={p.price} />
            ))}
          </div>
        </div>

        <div className="section">
          <h3>3. Student Cards</h3>
          <div style={{ display: "flex", gap: 10 }}>
            {students.map((s) => (
              <StudentCard key={s.id} ism={s.ism} yosh={s.yosh} guruh={s.guruh} />
            ))}
          </div>
        </div>

        <div className="section">
          <NumbersList />
        </div>

        <div className="section" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Counter />
          <TextSwap />
          <LikeButton />
          <NameInput />
        </div>

        <div className="section">
          <ThemeToggle onChange={(m) => setTheme(m)} />
        </div>

        <div className="section">
          <h3>10. Rasmli Cardlar</h3>
          <div style={{ display: "flex", gap: 12 }}>
            {imgCards.map((c) => (
              <CardImage key={c.id} title={c.title} imgUrl={c.imgUrl} />
            ))}
          </div>
        </div>
      </Content>

      <Footer />
    </div>
  );
}

export default App;
