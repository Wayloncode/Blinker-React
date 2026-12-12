const CharacterCard = ({ character, onClick }) => {
  return (
    <div className="character" onClick={onClick}>
      <div className="character__card">
        <figure className="character__img--wrapper">
          <img src={`https://genshin-api-f73a.onrender.com/characters/${character.id}/icon`} alt="" className="character__img" />
          </figure>
        <div className="character__text">
          <h3 className="character__name">{character.name}</h3>
          <div className="vision__container">
            <img src={`https://genshin-api-f73a.onrender.com/elements/${character.vision.toLowerCase()}/icon`} className="vision__img" />
            <p className="character__vision">{character.vision}</p>
          </div>
          <div className="nation__container">
            <img src={`https://genshin-api-f73a.onrender.com/nations/${character.nation.toLowerCase()}/icon`} className="nation__img" />
            <p className="character__nation">{character.nation}</p>
          </div>
          <p className="character__weapon">{character.weapon}</p>
          <p className="character__release">{character.release}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
