import Card from "../Card";
import { useApp } from "../../context/AppContext";

function BloodCard() {

  const { health } = useApp();

  const risk =

    health.triglycerides > 200

      ? "High"

      : health.triglycerides > 150

      ? "Moderate"

      : "Good";

  return (

    <Card

      title="Blood Report"

      value="Latest"

    >

      <div className="tile-row">

        <span>HbA1c</span>

        <strong>{health.hba1c}%</strong>

      </div>

      <div className="tile-row">

        <span>HDL</span>

        <strong>{health.hdl}</strong>

      </div>

      <div className="tile-row">

        <span>LDL</span>

        <strong>{health.ldl}</strong>

      </div>

      <div className="tile-row">

        <span>Triglycerides</span>

        <strong>{health.triglycerides}</strong>

      </div>

      <div className="tile-row">

        <span>Risk</span>

        <strong>{risk}</strong>

      </div>

      <div className="tile-row">

        <span>Diabetes</span>

        <strong>Normal</strong>

      </div>

    </Card>

  );

}

export default BloodCard;