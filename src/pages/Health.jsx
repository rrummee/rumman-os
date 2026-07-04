import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";
import { useApp } from "../context/AppContext";

import {

  Heart,

  Activity,

  Dumbbell,

  Footprints,

  GlassWater,

  Moon,

  Flame,

  Scale,

  Target,

  Droplets,

  Timer,

  Waves,

  TrendingUp,

  Salad,

  Cigarette,

} from "lucide-react";

function Health(){

  const{

    health,

    setHealth,

  }=useApp();

  const bmi=(

    health.weight/

    Math.pow(1.77,2)

  ).toFixed(1);

  const fatLoss=(

    health.weight-

    health.targetWeight

  ).toFixed(1);

  const waterPercent=Math.round(

    (health.water/

    health.waterGoal)*100

  );

  return(

    <Layout

      title="Health"

      subtitle="Fitness • Recovery • Nutrition"

    >

      <Card

        title="Body Status"

        value={`${health.weight} kg`}

        accent="#EF4444"

      >

        <EditField

          label="Weight"

          value={health.weight}

          type="number"

          onSave={(value)=>

            setHealth({

              ...health,

              weight:value,

            })

          }

        />

        <EditField

          label="Target"

          value={health.targetWeight}

          type="number"

          onSave={(value)=>

            setHealth({

              ...health,

              targetWeight:value,

            })

          }

        />

        <div className="tile-row">

          <span>

            <Scale size={14}/>

            BMI

          </span>

          <strong>

            {bmi}

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <TrendingUp size={14}/>

            Remaining

          </span>

          <strong>

            {fatLoss} kg

          </strong>

        </div>

      </Card>

      <Card

        title="Workout"

        value={health.workout}

        accent="#22C55E"

      >

        <EditField

          label="Workout"

          value={health.workout}

          onSave={(value)=>

            setHealth({

              ...health,

              workout:value,

            })

          }

        />

        <div className="tile-row">

          <span>

            <Timer size={14}/>

            Duration

          </span>

          <strong>

            75 min

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Flame size={14}/>

            Calories

          </span>

          <strong>

            650 kcal

          </strong>

        </div>

      </Card>

      <Card

        title="Water"

        value={`${health.water} L`}

        accent="#06B6D4"

      >

        <EditField

          label="Water"

          value={health.water}

          type="number"

          onSave={(value)=>

            setHealth({

              ...health,

              water:value,

            })

          }

        />

        <EditField

          label="Goal"

          value={health.waterGoal}

          type="number"

          onSave={(value)=>

            setHealth({

              ...health,

              waterGoal:value,

            })

          }

        />

        <div className="tile-row">

          <span>

            <Droplets size={14}/>

            Progress

          </span>

          <strong>

            {waterPercent}%

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default Health;