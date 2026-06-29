import { useApp } from "../context/AppContext";

function MissionHero() {
  const { tasks = [], notes = [] } = useApp();

  const completed = tasks.filter((task) => task.completed).length;
  const total = tasks.length || 1;
  const progress = Math.round((completed / total) * 100);

  const hour = new Date().getHours();

  let greeting = "Good Evening 🌙";

  if (hour < 12) greeting = "Good Morning ☀️";
  else if (hour < 18) greeting = "Good Afternoon 🌤️";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mission-hero">

      <div className="hero-top">
        <div>
          <p className="hero-greeting">{greeting}</p>
          <h1>Mission Control</h1>
          <p className="hero-date">{today}</p>
        </div>

        <div className="hero-progress">
          <div className="progress-circle">
            {progress}%
          </div>
        </div>
      </div>

      <div className="hero-info">

        <div className="hero-card">
          <h3>Today's Mission</h3>
          <p>{completed} / {tasks.length} tasks completed</p>
        </div>

        <div className="hero-card">
          <h3>Quick Notes</h3>
          <p>{notes.length} saved notes</p>
        </div>

      </div>

    </div>
  );
}

export default MissionHero;