import Tank from "./Tank.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import tankCat from "./assets/Tank Cat.png";

function App() {
  return (
    <Tank
      photo={tankCat}
      name="Tank Cat"
      type="Light Tank"
      country="Russia"
      era="Modern"
      year={2020}
      rating={5}
    />
  );
}

export default App;
