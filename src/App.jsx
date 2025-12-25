import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import EventListPage from "./pages/EventListPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import BookingPage from "./pages/BookingPage";
import AdminCreateEventPage from "./pages/AdminCreateEventPage";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Header />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10">
          <Routes>
            <Route path="/" element={<EventListPage />} />
            <Route path="/events/:id" element={<EventDetailsPage />} />
            <Route path="/events/:id/book" element={<BookingPage />} />
            <Route path="/admin/create-event" element={<AdminCreateEventPage />} />
          </Routes>
        </div>
      </main>
      <footer className="border-t border-white/5 py-4 text-center text-xs text-white/40">
        EventHub • Built for learning 🚀
      </footer>
    </div>
  );
}

export default App;
