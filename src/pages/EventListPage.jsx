import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../api";

const fallbackImages = [
  "https://images.pexels.com/photos/1763067/pexels-photo-1763067.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/21067/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
];

const EventListPage = () => {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const res = await API.get("/events");
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <p className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1 rounded-full mb-3">
            <span className="text-lg">✨</span> Book & manage events easily
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Discover amazing{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              events & workshops
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl">
            A demo event booking platform for your students. Browse upcoming
            events, view details, and reserve your seat in just a few clicks.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-full text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/30"
            >
              View Events
            </Link>
            <Link
              to="/admin/create-event"
              className="px-4 py-2.5 rounded-full text-sm font-semibold border border-white/10 text-slate-200 hover:bg-white/5"
            >
              Create New Event
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-900/60 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
            <img
              src="https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Event crowd"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-slate-900/90 border border-white/10 rounded-2xl px-4 py-3 text-xs text-slate-200 shadow-lg backdrop-blur">
            <p className="font-semibold">Real-time Bookings</p>
            <p className="text-slate-400">Perfect backend demo with MongoDB</p>
          </div>
        </div>
      </section>

      {/* Events grid */}
      <section className="mt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Upcoming Events</h2>
          <p className="text-xs text-slate-400">
            {events.length} event{events.length !== 1 ? "s" : ""} available
          </p>
        </div>

        {events.length === 0 && (
          <div className="border border-dashed border-slate-700 rounded-2xl p-6 text-center text-slate-400 text-sm">
            No events yet. Create one from{" "}
            <Link
              to="/admin/create-event"
              className="text-indigo-400 hover:underline"
            >
              Create Event
            </Link>
            .
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const img = fallbackImages[index % fallbackImages.length];
            const date = new Date(event.date);
            const day = date.getDate();
            const month = date.toLocaleString("default", { month: "short" });

            return (
              <div
                key={event._id}
                className="bg-slate-900/70 border border-white/5 rounded-2xl overflow-hidden shadow-xl hover:shadow-indigo-900/50 transition transform hover:-translate-y-1"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={img}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/0" />
                  <div className="absolute top-3 left-3 bg-slate-900/80 rounded-xl px-2.5 py-1 text-[11px] text-slate-200 border border-white/10">
                    {event.location}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white text-slate-900 rounded-xl px-2.5 py-1 text-center text-[11px] font-semibold shadow">
                    <div>{day}</div>
                    <div className="text-[10px] uppercase tracking-widest">
                      {month}
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-base font-semibold text-white line-clamp-1">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                    {event.description || "No description provided."}
                  </p>

                  <p className="mt-3 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>
                      {date.toLocaleDateString()} •{" "}
                      {date.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span className="font-medium text-slate-200">
                      {event.bookedSeats}/{event.totalSeats} seats
                    </span>
                  </p>

                  <div className="mt-4 flex gap-2">
                    <Link
                      to={`/events/${event._id}`}
                      className="flex-1 text-xs px-3 py-2 rounded-lg bg-slate-800 text-slate-100 border border-white/5 hover:bg-slate-700 text-center"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/events/${event._id}/book`}
                      className="flex-1 text-xs px-3 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-center shadow shadow-indigo-500/40"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default EventListPage;
