import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API } from "../api";

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get(`/events/${id}`).then((res) => setEvent(res.data));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await API.post("/bookings", { eventId: id, ...form });
      setMessage("🎉 Booking successful!");
      setTimeout(() => navigate(`/events/${id}`), 1300);
    } catch (err) {
      setMessage(err.response?.data?.message || "Booking failed");
    }
  };

  if (!event) return <p className="text-slate-300">Loading...</p>;

  const date = new Date(event.date);

  return (
    <div className="grid md:grid-cols-[1.3fr,1fr] gap-8 items-start">
      <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur">
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          Book your seat
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          {event.title} • {event.location}
        </p>
        <p className="text-xs text-slate-400 mt-1">
          {date.toLocaleDateString()} •{" "}
          {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-300 mb-1 block">
              Your Name
            </label>
            <input
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 mb-1 block">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-400 hover:to-sky-400"
          >
            Confirm Booking
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-indigo-300">
            {message}
          </p>
        )}

        <div className="mt-4 text-center">
          <Link
            to={`/events/${event._id}`}
            className="text-xs text-slate-400 hover:text-slate-200 underline"
          >
            ← Back to event
          </Link>
        </div>
      </div>

      <div className="hidden md:block">
        <div className="bg-gradient-to-br from-indigo-500/20 via-sky-500/10 to-emerald-500/10 rounded-3xl border border-white/5 p-5 shadow-xl">
          <p className="text-xs text-indigo-200 uppercase tracking-widest mb-2">
            Live demo info
          </p>
          <h2 className="text-lg font-semibold text-white mb-2">
            What this screen teaches
          </h2>
          <ul className="text-xs text-slate-200 space-y-1.5 list-disc list-inside">
            <li>Using React Router params to get the event ID</li>
            <li>Posting data to a Node + Express API</li>
            <li>Handling success & error states in the UI</li>
            <li>Updating bookings in MongoDB</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
