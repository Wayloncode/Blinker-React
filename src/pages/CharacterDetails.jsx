import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import BannerSkeleton from "../components/BannerSkeleton";

const CharacterDetails = () => {
  const { character } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [portrait, setPortrait] = useState("");
  const [loading, setLoading] = useState(false);

  async function getData() {
    setLoading(true);
    const [{ data: charData }, { data: imageData }] = await Promise.all([
      axios.get(
        `https://genshin-api-f73a.onrender.com/characters/${character}`,
      ),
      axios.get(
        `https://genshin-api-f73a.onrender.com/characters/${character.toLocaleLowerCase()}/card`,
        { responseType: "blob" },
      ),
    ]);
    setData(charData);
    const imageURL = window.URL.createObjectURL(imageData);
    setPortrait(imageURL);
    setLoading(false);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="container">
        <div className="row">
          <h1
            className="search__title back"
            onClick={() => {
              navigate("/");
            }}
          >
            ← Back
          </h1>
          {loading ? (
            <BannerSkeleton />
          ) : (
            <div className="details__container">
              <div className="banner__wrapper">
                <img src={portrait} alt="" className="char__portrait" />
              </div>

              <div className="text__container">
                <div className="character__deets">
                  <h3>Name</h3>
                  <p>{data.name}</p>
                </div>
                <div className="character__deets">
                  <h3>Title</h3>
                  <p>{data.title}</p>
                </div>
                <div className="character__deets">
                  <h3>Vision</h3>
                  <p>{data.vision}</p>
                </div>
                <div className="character__deets">
                  <h3>Weapon</h3>
                  <p>{data.weapon}</p>
                </div>
                <div className="character__deets">
                  <h3>Nation</h3>
                  <p>{data.nation}</p>
                </div>
                <div className="character__deets">
                  <h3>Affiliation</h3>
                  <p>{data.affiliation}</p>
                </div>
                <div className="character__deets">
                  <h3>Rarity</h3>
                  <p className="rarity">{data.rarity}</p>
                  <FontAwesomeIcon
                    icon={faStar}
                    className={data.rarity === 4 ? "purple" : "yellow"}
                  ></FontAwesomeIcon>
                </div>
                <div className="character__deets">
                  <h3>Constellation</h3>
                  <p>{data.constellation}</p>
                </div>
                <div className="character__deets">
                  <h3>Description</h3>
                  <p>{data.description}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CharacterDetails;
