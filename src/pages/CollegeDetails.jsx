import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function CollegeDetails() {
  const { id } = useParams();

  const [college, setCollege] = useState(null);

  useEffect(() => {
    getCollege();
  }, []);

  async function getCollege() {
    try {
      const response = await api.get(
        `/colleges/${id}`
      );

      setCollege(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!college) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img
        src={college.image}
        alt={college.name}
      />

      <h1>{college.name}</h1>

      <p>{college.description}</p>

      <h3>Location</h3>
      <p>{college.location}</p>

      <h3>Ranking</h3>
      <p>#{college.ranking}</p>

      <h3>NIRF Ranking</h3>
      <p>#{college.nirfRanking}</p>

      <h3>Established</h3>
      <p>{college.established}</p>

      <h3>College Type</h3>
      <p>{college.type}</p>

      <h3>NAAC Grade</h3>
      <p>{college.naac}</p>

      <h3>Annual Fees</h3>
      <p>₹ {college.fees}</p>

      <h3>Total Students</h3>
      <p>{college.students}</p>

      <h3>Placement Percentage</h3>
      <p>{college.placements}%</p>

      <h3>Average Package</h3>
      <p>{college.averagePackage}</p>

      <h3>Highest Package</h3>
      <p>{college.highestPackage}</p>

      <h3>Hostel Facility</h3>
      <p>{college.hostel}</p>

      <h3>Official Website</h3>
      <p>
        <a
          href={college.website}
          target="_blank"
          rel="noreferrer"
        >
          Visit Website
        </a>
      </p>

      <h3>Courses Offered</h3>

      <ul>
        {college.courses.map(
          (course, index) => (
            <li key={index}>
              {course}
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default CollegeDetails;