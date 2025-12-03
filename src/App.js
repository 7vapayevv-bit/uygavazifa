import Header from "./Header";
import './App.css';
import Footer from "./Footer";
import Salom from "./Salom";
import { useState } from "react";
function App() {

  const [matn, setMatn] = useState("salom");

  const almashtir = () => {
    setMatn(matn === "salom" ? "hayr" : "salom");
  };

  const [odamlar, setOdamlar] = useState([
  { id: 1, name: "Ali" },
  { id: 2, name: "Vali" },
  { id: 3, name: "Soli" }
]);
  const deleteItem = (id) => {
    setOdamlar(odamlar.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <h1>Reactga hush kelibsiz!</h1>
      <Header />
      <Footer />

       <Salom name="Dilshod" />
      <Salom name="Madina" />
      <Salom name="Sarvar" />

       <h1>{matn}</h1>
      <button onClick={almashtir}>Matnni almashtir</button>

       {odamlar.map((item) => (
          <div key={item.id}>
            {item.name}
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </div>
       ))}


    </div>
  );
}

export default App;
