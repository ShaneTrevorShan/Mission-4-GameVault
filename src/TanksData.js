import CharSaintChamond from "./assets/Tanks/Light Tanks/Char Saint-Chamond.png";
import LKII from "./assets/Tanks/Light Tanks/Leichter Kampfwagen II (LKII).png";
import Panzer1 from "./assets/Tanks/Light Tanks/Panzer 1.png";
import Type95 from "./assets/Tanks/Light Tanks/Type 95 Ha-Go.png";
import T11 from "./assets/Tanks/Light Tanks/T-11.png";
import Panther from "./assets/Tanks/Medium Tanks/Panther.png";
import MarkA from "./assets/Tanks/Medium Tanks/Medium Mark A Whippet.png";
import MarkC from "./assets/Tanks/Medium Tanks/Mark C Hornet.png";
import T34 from "./assets/Tanks/Medium Tanks/T-34.png";
import Type3 from "./assets/Tanks/Medium Tanks/Type 3 Chi-Nu.png";
import KV1 from "./assets/Tanks/Heavy Tanks/KV-1.png";
import Tiger1 from "./assets/Tanks/Heavy Tanks/Tiger 1.png";
import KingTiger from "./assets/Tanks/Heavy Tanks/King Tiger.png";
import Leopard from "./assets/Tanks/Main Battle Tanks/Leopard.png";
import Abrams from "./assets/Tanks/Main Battle Tanks/Abrams.png";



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
        id: "LT2",
        photo: LKII,
        name: "Leichter Kampfwagen II (LKII)",
        type: "Light Tank",
        country: "Germany",
        era: "WW1",
        year: 1918,
        rating: 4,
    },
    {
        id: "LT3",
        photo: Panzer1,
        name: "Panzerkampfwagen I (Panzer 1)",
        type: "Light Tank",
        country: "Germany",
        era: "WW1",
        year: 1933,
        rating: 5,
    },
    {
        id: "LT4",
        photo: Type95,
        name: "Type 95 Ha-Go",
        type: "Light Tank",
        country: "Japan",
        era: "WW2",
        year: 1933,
        rating: 5,
    },
    {
        id: "LT5",
        photo: T11,
        name: "T-11 (LT vz. 35)",
        type: "Light Tank",
        country: "Bulgaria",
        era: "WW2",
        year: 1940,
        rating: 5,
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
        id: "MT2",
        photo: MarkA,
        name: "Mark A Whippet",
        type: "Medium Tank",
        country: "United Kingdom",
        era: "WW1",
        year: 1917,
        rating: 5,
    },
    {
        id: "MT3",
        photo: MarkC,
        name: "Mark C Hornet",
        type: "Medium Tank",
        country: "United Kingdom",
        era: "WW1",
        year: 1918,
        rating: 4,
    },
    {
        id: "MT4",
        photo: T34,
        name: "T-34",
        type: "Medium Tank",
        country: "Soviet Union",
        era: "WW2",
        year: 1943,
        rating: 5,
    },
    {
        id: "MT5",
        photo: Type3,
        name: "Type 3 Chi-Nu",
        type: "Medium Tank",
        country: "Japan",
        era: "WW2",
        year: 1944,
        rating: 3,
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
    {
        id: "HT2",
        photo: Tiger1,
        name: "Panzerkampfwagen VI Tiger (Tiger 1)",
        type: "Heavy Tank",
        country: "Germany",
        era: "WW2",
        year: 1942,
        rating: 4,
    },
    {
        id: "HT3",
        photo: KingTiger,
        name: "Panzerkampfwagen Tiger (Tiger 2 or King Tiger)",
        type: "Heavy Tank",
        country: "Germany",
        era: "WW2",
        year: 1942,
        rating: 5,
    },
    {
        id: "MBT1",
        photo: Leopard,
        name: "Kampfpanzer Leopard",
        type: "Main Battle Tank",
        country: "Germany",
        era: "Modern Warfare",
        year: 1955,
        rating: 4,
    },
    {
        id: "MBT2",
        photo: Abrams,
        name: "M1E1 Abrams",
        type: "Main Battle Tank",
        country: "USA",
        era: "Modern Warfare",
        year: 1979,
        rating: 3,
    },

]

export default tankData;