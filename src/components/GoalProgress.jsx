import "./GoalProgress.css";

import { useApp } from "../context/AppContext";

function GoalProgress(){

  const{

    health,

  }=useApp();

  const startWeight=82;

  const target=health.targetWeight;

  const current=health.weight;

  const total=startWeight-target;

  const lost=startWeight-current;

  const progress=Math.max(

    0,

    Math.min(

      100,

      Math.round((lost/total)*100)

    )

  );

  return(

    <section className="goal-progress">

      <div className="goal-header">

        <h2>

          Fat Loss Goal

        </h2>

        <h3>

          {progress}%

        </h3>

      </div>

      <div className="progress-track">

        <div

          className="progress-fill"

          style={{

            width:`${progress}%`

          }}

        />

      </div>

      <div className="goal-grid">

        <div>

          <span>

            Current

          </span>

          <strong>

            {current} kg

          </strong>

        </div>

        <div>

          <span>

            Target

          </span>

          <strong>

            {target} kg

          </strong>

        </div>

        <div>

          <span>

            Remaining

          </span>

          <strong>

            {(current-target).toFixed(1)} kg

          </strong>

        </div>

      </div>

    </section>

  );

}

export default GoalProgress;