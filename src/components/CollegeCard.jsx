import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";
function CollegeCard({ college}) {
   const dispatch = useDispatch();

  function handleFavorite() {
    dispatch(
      addFavorite(college)
    );
  }
  return (
    <div className="card">
      <img
        src={college.image}
        alt={college.name}
      />

      <h3>{college.name}</h3>

      <p>{college.location}</p>

      <p>Ranking: #{college.ranking}</p>

      <p>₹{college.fees}</p>

      <div className="card-actions">
  <Link
    className="view-btn"
    to={`/colleges/${college.id}`}
  >
    View
  </Link>

  <Link
    className="edit-btn"
    to={`/edit-college/${college.id}`}
  >
    Edit
  </Link>

  <button
    className="delete-btn"
    onClick={() => onDelete(college.id)}
  >
    Delete
  </button>

   <button className="favorite-btn"onClick={handleFavorite}>
        Add To Favorites
      </button>

</div>
    </div>
  );
}

export default CollegeCard;
