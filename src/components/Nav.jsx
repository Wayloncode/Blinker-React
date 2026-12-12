import blinkerLogo from "../assets/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Nav = ({ data, onSearch, setLoading, setText }) => {
  const [searchValue, setSearchValue] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  function redirect() {
    if (location.pathname !== "/") {
      navigate("/");
    }
  }

  function search() {
    const filteredData = data.filter((character) =>
      character.name.toUpperCase().includes(searchValue.toUpperCase()),
    );
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 300);
    onSearch(filteredData);
    setText(searchValue);
    redirect();
  }

  return (
    <section id="landing">
      <div className="row">
        <nav>
          <div className="nav__logo">
            <figure className="nav__logo--wrapper">
              <img src={blinkerLogo} alt="" className="nav__logo--img" />
            </figure>
            <div className="nav__logo--title">blinker</div>
          </div>
          <ul className="nav__links">
            <li className="nav__li">
              <a href="/" className="nav__link link__hover-effect">
                Home
              </a>
            </li>
            <li className="nav__li">
              <a href="" className="nav__link link__hover-effect">
                Explore Genshin
              </a>
            </li>
            <li className="nav__li disabled">
              <a className="nav__link purple nav__link--primary">
                CONTACT
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container">
        <div className="row">
          <header>
            <div className="header__description">Browse Genshin Characters</div>
            <div className="search__bar">
              <input
                autoComplete="off"
                type="text"
                placeholder="Search for characters by name, vision, or weapon type"
                onChange={(event) => {
                  setSearchValue(event.target.value);
                }}
                onKeyUp={(event) => {
                  event.key === "Enter" && search();
                }}
              />
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="purple"
                onClick={search}
              ></FontAwesomeIcon>
            </div>
          </header>
        </div>
      </div>
    </section>
  );
};

export default Nav;
