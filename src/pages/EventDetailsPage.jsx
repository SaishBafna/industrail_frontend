import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API } from "../api";

const EventDetailsPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    API.get(`/events/${id}`).then((res) => setEvent(res.data));
  }, [id]);

  if (!event) return <p className="text-slate-300">Loading...</p>;

  const date = new Date(event.date);

  return (
    <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
      <div className="bg-slate-900/70 border border-white/5 rounded-3xl overflow-hidden shadow-xl">
        <div className="h-52 sm:h-64 relative overflow-hidden">
          <img
            src="https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10" />
          <div className="absolute bottom-4 left-5">
            <p className="text-xs text-indigo-200 uppercase tracking-widest">
              Event Details
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {event.title}
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-4">
          <p className="text-sm text-slate-200 leading-relaxed">
            {event.description || "No description provided for this event yet."}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-200">
            <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-3">
              <p className="text-xs text-slate-400 mb-1">Date & Time</p>
              <p className="font-medium">
                {date.toLocaleDateString()} •{" "}
                {date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-3">
              <p className="text-xs text-slate-400 mb-1">Location</p>
              <p className="font-medium">{event.location}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/5">
            <Link
              to={`/events/${event._id}/book`}
              className="px-4 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-400 text-sm font-semibold text-white shadow shadow-indigo-500/40"
            >
              Book This Event
            </Link>
            <Link
              to="/"
              className="text-xs text-slate-300 hover:text-white underline"
            >
              ← Back to events
            </Link>
          </div>
        </div>
      </div>

      {/* Side card */}
      <aside className="space-y-4">
        <div className="bg-slate-900/80 border border-indigo-500/30 rounded-3xl p-5 shadow-lg">
          <p className="text-xs font-semibold text-indigo-300 uppercase tracking-widest mb-2">
            Seats
          </p>
          <p className="text-2xl font-bold text-white">
            {event.bookedSeats}/{event.totalSeats}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Bookings update in real-time from MongoDB.
          </p>
        </div>

        <div className="bg-slate-900/70 border border-white/10 rounded-3xl p-5 text-xs text-slate-300 space-y-2">
          <p className="font-semibold text-slate-100">Tip for students 💡</p>
          <p>
            This page shows how to fetch a single document from MongoDB and
            display it using React Router params and Axios.
          </p>
        </div>
      </aside>
    </div>
  );
};

export default EventDetailsPage;
