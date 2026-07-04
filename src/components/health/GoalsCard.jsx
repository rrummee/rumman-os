import Card from "../Card";
import { useApp } from "../../context/AppContext";

function GoalsCard() {

  const { health, tasks } = useApp();

  const completed = tasks.filter(

    task => task.completed

  ).length;

  const progress = Math.round(

    (completed / (tasks.length || 1)) * 100

  );

  return (

    <Card

      title="Today's Goals"

      value={`${progress}%`}

    >

      <div className="tile-row">

        <span>Tasks</span>

        <strong>

          {completed}/{tasks.length}

        </strong>

      </div>

      <div className="tile-row">

        <span>Workout</span>

        <strong>

          {health.workout}

        </strong>

      </div>

      <div className="tile-row">

        <span>Water</span>

        <strong>

          {health.water}/{health.waterGoal} L

        </strong>

      </div>

      <div className="tile-row">

        <span>Protein</span>

        <strong>

          {health.protein} g

        </strong>

      </div>

      <div className="tile-row">

        <span>Steps</span>

        <strong>

          {health.steps.toLocaleString()}

        </strong>

      </div>

      <div className="tile-row">

        <span>Overall</span>

        <strong>

          {progress >= 80 ? "Excellent" : progress >= 50 ? "Good" : "Keep Going"}

        </strong>

      </div>

    </Card>

  );

}

export default GoalsCard;