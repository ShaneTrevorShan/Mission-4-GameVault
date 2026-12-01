import { useState } from "react";
import Tank from "./Tank.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import CharSaintChamond from "./assets/Tanks/Light Tanks/Char Saint-Chamond.png";
import Panther from "./assets/Tanks/Medium Tanks/Panther.png";
import KV1 from "./assets/Tanks/Heavy Tanks/KV-1.png";

const tankData = [
  {
    id: "LT1",
    photo: CharSaintChamond,
    name: "Char Saint-Chamond",
    type: "Light Tank",
    country: "France",
    era: "WW1",
    year: 1917,
    rating: 3,
  },
  {
    id: "MT1",
    photo: Panther,
    name: "Panther",
    type: "Medium Tank",
    country: "Germany",
    era: "WW2",
    year: 1943,
    rating: 5,
  },
  {
    id: "HT1",
    photo: KV1,
    name: "KV-1",
    type: "Heavy Tank",
    country: "Soviet Union",
    era: "WW2",
    year: 1939,
    rating: 4,
  },
]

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

  return (
    <>
      <div className="button-group d-flex justify-content-center mt-5 gap-3" style={{ flexWrap: "wrap" }}>
        <button onClick={() => setTypeFilter("All")}>All</button>
        <button onClick={() => setTypeFilter("Light Tank")}>Light Tanks</button>
        <button onClick={() => setTypeFilter("Medium Tank")}>Medium Tanks</button>
        <button onClick={() => setTypeFilter("Heavy Tank")}>Heavy Tanks</button>
        <button onClick={() => setTypeFilter("Main Battle Tank")}>Main Battle Tanks</button>
      </div>
      <p className="m-4">{displayTanks.length === 1 ? "1 tank found." : displayTanks.length > 1 ? `${displayTanks.length} tanks found.` : "0 tank found."}</p>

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
