import { useState, useEffect } from "react";
import OfferCard from "./components/OfferCard";
import Destination from "./components/Destination";

function App() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/region/asia?fields=name,flags,capital,region")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.slice(0, 6).map((country, index) => ({
          id: index,
          name: country.name.common,
          country: country.region,
          price: `₹${(index + 1) * 1999}`,
          image: country.flags.png
        }));
        setDestinations(formatted);
      });
  }, []);

  const offersData = [
    { id: 1, title: "Flat 20% OFF on Flights", description: "Use code FLY20 at checkout", image: "https://picsum.photos/300/200?random=1", tag: "INTL FLIGHTS" },
    { id: 2, title: "Hotel Deals Starting ₹999", description: "Book now, pay later", image: "https://picsum.photos/300/200?random=2", tag: "HOTELS" },
    { id: 3, title: "Holiday Packages from ₹4999", description: "All-inclusive deals", image: "https://picsum.photos/300/200?random=3", tag: "HOLIDAYS" }
  ];

  return (
    <>
      <div style={{ padding: "30px" }}>
        <h2 style={{ fontFamily: "sans-serif" }}>Offers</h2>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {offersData.map((offer) => (
            <OfferCard
              key={offer.id}
              title={offer.title}
              description={offer.description}
              image={offer.image}
              tag={offer.tag}
            />
          ))}
        </div>
      </div>

      <div style={{ padding: "30px" }}>
        <h2 style={{ fontFamily: "sans-serif" }}>Popular Destinations</h2>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {destinations.map((dest) => (
            <Destination
              key={dest.id}
              name={dest.name}
              country={dest.country}
              price={dest.price}
              image={dest.image}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;