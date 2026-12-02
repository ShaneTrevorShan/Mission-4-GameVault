import { useState } from "react";
import Tank from "./Tank.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import AddTank from "./AddTank.jsx";
import tankData from "./TanksData.js";

function App() {
  const [tanks, setTanks] = useState(tankData);
  const [typeFilter, setTypeFilter] = useState("All");
  const displayTanks = typeFilter === "All" ? tanks : tanks.filter((tank) => (tank.type === typeFilter));
  //const [searchTerm, setSearchTerm] = useState("All");
  //const filteredTanks = tanks.filter((tank) => {
  //return tank.name.toLowerCase().includes(searchTerm.toLowerCase());
  //});

  //const result = filteredTanks.length === 0
  //? <p>This tank is no where to be found!</p>
  //: ()

  function formAddTank(newTank) {
    setTanks((currentTanks) => [...currentTanks, newTank]);
  }

  return (
    <>
      <div className="d-flex justify-content-start">
        <AddTank onAddTank={formAddTank} />
      </div>
      <div className="button-group d-flex justify-content-center mt-5 gap-3" style={{ flexWrap: "wrap" }}>
        <button onClick={() => setTypeFilter("All")}>All</button>
        <button onClick={() => setTypeFilter("Light Tank")}>Light Tanks</button>
        <button onClick={() => setTypeFilter("Medium Tank")}>Medium Tanks</button>
        <button onClick={() => setTypeFilter("Heavy Tank")}>Heavy Tanks</button>
        <button onClick={() => setTypeFilter("Main Battle Tank")}>Main Battle Tanks</button>
      </div>
      <p className="result d-flex justify-content-center mt-4 mb-0 mx-1" style={{ fontSize: "2.5rem", fontWeight: "bolder" }}>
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

    </>
  );
}

export default App;
