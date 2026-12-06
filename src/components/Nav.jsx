import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

const Nav = () => {
    const [searchValue, setSearchValue] = useState();

    async function search() {
        console.log(searchValue);
    }
  return (
      <div className="container">
        <div className="row">
          <header>
            <div className="header__description">Browse Genshin Characters</div>
            <div className="search__bar">
              <input
                autoComplete="off"
                type="text"
                placeholder="Search for characters by name, vision, or weapon type"
                onChange={(event)=>{setSearchValue(event.target.value)}}
              />
              <FontAwesomeIcon icon={faMagnifyingGlass} className="purple" onClick={search}></FontAwesomeIcon>
            </div>
          </header>
        </div>
      </div>
  );
};

export default Nav;
