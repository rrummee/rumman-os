import Card from "../Card";
import { useApp } from "../../context/AppContext";

function WeightCard() {

  const { health } = useApp();

  const remaining = Math.max(

    0,

    (health.weight - health.targetWeight).toFixed(1)

  );

  const progress = Math.round(

    ((health.targetWeight / health.weight) * 100)

  );

  return (

    <Card

      title="Weight"

      value={`${health.weight} kg`}

    >

      <div className="tile-row">

        <span>Target</span>

        <strong>{health.targetWeight} kg</strong>

      </div>

      <div className="tile-row">

        <span>Remaining</span>

        <strong>{remaining} kg</strong>

      </div>

      <div className="tile-row">

        <span>Body Fat</span>

        <strong>{health.bodyFat}%</strong>

      </div>

      <div className="tile-row">

        <span>Weekly Goal</span>

        <strong>-0.5 kg</strong>

      </div>

      <div className="tile-row">

        <span>Progress</span>

        <strong>{progress}%</strong>

      </div>

      <div className="tile-row">

        <span>Status</span>

        <strong>Fat Loss</strong>

      </div>

    </Card>

  );

}

export default WeightCard;