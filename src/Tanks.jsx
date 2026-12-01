function Tank({ photo, name, type, country, era, year, rating }) {
    return (
        <div>
            <img src={photo} alt={name} />
            <h2>{name}</h2>
            <h3>Type: {type}</h3>
            <p>Country: {country}</p>
            <p>Era: {era}</p>
            <p>Year: {year}</p>
            <p>Rating: {rating}</p>
        </div>
    );
}

export default Tank;