function Card() {
    const title = "Title";
    const desc = "desc";
    const emoji = "✨";

    return (
        <div className="card">
            <span style={{ fontSize: "48px" }}>{emoji}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    );
}

export default Card;