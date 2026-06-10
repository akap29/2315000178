import { useState, useEffect } from "react";
import axios from "axios";

const PRIORITY_WEIGHTS = { Placement: 3, Result: 2, Event: 1 };

const BADGE_STYLES = {
  Placement: { background: "#7c3aed", color: "#fff" },
  Result:    { background: "#16a34a", color: "#fff" },
  Event:     { background: "#ea580c", color: "#fff" },
};

function formatTimestamp(ts) {
  try {
    return new Date(ts).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return ts;
  }
}

function NotificationCard({ notification }) {
  return (
    <div style={{
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      padding: "14px 18px",
      marginBottom: "12px",
      background: "#fff",
    }}>
      <span style={{
        ...BADGE_STYLES[notification.Type],
        fontSize: "12px",
        fontWeight: 600,
        padding: "3px 10px",
        borderRadius: "999px",
        display: "inline-block",
        marginBottom: "8px",
      }}>
        {notification.Type}
      </span>
      <p style={{ margin: "0 0 4px", fontSize: "15px", color: "#111827" }}>
        {notification.Message}
      </p>
      <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
        {formatTimestamp(notification.Timestamp)}
      </p>
    </div>
  );
}

function NotificationsPage() {
  const [notifications, setNotifications]         = useState([]);
  const [scoredNotifications, setScoredNotifications] = useState([]);
  const [selectedType, setSelectedType]           = useState("All");
  const [topCount, setTopCount]                   = useState(5);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const response = await axios.get(
          "http://4.224.186.213/evaluation-service/notifications",
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwdXJ3YXIuYWthcnNoYTI5QGdtYWlsLmNvbSIsImV4cCI6MTc4MTA3NjkxNywiaWF0IjoxNzgxMDc2MDE3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNGI3MmIzNjctZWViOC00NjdiLThjOTUtOTQ1NTAxODcyMGRiIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWthcnNoYSBwdXJ3YXIiLCJzdWIiOiI1ODkxYjQ0ZS1jNzJhLTQ5YjQtYmI4Yy05N2VjN2VlZDc5MTYifSwiZW1haWwiOiJwdXJ3YXIuYWthcnNoYTI5QGdtYWlsLmNvbSIsIm5hbWUiOiJha2Fyc2hhIHB1cndhciIsInJvbGxObyI6IjIzMTUwMDAxNzgiLCJhY2Nlc3NDb2RlIjoiUlBzZ1l0IiwiY2xpZW50SUQiOiI1ODkxYjQ0ZS1jNzJhLTQ5YjQtYmI4Yy05N2VjN2VlZDc5MTYiLCJjbGllbnRTZWNyZXQiOiJkZGFtRVlhQkRhdmhBS1B2In0.Bum6kRT02fGii8_jGoadv_wJxh8b1jZH238jGrrJwPM",
            },
          }
        );

        const data = response.data.notifications || [];
        setNotifications(data);

        const scored = [...data]
          .map((n) => ({
            ...n,
            _score:
              (PRIORITY_WEIGHTS[n.Type] || 0) * 100000 -
              (Date.now() - new Date(n.Timestamp).getTime()) / 60000,
          }))
          .sort((a, b) => b._score - a._score);

        setScoredNotifications(scored);
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      }
    }

    fetchNotifications();
  }, []);

  const topFiltered =
    selectedType === "All"
      ? scoredNotifications.slice(0, topCount)
      : scoredNotifications.filter((n) => n.Type === selectedType).slice(0, topCount);

  const allFiltered =
    selectedType === "All"
      ? notifications
      : notifications.filter((n) => n.Type === selectedType);

  const selectStyle = {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    background: "#fff",
    cursor: "pointer",
    outline: "none",
    minWidth: "140px",
  };

  const labelStyle = {
    fontSize: "12px",
    color: "#6b7280",
    marginBottom: "4px",
    display: "block",
  };

  const sectionStyle = {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "28px",
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 20px", fontFamily: "sans-serif" }}>

      <h1 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "24px", color: "#111827" }}>
        Campus Notifications Dashboard
      </h1>

      {/* Controls */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "28px", flexWrap: "wrap" }}>
        <div>
          <label style={labelStyle}>Top N</label>
          <select
            style={selectStyle}
            value={topCount}
            onChange={(e) => setTopCount(Number(e.target.value))}
          >
            <option value={5}>Top 5</option>
            <option value={10}>Top 10</option>
            <option value={15}>Top 15</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Filter by Type</label>
          <select
            style={selectStyle}
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Placement">Placement</option>
            <option value="Result">Result</option>
            <option value="Event">Event</option>
          </select>
        </div>
      </div>

      {/* Top N Section */}
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px", color: "#111827" }}>
        Top {topCount} Priority Notifications
        {selectedType !== "All" && ` — ${selectedType}`}
      </h2>

      <div style={sectionStyle}>
        {topFiltered.length > 0 ? (
          topFiltered.map((n) => <NotificationCard key={n.ID} notification={n} />)
        ) : (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>No notifications found.</p>
        )}
      </div>

      {/* All Notifications Section */}
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px", color: "#111827" }}>
        {selectedType === "All" ? "All Notifications" : `All ${selectedType} Notifications`}
      </h2>

      <div style={sectionStyle}>
        {allFiltered.length > 0 ? (
          allFiltered.map((n) => <NotificationCard key={n.ID} notification={n} />)
        ) : (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>No notifications found.</p>
        )}
      </div>

    </div>
  );
}

export default NotificationsPage;