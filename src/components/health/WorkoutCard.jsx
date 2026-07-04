import Card from "../Card";
import { useApp } from "../../context/AppContext";

function WorkoutCard() {

  const { health } = useApp();

  const score = Math.min(

    100,

    Math.round(

      (health.protein / 120) * 100

    )

  );

  return (

    <Card

      title="Workout"

      value={health.workout}

    >

      <div className="tile-row">

        <span>Gym</span>

        <strong>LA Fitness</strong>

      </div>

      <div className="tile-row">

        <span>Protein</span>

        <strong>{health.protein} g</strong>

      </div>

      <div className="tile-row">

        <span>Calories</span>

        <strong>{health.calories}</strong>

      </div>

      <div className="tile-row">

        <span>Sleep</span>

        <strong>{health.sleep} hrs</strong>

      </div>

      <div className="tile-row">

        <span>Steps</span>

        <strong>{health.steps.toLocaleString()}</strong>

      </div>

      <div className="tile-row">

        <span>Swimming</span>

        <strong>

          {health.swimming ? "Completed" : "Rest Day"}

        </strong>

      </div>

      <div className="tile-row">

        <span>Recovery</span>

        <strong>{score}%</strong>

      </div>

    </Card>

  );

}

export default WorkoutCard;