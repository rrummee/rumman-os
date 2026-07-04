import { useEffect, useMemo, useState } from "react";
import "./WeightTracker.css";

function WeightTracker(){

  const[weight,setWeight]=useState("");

  const[history,setHistory]=useState([]);

  useEffect(()=>{

    const saved=localStorage.getItem(

      "rumman-weight-history"

    );

    if(saved){

      setHistory(JSON.parse(saved));

    }

  },[]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-weight-history",

      JSON.stringify(history)

    );

  },[history]);

  function addWeight(){

    if(!weight) return;

    setHistory([

      {

        id:Date.now(),

        weight:Number(weight),

        date:new Date().toLocaleDateString(),

      },

      ...history,

    ]);

    setWeight("");

  }

  const latest=

    history.length

      ?history[0].weight

      :82;

  const lowest=useMemo(()=>{

    if(!history.length) return latest;

    return Math.min(

      ...history.map(

        item=>item.weight

      )

    );

  },[history]);

  const highest=useMemo(()=>{

    if(!history.length) return latest;

    return Math.max(

      ...history.map(

        item=>item.weight

      )

    );

  },[history]);

  return(

    <section className="weight-section">

      <div className="weight-header">

        <h2>

          Weight History

        </h2>

        <h3>

          {latest} kg

        </h3>

      </div>

      <div className="weight-stats">

        <div>

          <span>Lowest</span>

          <strong>{lowest} kg</strong>

        </div>

        <div>

          <span>Highest</span>

          <strong>{highest} kg</strong>

        </div>

        <div>

          <span>Entries</span>

          <strong>{history.length}</strong>

        </div>

      </div>

      <div className="weight-form">

        <input

          type="number"

          step="0.1"

          placeholder="Today's Weight"

          value={weight}

          onChange={e=>

            setWeight(e.target.value)

          }

        />

        <button

          onClick={addWeight}

        >

          Save

        </button>

      </div>

      <div className="weight-list">

        {

          history.map(item=>

            <div

              key={item.id}

              className="weight-row"

            >

              <strong>

                {item.weight} kg

              </strong>

              <span>

                {item.date}

              </span>

            </div>

          )

        }

      </div>

    </section>

  );

}

export default WeightTracker;