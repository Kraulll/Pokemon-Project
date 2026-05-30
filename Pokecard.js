function Pokecard({ name, type, image, base_experience }) {
  return (
    <div className={`Pokecard ${type}`}>
      <h2>{name}</h2>
      <img src={image} alt={name} />
      <p>Type: {type}</p>
      <p>EXP: {base_experience}</p>
    </div>
  );
}
