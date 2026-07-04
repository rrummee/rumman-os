import Card from "../Card";
import { useApp } from "../../context/AppContext";

function LiverCard() {

  const { health } = useApp();

  let score = "Excellent";

  if (health.cap > 300) score = "Needs Attention";
  else if (health.cap > 270) score = "Improving";

  return (

    <Card

      title="Fatty Liver"

      value={health.liverStage}

    >

      <div className="tile-row">

        <span>FibroScan</span>

        <strong>{health.fibroscan} kPa</strong>

      </div>

      <div className="tile-row">

        <span>CAP Score</span>

        <strong>{health.cap}</strong>

      </div>

      <div className="tile-row">

        <span>Steatosis</span>

        <strong>{health.liverStage}</strong>

      </div>

      <div className="tile-row">

        <span>Risk</span>

        <strong>Low Fibrosis</strong>

      </div>

      <div className="tile-row">

        <span>Trend</span>

        <strong>Improving</strong>

      </div>

      <div className="tile-row">

        <span>Overall</span>

        <strong>{score}</strong>

      </div>

    </Card>

  );

}

export default LiverCard;