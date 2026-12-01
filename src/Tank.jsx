function Tank({ photo, name, type, country, era, year, rating }) {
    return (
        <div className="tank-card border border-dark p-2 rounded shadow" style={{ maxWidth: "500px", height: "auto" }}>
            <div className="tank-photo-frame">
                <img className="img-fluid" style={{ maxWidth: "100%", height: "auto", backgroundImage: "url('/public/Camo Photo Background.png')", backgroundSize: "cover", backgroundPosition: "center" }} src={photo} alt={name} />
            </div>
            <h2>{name}</h2>
            <h3>Type: {type}</h3>
            <p>Country: {country}</p>
            <p>Era: {era} | Year: {year}</p>
            <p>Rating: {rating}</p>
        </div >
    );
}

export default Tank;