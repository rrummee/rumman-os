import { useEffect, useMemo, useState } from "react";
import "./WorkoutHistory.css";

const workouts=[

  "Push Day",

  "Pull Day",

  "Leg Day",

  "Shoulders",

  "Chest",

  "Back",

  "Arms",

  "Swimming",

  "Rest Day",

];

function WorkoutHistory(){

  const[list,setList]=useState([]);

  const[type,setType]=useState("Push Day");

  const[duration,setDuration]=useState("");

  useEffect(()=>{

    const saved=localStorage.getItem(

      "rumman-workouts"

    );

    if(saved){

      setList(JSON.parse(saved));

    }

  },[]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-workouts",

      JSON.stringify(list)

    );

  },[list]);

  function save(){

    if(!duration) return;

    setList([

      {

        id:Date.now(),

        type,

        duration:Number(duration),

        date:new Date().toLocaleDateString(),

      },

      ...list,

    ]);

    setDuration("");

  }

  function remove(id){

    setList(

      list.filter(

        item=>item.id!==id

      )

    );

  }

  const totalMinutes=useMemo(

    ()=>list.reduce(

      (sum,item)=>sum+item.duration,

      0

    ),

    [list]

  );

  return(

    <section className="workout-history">

      <div className="workout-header">

        <h2>

          Workout History

        </h2>

        <h3>

          {totalMinutes} min

        </h3>

      </div>

      <div className="workout-form">

        <select

          value={type}

          onChange={e=>setType(e.target.value)}

        >

          {

            workouts.map(item=>

              <option

                key={item}

              >

                {item}

              </option>

            )

          }

        </select>

        <input

          type="number"

          placeholder="Minutes"

          value={duration}

          onChange={e=>

            setDuration(e.target.value)

          }

        />

        <button

          onClick={save}

        >

          Save

        </button>

      </div>

      <div className="workout-list">

        {

          list.map(item=>

            <div

              key={item.id}

              className="workout-item"

            >

              <div>

                <strong>

                  {item.type}

                </strong>

                <small>

                  {item.date}

                </small>

              </div>

              <div>

                <b>

                  {item.duration} min

                </b>

                <button

                  onClick={()=>remove(item.id)}

                >

                  ✕

                </button>

              </div>

            </div>

          )

        }

      </div>

    </section>

  );

}

export default WorkoutHistory;