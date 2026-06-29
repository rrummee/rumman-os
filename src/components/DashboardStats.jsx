import { useApp } from "../context/AppContext";

function DashboardStats() {

  const { tasks, health } = useApp();

  const completed = tasks.filter(task => task.done).length;

  return (

    <div className="stats-grid">

      <div className="stat-card">
        <h4>📋 Tasks</h4>
        <h2>{completed}/{tasks.length}</h2>
      </div>

      <div className="stat-card">
        <h4>⚖ Weight</h4>
        <h2>{health.weight} kg</h2>
      </div>

      <div className="stat-card">
        <h4>💧 Water</h4>
        <h2>{health.water} L</h2>
      </div>

      <div className="stat-card">
        <h4>🏋 Workout</h4>
        <h2>{health.workout}</h2>
      </div>

    </div>

  );

}

export default DashboardStats;