import Card from "../Card";
import { useApp } from "../../context/AppContext";

function WaterCard() {

  const { health } = useApp();

  const progress = Math.min(

    100,

    Math.round(

      (health.water / health.waterGoal) * 100

    )

  );

  const remaining = Math.max(

    0,

    (health.waterGoal - health.water).toFixed(1)

  );

  return (

    <Card

      title="Water"

      value={`${health.water} L`}

    >

      <div className="tile-row">

        <span>Goal</span>

        <strong>{health.waterGoal} L</strong>

      </div>

      <div className="tile-row">

        <span>Remaining</span>

        <strong>{remaining} L</strong>

      </div>

      <div className="tile-row">

        <span>Progress</span>

        <strong>{progress}%</strong>

      </div>

      <div className="tile-row">

        <span>Hydration</span>

        <strong>

          {progress >= 100 ? "Excellent" : "In Progress"}

        </strong>

      </div>

      <div className="tile-row">

        <span>Target</span>

        <strong>5L Daily</strong>

      </div>

    </Card>

  );

}

export default WaterCard;