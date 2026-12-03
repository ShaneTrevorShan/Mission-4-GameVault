import { useState } from "react";
import Tank from "./Tank.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import tankData from "./TanksData.js";
import TankCat from "/public/Tank Cat.png";

function App() {
  const [tanks, setTanks] = useState(tankData);
  const [typeFilter, setTypeFilter] = useState("All");
  const displayTanks = typeFilter === "All" ? tanks : tanks.filter((tank) => (tank.type === typeFilter));

  return (
    <>
      <header className="header mt-3">
        <img src={TankCat} alt="Tank Cat" />
        <h1>Tank-O'-Nation</h1>
      </header>

      <div className="button-group d-flex justify-content-center mt-5 gap-3" style={{ flexWrap: "wrap" }}>
        <button onClick={() => setTypeFilter("All")}>All</button>
        <button onClick={() => setTypeFilter("Light Tank")}>Light Tanks</button>
        <button onClick={() => setTypeFilter("Medium Tank")}>Medium Tanks</button>
        <button onClick={() => setTypeFilter("Heavy Tank")}>Heavy Tanks</button>
        <button onClick={() => setTypeFilter("Main Battle Tank")}>Main Battle Tanks</button>
      </div>
      <p className="result d-flex justify-content-center mt-4 mb-0 mx-1" style={{ fontSize: "2.25rem", fontWeight: "bolder" }}>
        {displayTanks.length === 1 ? "1 tank in the Vault:" : displayTanks.length > 1 ? `${displayTanks.length} tanks in the Vault:` : "-Nothing in the Vault-"}
      </p>
      <hr className="divider" />
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 d-flex justify-content-center">
        {displayTanks.map((tank) => (
          <div className="col" key={tank.id}>
            <Tank
              photo={tank.photo}
              name={tank.name}
              type={tank.type}
              country={tank.country}
              era={tank.era}
              year={tank.year}
              rating={tank.rating}
            />
          </div>
        ))}
      </div>
      <hr className="divider-footer" />
      <footer className="footer">Source and credits to {" "}<a href="https://tanks-encyclopedia.com" target="_blank" rel="noopener noreferrer">Tanks Encyclopedia</a>.</footer>

    </>
  );
}

export default App;
