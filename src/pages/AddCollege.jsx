import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddCollege() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    ranking: "",
    fees: "",
    image: "",
    description: "",
    courses: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newCollege = {
      ...formData,
      ranking: Number(formData.ranking),
      fees: Number(formData.fees),
      courses: formData.courses
        .split(",")
        .map(course => course.trim())
    };

    await api.post(
      "/colleges",
      newCollege
    );

    navigate("/colleges");
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="College Name"
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          onChange={handleChange}
        />

        <input
          type="number"
          name="ranking"
          placeholder="Ranking"
          onChange={handleChange}
        />

        <input
          type="number"
          name="fees"
          placeholder="Fees"
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          type="text"
          name="courses"
          placeholder="Courses (comma separated)"
          onChange={handleChange}
        />

        <button className="submit-btn">
          Add College
        </button>

      </form>
    </div>
  );
}

export default AddCollege;