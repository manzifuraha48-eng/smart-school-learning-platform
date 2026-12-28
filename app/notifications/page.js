
"use client";

import { useEffect, useState } from "react";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("smartSchoolNotifications");

    if (saved) {
      setNotifications(JSON.parse(saved));
    }
  }, []);

  function saveNotifications(updated) {
    setNotifications(updated);
    localStorage.setItem(
      "smartSchoolNotifications",
      JSON.stringify(updated)
    );
  }

  function addNotification(e) {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      alert("Please fill in both fields.");
      return;
    }

    const newNotification = {
      id: Date.now(),
      title: title.trim(),
      message: message.trim(),
      read: false,
      date: new Date().toLocaleString(),
    };

    saveNotifications([newNotification, ...notifications]);

    setTitle("");
    setMessage("");
  }

  function markAsRead(id) {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    );

    saveNotifications(updated);
  }

  function deleteNotification(id) {
    const updated = notifications.filter(
      (item) => item.id !== id
    );

    saveNotifications(updated);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Student Notifications
        </h1>

        <p className="mb-6 text-gray-600">
          Manage your school reminders and announcements.
        </p>

        <form
          onSubmit={addNotification}
          className="mb-8 space-y-4 rounded-lg bg-white p-6 shadow"
        >
          <h2 className="text-xl font-semibold text-gray-800">
            Create a Notification
          </h2>

          <input
            type="text"
            placeholder="Notification title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border p-3 text-gray-800"
          />

          <textarea
            placeholder="Write your notification message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full rounded border p-3 text-gray-800"
          />

          <button
            type="submit"
            className="rounded bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Add Notification
          </button>
        </form>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            My Notifications ({notifications.length})
          </h2>

          {notifications.length === 0 ? (
            <p className="text-gray-500">
              You have no notifications yet.
            </p>
          ) : (
            <div className="space-y-4">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`rounded border p-4 ${
                    item.read ? "bg-gray-50" : "bg-blue-50"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-gray-800">
                      {item.title}
                    </h3>

                    <span className="text-sm text-gray-600">
                      {item.read ? "Read" : "Unread"}
                    </span>
                  </div>

                  <p className="my-2 text-gray-700">
                    {item.message}
                  </p>

                  <p className="mb-3 text-sm text-gray-500">
                    {item.date}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {!item.read && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        className="rounded bg-green-600 px-4 py-2 text-white"
                      >
                        Mark as Read
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      className="rounded bg-red-600 px-4 py-2 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <a
          href="/dashboard"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          Back to Dashboard
        </a>
      </div>
    </main>
  );
}
