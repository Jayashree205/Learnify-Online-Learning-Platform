import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourse, updateCourse } from "../api";
import { useCourses } from "../context/CourseContext"; // ✅ fixed

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCourses } = useCourses();

  const [form, setForm] = useState({ title: "", description: "", price: 0 });

  useEffect(() => {
    getCourse(id).then((res) => setForm(res.data)).catch(console.error);
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateCourse(id, form);
      setCourses((prev) =>
        prev.map((c) => (c._id === id ? res.data : c))
      );
      navigate("/");
    } catch (err) {
      alert("Update failed!");
    }
  };

  return (
    <div>
      <h2>Edit Course</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Course Title"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
        />
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
