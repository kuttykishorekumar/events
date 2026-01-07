import { useNavigate } from "react-router-dom";
import "../styles/Sports.css";

function Sports() {
  const navigate = useNavigate();

  const sports = [
    {
      id: 101,
      name: "Cricket League",
      date: "Sun, 24 Jan",
      location: "Chennai",
      price: 899,
      img: "/images/cric.jpg",
    },
    {
      id: 102,
      name: "Football Match",
      date: "Wed, 29 Feb",
      location: "Bangalore",
      price: 999,
      img: "/images/football.jpg",
    },
    {
      id: 103,
      name: "Badminton Open",
      date: "Fri, 15 Mar",
      location: "Hyderabad",
      price: 499,
      img: "/images/bat.jpg",
    },
    {
      id: 104,
      name: "Basketball Cup",
      date: "Sun, 17 Apr",
      location: "Mumbai",
      price: 699,
      img: "/images/base.jpg",
    },
    {
      id: 105,
      name: "Tennis Championship",
      date: "Tue, 05 May",
      location: "Delhi",
      price: 899,
      img: "/images/ten.jpg",
    },
    {
      id: 106,
      name: "Hockey League",
      date: "Thu, 21 June",
      location: "Chandigarh",
      price: 599,
      img: "/images/hoc.jpg",
    },
    {
      id: 107,
      name: "Kabaddi Tournament",
      date: "Sat, 23 Jul",
      location: "Madurai",
      price: 399,
      img: "/images/kab.avif",
    },
    {
      id: 108,
      name: "Athletics Meet",
      date: "Mon, 25 Aug",
      location: "Trichy",
      price: 299,
      img: "/images/mar.jpg",
    },
    {
      id: 109,
      name: "Swimming Championship",
      date: "Wed, 28 Sep",
      location: "Coimbatore",
      price: 349,
      img: "/images/volly.jpeg",
    },
  ];

  return (
    <div className="sports-page">
      <h2 className="sports-title">Top Sports Events</h2>

      <div className="sports-grid">
        {sports.map((item) => (
          <div
            key={item.id}
            className="sports-card"
            onClick={() =>
              navigate(`/details/${item.id}`, { state: item })
            }
          >
            <img src={item.img} alt={item.name} />
            <div className="sports-info">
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

export default Sports;
