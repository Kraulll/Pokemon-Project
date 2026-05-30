function Pokedex({ pokemon, totalExp, isWinner }) {
  const classes = `Pokedex ${isWinner ? "winner" : ""}`;

  return (
    <div className={classes}>
      <h2>Pokedex</h2>
      <p>Total Experience: {totalExp}</p>
      <div className="Pokedex-cards">
        {pokemon.map(p => (
          <Pokecard
            key={p.id}
            name={p.name}
            type={p.type}
            image={p.image}
            base_experience={p.base_experience}
          />
        ))}
      </div>
      <h3 className="Pokedex-winner">
        {isWinner ? "THIS HAND WINS!" : ""}
      </h3>
    </div>
  );
}
