import CharacterCard from "./CharacterCard";
import paimonPNG from "../assets/paimon.png";
import SkeletonCard from "./SkeletonCard";
import { useNavigate } from "react-router-dom";

const Home = ({ data, setFilteredData, loading, text }) => {
  const navigate = useNavigate();
  
  function sortData(criteria) {
    if (criteria === "ALPHABETICAL") {
      setFilteredData([...data].sort((a, b) => a.name.localeCompare(b.name)));
    } else if (criteria === "REVERSE_ALPHABETICAL") {
      setFilteredData([...data].sort((a, b) => b.name.localeCompare(a.name)));
    } else if (criteria === "NEWEST") {
      setFilteredData(
        [...data].sort((a, b) => b.release.localeCompare(a.release)),
      );
    }
  }

  return (
    <section id="search">
      <div className="container">
        <div className="row">
          <div className="filter__container">
            <h1 className="search__title">
              Search results {!!text ? `for "${text}"` : null}:
            </h1>
            <select
              id="filter"
              defaultValue=""
              onChange={(event) => sortData(event.target.value)}
            >
              <option value="" disabled>
                Sort
              </option>
              <option value="ALPHABETICAL">A-Z</option>
              <option value="REVERSE_ALPHABETICAL">Z-A</option>
              <option value="NEWEST">Release Date</option>
            </select>
          </div>
          <div className="result__container">
            <div className="characters">
              {data[0] === null ? (
                "before search"
              ) : data.length === 0 ? (
                <div className="no__result--container">
                  <img src={paimonPNG} className="no__result--img" alt="" />
                  <h3 className="no__result--text">
                    Could not find any matches related to your search.
                  </h3>
                </div>
              ) : (
                data
                  .slice(0, 6)
                  .map((char) =>
                    loading ? (
                      <SkeletonCard key={char.id} />
                    ) : (
                      <CharacterCard
                        character={char}
                        key={char.id}
                        onClick={() => {navigate(`/${char.name}`)}}
                      />
                    ),
                  )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
