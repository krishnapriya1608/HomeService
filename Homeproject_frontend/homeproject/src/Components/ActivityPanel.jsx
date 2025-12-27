import React from "react";

function ActivityPanel() {
  // Sample activities
  const activities = [
    { id: 1, title: "Service Booking", time: "10:30 AM" },
    { id: 2, title: "Meeting", time: "12:00 PM" },
    { id: 3, title: "Payment Review", time: "03:00 PM" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-sm mx-auto">
      <h3 className="font-semibold text-lg mb-4">Upcoming Activity</h3>

      {activities.length === 0 ? (
        <p className="text-gray-500">No upcoming activities.</p>
      ) : (
        <ul className="space-y-3">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="flex justify-between items-center border p-3 rounded hover:bg-gray-100 transition"
            >
              <span className="font-medium">{activity.title}</span>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActivityPanel;
