import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourse } from "../api";

export default function Checkout() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [enrolled, setEnrolled] = useState(false);
  const navigate = useNavigate();

  // Fetch course and pre-fill user info
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await getCourse(id);
        setCourse(res.data);

        const token = localStorage.getItem("learnify_token");
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          setUser({
            name: payload.user.name || "",
            email: payload.user.email || "",
            phone: payload.user.phone || "",
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchCourse();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  // Handle payment & enrollment
  const handlePayment = async () => {
    try {
      const paymentData = {
        amount: course.price,
        transactionId: `TXN-${Date.now()}`, // dummy transaction id
        name: user.name,
        email: user.email,
        phone: user.phone
      };

      // Make API call to backend
      const res = await fetch(`http://localhost:5000/api/progress/${id}/payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("learnify_token")}`,
        },
        body: JSON.stringify(paymentData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Payment successful!");
        setEnrolled(true);
        navigate(`/course/${id}`); // Redirect to course view
      } else {
        alert(data.msg || "Payment failed");
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed: " + err.message);
    }
  };

  if (!course) return <p>Loading...</p>;

  const isFree = course.price <= 0;

  return (
    <div className="container">
      <h2>Checkout: {course.title}</h2>
      <p>Price: ₹{course.price}</p>

      <div style={{ marginTop: 20 }}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleInputChange}
            placeholder="Enter your name"
          />
        </label>
        <br />
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
          />
        </label>
        <br />
        <label>
          Phone:
          <input
            type="text"
            name="phone"
            value={user.phone}
            onChange={handleInputChange}
            placeholder="Enter your phone"
          />
        </label>
      </div>

      <div style={{ marginTop: 20 }}>
        {isFree ? (
          <button onClick={() => navigate(`/course/${id}`)}>Open Course</button>
        ) : (
          <button onClick={handlePayment} disabled={enrolled}>
            {enrolled ? "Enrolled" : "Pay & Enroll"}
          </button>
        )}
      </div>
    </div>
  );
}
