import Card from "../components/Card";
import Today from "../components/Today";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";

function Home() {

  const { health } = useApp();

  const hour = new Date().getHours();

  let greeting = "Good Evening 🌙";

  if (hour < 12)
    greeting = "Good Morning ☀️";
  else if (hour < 18)
    greeting = "Good Afternoon 🌤️";

  const today = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (

    <div className="app">

      <div className="cover">
        <img
          src="/images/cover.jpg"
          alt="Cover"
        />
      </div>

      <div className="profile-section">

        <img
          src="/images/profile.jpg"
          alt="Profile"
          className="profile-pic"
        />

        <h1>Rumman OS</h1>

        <p className="version">
          Version 2.0 Alpha
        </p>

        <p className="subtitle">
          Your Personal Life Operating System
        </p>

      </div>

      <div className="welcome">

        <h2>{greeting} 👋</h2>

        <p>{today}</p>

      </div>

      <Today />

      <div className="grid">

        <Card
          emoji="❤️"
          title="Health"
          text={[
            `⚖ ${health.weight} kg`,
            `🏋 ${health.workout}`,
            `💧 ${health.water} L`,
          ]}
          link="/health"
        />

        <Card
          emoji="🎓"
          title="CCNY"
          text="Admission • Classes • Visa"
          link="/ccny"
        />

        <Card
          emoji="💼"
          title="Work"
          text="Architecture • Projects"
          link="/work"
        />

        <Card
          emoji="🥾"
          title="Adventure"
          text="Camping • Trekking • Travel"
          link="/adventure"
        />

        <Card
          emoji="🇺🇸"
          title="USA Life"
          text="Bills • Shopping • Documents"
          link="/usa"
        />

        <Card
          emoji="⚙️"
          title="Settings"
          text="Profile • Theme • Backup"
          link="/settings"
        />

      </div>

      <BottomNav />

    </div>

  );

}

export default Home;