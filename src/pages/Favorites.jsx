import React from 'react'
import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  removeFavorite
} from "../features/favoriteSlice";

function Favorites() {

  const dispatch = useDispatch();

  const favorites = useSelector(
    state => state.favorites
  );

  return (

    <div className="favorites-container">

      <h1 className="page-title">
        Favorite Colleges
      </h1>

      {
        favorites.length === 0 ? (

          <div className="empty-favorites">

            <h2>
              No Favorite Colleges
            </h2>

            <p>
              Add colleges from the
              Colleges page.
            </p>

          </div>

        ) : (

          <div className="favorites-grid">

            {
              favorites.map(college => (

                <div
                  key={college.id}
                  className="favorite-card"
                >

                  <img
                    src={college.image}
                    alt={college.name}
                  />

                  <div className="favorite-content">

                    <h2>
                      {college.name}
                    </h2>

                    <p>
                      📍 {college.location}
                    </p>

                    <p>
                      🏆 Ranking #{college.ranking}
                    </p>

                    <p>
                      💰 ₹{college.fees}
                    </p>

                    <button
                      onClick={() =>
                        dispatch(
                          removeFavorite(
                            college.id
                          )
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))
            }

          </div>

        )
      }

    </div>

  );
}

export default Favorites;