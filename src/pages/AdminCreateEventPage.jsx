import { useState } from "react";
import { API } from "../api";

const AdminCreateEventPage = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    totalSeats: 50,
  });

  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await API.post("/events", {
        ...form,
        totalSeats: Number(form.totalSeats),
      });
      setMessage("✅ Event created successfully!");
      setForm({
        title: "",
        description: "",
        date: "",
        location: "",
        totalSeats: 50,
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating event");
    }
  };

  return (
    <div className="grid lg:grid-cols-[1.2fr,1fr] gap-8 items-start">
      <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          Create New Event
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          This is your simple admin panel. Teachers can show how to build CRUD
          with a real database.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4 text-sm">
          <div>
            <label className="text-xs font-medium text-slate-300 mb-1 block">
              Title
            </label>
            <input
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="eg. React Workshop"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 mb-1 block">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Short description of what the event is about"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-300 mb-1 block">
                Date & Time
              </label>
              <input
                type="datetime-local"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 mb-1 block">
                Total Seats
              </label>
              <input
                type="number"
                min={1}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={form.totalSeats}
                onChange={(e) =>
                  setForm({ ...form, totalSeats: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 mb-1 block">
              Location
            </label>
            <input
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="eg. Lab 301, College Campus"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 hover:from-emerald-400 hover:to-teal-300"
          >
            Save Event
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-emerald-300">
            {message}
          </p>
        )}
      </div>

      <div className="hidden lg:block">
        <div className="bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-pink-500/10 rounded-3xl p-5 border border-white/10 shadow-xl">
          <p className="text-xs text-indigo-200 uppercase tracking-widest mb-2">
            Teaching notes
          </p>
          <h2 className="text-lg font-semibold text-white mb-2">
            What this screen shows
          </h2>
          <ul className="text-xs text-slate-200 space-y-1.5 list-disc list-inside">
            <li>How to send POST requests from a form</li>
            <li>Creating documents in MongoDB with Mongoose</li>
            <li>Form state management using React</li>
            <li>Handling server errors in UI</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminCreateEventPage;
