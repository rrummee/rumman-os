import Card from "../Card";
import { useApp } from "../../context/AppContext";

function StatusCard() {

  const { ccny } = useApp();

  return (

    <Card

      title="Student Status"

      value={ccny.status}

    >

      <div className="tile-row">

        <span>Program</span>

        <strong>{ccny.program}</strong>

      </div>

      <div className="tile-row">

        <span>Semester</span>

        <strong>{ccny.semester}</strong>

      </div>

      <div className="tile-row">

        <span>Credits</span>

        <strong>

          {ccny.credits} / {ccny.totalCredits}

        </strong>

      </div>

      <div className="tile-row">

        <span>GPA</span>

        <strong>

          {ccny.gpa || "--"}

        </strong>

      </div>

      <div className="tile-row">

        <span>Graduation</span>

        <strong>

          {ccny.graduation}

        </strong>

      </div>

      <div className="tile-row">

        <span>Status</span>

        <strong style={{color:"#22C55E"}}>

          Active

        </strong>

      </div>

    </Card>

  );

}

export default StatusCard;