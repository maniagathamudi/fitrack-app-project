import { useEffect, useState } from "react";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [userPlan, setUserPlan] = useState(null);

  const token = localStorage.getItem("token");

  // 🔥 Fetch user plan
  const fetchMyPlan = async () => {
    const res = await fetch("http://127.0.0.1:8000/my-subscription", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!data.detail) {
      const planRes = await fetch("http://127.0.0.1:8000/subscriptions");
      const plans = await planRes.json();

      const current = plans.find(
        (p) => p.id === data.subscription_id
      );

      // ✅ FIX: normalize plan name
      setUserPlan(current?.name?.toLowerCase().trim());
    }
  };

  // 🔥 Fetch doctors
  const fetchDoctors = async () => {
    const res = await fetch("http://127.0.0.1:8000/doctors");
    const data = await res.json();
    setDoctors(data);
  };

  // 🔥 Fetch appointments
  const fetchAppointments = async () => {
    const res = await fetch("http://127.0.0.1:8000/appointments", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setAppointments(data);
  };

  // 🔥 Book appointment
  const bookAppointment = async (doctorId) => {
    await fetch("http://127.0.0.1:8000/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        doctor_id: doctorId,
        appointment_date: "2026-04-20",
        time_slot: "10:00 AM",
      }),
    });

    alert("Appointment Booked ✅");
    fetchAppointments();
  };

  useEffect(() => {
    fetchMyPlan();
    fetchDoctors();
    fetchAppointments();
  }, []);

  // 🚫 BLOCK ACCESS IF NOT PRO
  if (!userPlan || userPlan !== "pro") {
    return (
      <div style={container}>
        <h2 style={{ color: "#ef4444" }}>
          🚫 Upgrade to PRO to access Doctors
        </h2>
      </div>
    );
  }

  return (
    <div style={container}>
      <h2>👨‍⚕️ Doctors</h2>

      {/* Doctors List */}
      <div style={grid}>
        {doctors.map((doc) => (
          <div key={doc.id} style={card}>
            <h3>{doc.name}</h3>
            <p>🩺 {doc.specialization}</p>
            <p>📊 {doc.experience} years</p>
            <p>📧 {doc.contact_info}</p>

            <button
              style={btn}
              onClick={() => bookAppointment(doc.id)}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* Appointments */}
      <h2 style={{ marginTop: "30px" }}>📅 My Appointments</h2>

      {appointments.map((appt) => (
        <div key={appt.id} style={apptCard}>
          <p>
            👨‍⚕️ Doctor:{" "}
            {doctors.find((d) => d.id === appt.doctor_id)?.name ||
              "Unknown"}
          </p>
          <p>📅 {appt.appointment_date}</p>
          <p>⏰ {appt.time_slot}</p>
          <p>📌 {appt.status}</p>
        </div>
      ))}
    </div>
  );
};

export default Doctors;

// ================== STYLES ==================

const container = {
  padding: "20px",
  color: "white",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "15px",
};

const card = {
  background: "rgba(30,41,59,0.9)",
  padding: "15px",
  borderRadius: "10px",
};

const btn = {
  marginTop: "10px",
  padding: "8px",
  background: "#22c55e",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
};

const apptCard = {
  background: "#0f172a",
  padding: "15px",
  borderRadius: "10px",
  marginTop: "10px",
};