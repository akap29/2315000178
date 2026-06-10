const axios = require("axios");
const { Log } = require("../logging middleware/logger");

async function fetchNotifications() {
  try {
    await Log(
        "frontend",
        "info",
        "api",
        "Fetching notifications from API"
      );
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwdXJ3YXIuYWthcnNoYTI5QGdtYWlsLmNvbSIsImV4cCI6MTc4MTA3NDA3MiwiaWF0IjoxNzgxMDczMTcyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzk5MzhjN2EtMDllMy00ZmNjLThhM2QtNTBlNWFkOTMwZjYyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWthcnNoYSBwdXJ3YXIiLCJzdWIiOiI1ODkxYjQ0ZS1jNzJhLTQ5YjQtYmI4Yy05N2VjN2VlZDc5MTYifSwiZW1haWwiOiJwdXJ3YXIuYWthcnNoYTI5QGdtYWlsLmNvbSIsIm5hbWUiOiJha2Fyc2hhIHB1cndhciIsInJvbGxObyI6IjIzMTUwMDAxNzgiLCJhY2Nlc3NDb2RlIjoiUlBzZ1l0IiwiY2xpZW50SUQiOiI1ODkxYjQ0ZS1jNzJhLTQ5YjQtYmI4Yy05N2VjN2VlZDc5MTYiLCJjbGllbnRTZWNyZXQiOiJkZGFtRVlhQkRhdmhBS1B2In0.3TW1AKGubxz_ghOtobQzMtdBdRsr5_JcAlr6oG6-sEw"
        }
      }
    );

    const notifications = response.data.notifications;

    const priorityWeights = {
    Placement: 3,
    Result: 2,
    Event: 1
    };

    const scoredNotifications = notifications.map((notification) => {
        const weight = priorityWeights[notification.Type];
      
        const ageInMinutes =
          (Date.now() - new Date(notification.Timestamp).getTime()) /
          (1000 * 60);
      
        const score = weight * 100000 - ageInMinutes;
      
        return {
          ...notification,
          score
        };
      });
      
      const topNotifications = scoredNotifications
        .sort((first, second) => second.score - first.score)
        .slice(0, 10);
      
      console.log("\nTop 10 Priority Notifications:\n");
      
      topNotifications.forEach((notification, index) => {
        console.log(
          `${index + 1}. [${notification.Type}] ${notification.Message}`
        );
      });
    } 

    catch (error) {
    console.log("Error:", error.message);
  }
}

fetchNotifications();