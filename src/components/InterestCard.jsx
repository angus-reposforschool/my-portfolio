function InterestCard() {
    const hobby = "sleep";
    const desc = "sleep is nice";
    const rating = "10/10"
    const emoji = "🛏️";

    return (
        <div className="aboutcard">
            <span style={{ fontSize: "48px" }}>{emoji}</span>
            <h3>{hobby}</h3>
            <p>{rating}</p>
            <p>{desc}</p>
        </div>
    );
}

export default InterestCard;