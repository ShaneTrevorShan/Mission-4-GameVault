function Tank({ photo, name, type, country, era, year, rating }) {
    return (
        <div className="tank-card border border-dark rounded shadow" style={{ maxWidth: "40rem", height: "22rem" }}>
            <h2>{name}</h2>
            <div className="tank-photo-frame my-2" style={{ backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.55)), url('/Camo Photo Background.png')", backgroundSize: "100% 100%", backgroundPosition: "center", }}>
                <img className="img-fluid" src={photo} alt={name} />
            </div>
            <h3>Type: <span className="fst-italic fw-bold">{type}</span></h3>
            <p className="my-0">Country: <span className="fst-italic fw-bold">{country}</span></p>
            <p className="my-0">Era: <span className="fst-italic fw-bold">{era}</span> | Year: <span className="fst-italic fw-bold">{year}</span></p>
            <p className="mb-3">Rating: {rating}
                {[1, 2, 3, 4, 5].map((value) => (<span key={value} style={{ fontSize: "20pt", opacity: value <= rating ? 1 : 0.25 }}>🎖️</span>))}
            </p>
        </div >
    );
}

export default Tank;