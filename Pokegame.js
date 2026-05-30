function Pokegame() {
  const pokemonList = [
    { id: 4, name: "Charmander", type: "fire", base_experience: 62, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" },
    { id: 7, name: "Squirtle", type: "water", base_experience: 63, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" },
    { id: 11, name: "Metapod", type: "bug", base_experience: 72, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/11.png" },
    { id: 12, name: "Butterfree", type: "flying", base_experience: 178, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/12.png" },
    { id: 25, name: "Pikachu", type: "electric", base_experience: 112, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" },
    { id: 39, name: "Jigglypuff", type: "normal", base_experience: 95, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png" },
    { id: 94, name: "Gengar", type: "poison", base_experience: 225, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png" },
    { id: 133, name: "Eevee", type: "normal", base_experience: 65, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png" },
  ];

  // Randomly divide into two hands
  let hand1 = [];
  let hand2 = [...pokemonList];
  while (hand1.length < hand2.length) {
    const randIdx = Math.floor(Math.random() * hand2.length);
    const randPokemon = hand2.splice(randIdx, 1)[0];
    hand1.push(randPokemon);
  }

  // Calculate total experience
  const exp1 = hand1.reduce((exp, p) => exp + p.base_experience, 0);
  const exp2 = hand2.reduce((exp, p) => exp + p.base_experience, 0);

  return (
    <div className="Pokegame">
      <h1>Pokegame</h1>
      <Pokedex pokemon={hand1} totalExp={exp1} isWinner={exp1 > exp2} />
      <Pokedex pokemon={hand2} totalExp={exp2} isWinner={exp2 > exp1} />
    </div>
  );
}
