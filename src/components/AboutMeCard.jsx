function AboutMeCard() {
    const name = "Angus";
    const bio = "desc";
    const fFact = "i am human";
    const emoji = "🥹";

    return (
        <div className="aboutcard">
            <span style={{ fontSize: "48px" }}>{emoji}</span>
            <h3>{name}</h3>
            <p>{bio}</p>
            <p>{fFact}</p>
        </div>
    );
}

export default AboutMeCard;