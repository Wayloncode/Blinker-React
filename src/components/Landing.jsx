import blinkerLogo from "../assets/logo.png";

const Landing = () => {
  return (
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
            <a href="" className="nav__link link__hover-effect">
              Home
            </a>
          </li>
          <li className="nav__li">
            <a href="" className="nav__link link__hover-effect">
              Explore Genshin
            </a>
          </li>
          <li className="nav__li">
            <a href="" className="nav__link purple nav__link--primary">
              CONTACT
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Landing;
