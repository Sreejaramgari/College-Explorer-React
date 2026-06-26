import { useEffect, useState } from "react";
import api from "../services/api";
import CollegeCard from "../components/CollegeCard";
import { Link } from "react-router-dom";

function Colleges() {

  const [colleges, setColleges] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [location, setLocation] =
    useState("All");

  const [fees, setFees] =
    useState("All");

  const [sort, setSort] =
    useState("");

  useEffect(() => {
    getColleges();
  }, []);

  async function getColleges() {
    try {
      const response = await api.get(
        "/colleges"
      );

      setColleges(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  async function deleteCollege(id) {

    await api.delete(
      `/colleges/${id}`
    );

    setColleges(
      colleges.filter(
        college =>
          college.id !== id
      )
    );
  }

  const filteredColleges =
    colleges.filter(college => {

      const searchMatch =
        college.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const locationMatch =
        location === "All" ||
        college.location === location;

      let feesMatch = true;

      if (fees === "Low") {
        feesMatch = college.fees <= 100000;
      }

      if (fees === "Medium") {
        feesMatch =
          college.fees > 100000 &&
          college.fees <= 300000;
      }

      if (fees === "High") {
        feesMatch =
          college.fees > 300000;
      }

      return (
        searchMatch &&
        locationMatch &&
        feesMatch
      );

    });

  let finalColleges =
    [...filteredColleges];

  if (sort === "ranking") {

    finalColleges.sort(
      (a, b) =>
        a.ranking - b.ranking
    );

  }

  if (sort === "feesHigh") {

    finalColleges.sort(
      (a, b) =>
        b.fees - a.fees
    );

  }

  if (sort === "feesLow") {

    finalColleges.sort(
      (a, b) =>
        a.fees - b.fees
    );

  }

  return (
    <>

      <h1>Popular Colleges</h1>

      <Link
        to="/add-college"
        className="add-btn"
      >
        Add College
      </Link>

      <div className="filters">

        <input
          type="text"
          placeholder="Search College..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        >
          <option>All</option>
          <option>Hyderabad</option>
          <option>Vellore</option>
          <option>Tiruchirappalli</option>
        </select>

        <select
          value={fees}
          onChange={(e) =>
            setFees(e.target.value)
          }
        >
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">
            Sort By
          </option>

          <option value="ranking">
            Best Ranking
          </option>

          <option value="feesLow">
            Fees Low to High
          </option>

          <option value="feesHigh">
            Fees High to Low
          </option>

        </select>

      </div>

      <div className="colleges">

        {
          finalColleges.length > 0 ?

            finalColleges.map(
              (college) => (

                <CollegeCard
                  key={college.id}
                  college={college}
                  onDelete={deleteCollege}
                />

              )
            )

            :

            <h2>No Colleges Found</h2>

        }

      </div>

    </>
  );
}

export default Colleges;