import { useState } from "react";

function AddTank() {
    const [rating, setRating] = useState(0);

    return (
        <form>
            <h1>Add a new tank!</h1>
            <label htmlFor="tank-name">Name: </label>
            <input id="tank-name" type="text" placeholder="Tank Name" />
            <label htmlFor="tank-type">Type: </label>
            <select id="tank-type">
                <option>Light Tank</option>
                <option>Medium Tank</option>
                <option>Heavy Tank</option>
                <option>Main Battle Tank</option>
            </select>
            <label htmlFor="tank-country">Country: </label>
            <input id="tank-country" type="text" placeholder="Country" />
            <label htmlFor="tank-era">Era: </label>
            <select id="tank-era">
                <option>WW1</option>
                <option>WW2</option>
                <option>Modern Warfare</option>
            </select>
            <label htmlFor="tank-year">Year: </label>
            <input id="tank-year" type="number" placeholder="Year of production" />
            <label htmlFor="tank-photo">Photo: </label>
            <input id="tank-photo" type="file" accept="image/*" />
            <div>
                <p>Rating: </p>
                {[1, 2, 3, 4, 5].map((value) => (
                    <button key={value} type="button" onClick={() => setRating(value)}>
                        {value <= rating ? "🎖️" : "○"}
                    </button>
                ))}
            </div>
            <button type="submit">Tank Away!</button>
        </form>
    );
}

export default AddTank;