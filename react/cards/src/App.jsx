import Card from "./components/Card";
import Data from "./components/concert";

function App() {
  return (
    <main className="container">
      <h1>Upcoming Concerts</h1>

      <div className="concert-container">
        {Data.map((concert) => (
          <Card
            key={concert.id}
            artist={concert.artist}
            image={concert.image}
            tags={concert.tags}
            date={concert.date}
            time={concert.time}
            location={concert.location}
          />
        ))}
      </div>
    </main>
  );
}

export default App;