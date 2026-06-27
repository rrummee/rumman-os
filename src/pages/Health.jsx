import { useApp } from "../context/AppContext";
import PageLayout from "../components/PageLayout";

function Health() {

  const { health, setHealth } = useApp();

  function update(field, value) {
    setHealth({
      ...health,
      [field]: value,
    });
  }

  return (

    <PageLayout title="❤️ Health">

      <div className="info-card">

        <h3>Current Weight</h3>

        <input
          type="number"
          value={health.weight}
          onChange={(e) =>
            update("weight", e.target.value)
          }
        />

      </div>

      <div className="info-card">

        <h3>Today's Workout</h3>

        <input
          type="text"
          value={health.workout}
          onChange={(e) =>
            update("workout", e.target.value)
          }
        />

      </div>

      <div className="info-card">

        <h3>Water (Liters)</h3>

        <input
          type="number"
          value={health.water}
          onChange={(e) =>
            update("water", e.target.value)
          }
        />

      </div>

    </PageLayout>

  );

}

export default Health;