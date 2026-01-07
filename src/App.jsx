import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Sports from "./pages/Sports";
import EventDetails from "./pages/EventDetails";
import Tickets from "./pages/Tickets";
import Auth from "./pages/Auth";
import About from "./pages/About";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/about" element={<About />} />
        <Route path="/details/:id" element={<EventDetails />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/tickets" element={<Tickets />} />
      </Routes>
    </>
  );
}

export default App;
