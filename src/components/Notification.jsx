import React, { useEffect, useState } from "react";

function Notification({ message, type, onClose }) {
  const [autoMessage, setAutoMessage] = useState("");
  const [autoType, setAutoType] = useState("info");
  const [shownIds, setShownIds] = useState([]); // ✅ prevent duplicates

  const finalMessage = message || autoMessage;
  const finalType = type || autoType;

  if (!finalMessage) return null;

  const bgColor =
    finalType === "success"
      ? "#4CAF50"
      : finalType === "error"
      ? "#f44336"
      : "#333";

  // ✅ AUTO CLOSE AFTER 3 SECONDS
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose();
      setAutoMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [finalMessage, onClose]);

  // ✅ ASK NOTIFICATION PERMISSION
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // ✅ FETCH REMINDERS FROM BACKEND (FIXED)
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://127.0.0.1:8000/reminders/check", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.alerts && data.alerts.length > 0) {
          // ✅ get new alert only
          const newAlert = data.alerts.find(
            (a) => !shownIds.includes(a.id)
          );

          if (newAlert) {
            setAutoMessage(newAlert.message);
            setAutoType("success");

            // 🔔 Browser notification
            if (
              "Notification" in window &&
              Notification.permission === "granted"
            ) {
              new Notification("⏰ Reminder", {
                body: newAlert.message,
              });
            }

            // 🔊 sound
            new Audio(
              "https://www.soundjay.com/buttons/sounds/button-3.mp3"
            ).play();

            // mark as shown
            setShownIds((prev) => [...prev, newAlert.id]);
          }
        }
      } catch (err) {
        console.error("Notification error:", err);
      }
    };

    fetchAlerts();

    // ✅ FIX: check every second (instead of 30 sec)
    const interval = setInterval(fetchAlerts, 5000);

    return () => clearInterval(interval);
  }, [shownIds]);

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        background: bgColor,
        color: "white",
        padding: "12px 20px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        zIndex: 1000,
      }}
    >
      🔔 {finalMessage}

      <button
        onClick={() => {
          if (onClose) onClose();
          setAutoMessage("");
        }}
        style={{
          marginLeft: "10px",
          background: "transparent",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        ✖
      </button>
    </div>
  );
}

export default Notification;