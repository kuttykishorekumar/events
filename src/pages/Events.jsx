import { useNavigate } from "react-router-dom";
import "../styles/Events.css";

function Events() {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      name: "Tech Workshop",
      date: "Mon, 30 Jan",
      location: "Chennai",
      price: 299,
      img: "/images/tec.jpeg",
    },
    {
      id: 2,
      name: "AI Symposium",
      date: "Wed, 14 Feb",
      location: "Coimbatore",
      price: 399,
      img: "/images/sym.jpg",
    },
    {
      id: 3,
      name: "Cultural Fest",
      date: "Fri, 04 Mar",
      location: "Madurai",
      price: 499,
      img: "/images/cult.jpg",
    },
    {
      id: 4,
      name: "Coding Hackathon",
      date: "Sun, 01 Apr",
      location: "Trichy",
      price: 199,
      img: "/images/cod.jpg",
    },
    {
      id: 5,
      name: "Startup Meetup",
      date: "Tue, 05 May",
      location: "Salem",
      price: 149,
      img: "/images/sta.jpeg",
    },
    {
      id: 6,
      name: "Robotics Expo",
      date: "Thu, 17 Jun",
      location: "Erode",
      price: 199,
      img: "/images/robo.jpg",
    },
    {
      id: 7,
      name: "Design Thinking",
      date: "Sat, 22 Jul",
      location: "Vellore",
      price: 149,
      img: "/images/des.jpg",
    },
    {
      id: 8,
      name: "Cloud Conference",
      date: "Mon, 16 Oct",
      location: "Tirunelveli",
      price: 199,
      img: "/images/clo.jpg",
    },
    {
      id: 9,
      name: "Placement Talk",
      date: "Wed, 12 Nov",
      location: "Chennai",
      price: 99,
      img: "/images/pre.jpg",
    },
  ];

  return (
    <div className="events-page">
      <h2 className="events-title">Upcoming Events</h2>

      <div className="events-grid">
        {events.map((item) => (
          <div
            key={item.id}
            className="events-card"
            onClick={() =>
              navigate(`/details/${item.id}`, { state: item })
            }
          >
            <img src={item.img} alt={item.name} />
            <div className="events-info">
              <h3>{item.name}</h3>
              <p className="date">{item.date}</p>
              <p className="location">{item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;
