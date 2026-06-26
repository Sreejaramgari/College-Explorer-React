import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EditCollege() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    ranking: "",
    nirfRanking: "",
    established: "",
    type: "",
    naac: "",
    fees: "",
    students: "",
    placements: "",
    averagePackage: "",
    highestPackage: "",
    hostel: "",
    website: "",
    image: "",
    description: "",
    courses: ""
  });

  useEffect(() => {
    getCollege();
  }, []);

  async function getCollege() {
    const response = await api.get(
      `/colleges/${id}`
    );

    setFormData({
      ...response.data,
      courses: response.data.courses.join(", ")
    });
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const updatedCollege = {
      ...formData,
      ranking: Number(formData.ranking),
      nirfRanking: Number(formData.nirfRanking),
      established: Number(formData.established),
      fees: Number(formData.fees),
      students: Number(formData.students),
      placements: Number(formData.placements),
      courses: formData.courses
        .split(",")
        .map(course => course.trim())
    };

    await api.put(
      `/colleges/${id}`,
      updatedCollege
    );

    navigate("/colleges");
  }

  return (
    <div className="form-container">
      <h2>Edit College</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="College Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
        />

        <input
          type="number"
          name="ranking"
          placeholder="Ranking"
          value={formData.ranking}
          onChange={handleChange}
        />

        <input
          type="number"
          name="nirfRanking"
          placeholder="NIRF Ranking"
          value={formData.nirfRanking}
          onChange={handleChange}
        />

        <input
          type="number"
          name="established"
          placeholder="Established Year"
          value={formData.established}
          onChange={handleChange}
        />

        <input
          type="text"
          name="type"
          placeholder="College Type"
          value={formData.type}
          onChange={handleChange}
        />

        <input
          type="text"
          name="naac"
          placeholder="NAAC Grade"
          value={formData.naac}
          onChange={handleChange}
        />

        <input
          type="number"
          name="fees"
          placeholder="Annual Fees"
          value={formData.fees}
          onChange={handleChange}
        />

        <input
          type="number"
          name="students"
          placeholder="Students"
          value={formData.students}
          onChange={handleChange}
        />

        <input
          type="number"
          name="placements"
          placeholder="Placement Percentage"
          value={formData.placements}
          onChange={handleChange}
        />

        <input
          type="text"
          name="averagePackage"
          placeholder="Average Package"
          value={formData.averagePackage}
          onChange={handleChange}
        />

        <input
          type="text"
          name="highestPackage"
          placeholder="Highest Package"
          value={formData.highestPackage}
          onChange={handleChange}
        />

        <input
          type="text"
          name="hostel"
          placeholder="Hostel Facility"
          value={formData.hostel}
          onChange={handleChange}
        />

        <input
          type="text"
          name="website"
          placeholder="Website"
          value={formData.website}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="text"
          name="courses"
          placeholder="Courses (comma separated)"
          value={formData.courses}
          onChange={handleChange}
        />

        <button className="submit-btn">
          Update College
        </button>

      </form>
    </div>
  );
}

export default EditCollege;