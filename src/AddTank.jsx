import { useState } from "react";

function AddTank({ onAddTank }) {
    const [rating, setRating] = useState(0);

    function formSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);


    }

    return (
        <form onSubmit={formSubmit}>
            <h1>Add a new tank!</h1>
            <label htmlFor="tank-name">Name: </label>
            <input id="tank-name" name="tankName" type="text" placeholder="Tank Name" />
            <label htmlFor="tank-type">Type: </label>
            <select id="tank-type" name="tankType">
                <option>Light Tank</option>
                <option>Medium Tank</option>
                <option>Heavy Tank</option>
                <option>Main Battle Tank</option>
            </select>
            <label htmlFor="tank-country">Country: </label>
            <input id="tank-country" name="tankCountry" type="text" placeholder="Country" />
            <label htmlFor="tank-era">Era: </label>
            <select id="tank-era" name="tankEra">
                <option>WW1</option>
                <option>WW2</option>
                <option>Modern Warfare</option>
            </select>
            <label htmlFor="tank-year">Year: </label>
            <input id="tank-year" name="tankYear" type="number" placeholder="Year of production" />
            <label htmlFor="tank-photo">Photo: </label>
            <input id="tank-photo" name="tankPhoto" type="file" accept="image/*" />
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