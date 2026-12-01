function Tank({ photo, name, type, country, era, year, rating }) {
    return (
        <div className="tank-card border border-dark p-2 rounded shadow" style={{ maxWidth: "500px", height: "auto" }}>
            <img className="img-fluid" style={{ maxWidth: "100%", height: "auto" }} src={photo} alt={name} />
            <h2>{name}</h2>
            <h3>Type: {type}</h3>
            <p>Country: {country}</p>
            <p>Era: {era} | Year: {year}</p>
            <p>Rating: {rating}</p>
        </div>
    );
}

export default Tank;