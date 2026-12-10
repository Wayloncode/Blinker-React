import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const SkeletonCard = () => {
  return (
    <div className="character">
      <div className="character__card">
        <figure className="character__img--wrapper image__skeleton">
          <FontAwesomeIcon
            icon={faSpinner}
            className="loading__spinner"
          ></FontAwesomeIcon>
        </figure>
        <div className="character__text">
          <div className="name__skeleton"></div>
          <div className="vision__skeleton"></div>
          <div className="nation__skeleton"></div>
          <div className="weapon__skeleton"></div>
          <div className="release__skeleton"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
