import { useEffect, useMemo, useState } from "react";
import "./SmokingTracker.css";

function SmokingTracker(){

  const[cigarettes,setCigarettes]=useState("");

  const[list,setList]=useState([]);

  useEffect(()=>{

    const saved=localStorage.getItem(

      "rumman-smoking"

    );

    if(saved){

      setList(JSON.parse(saved));

    }

  },[]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-smoking",

      JSON.stringify(list)

    );

  },[list]);

  function save(){

    if(!cigarettes) return;

    setList([

      {

        id:Date.now(),

        count:Number(cigarettes),

        date:new Date().toLocaleDateString(),

      },

      ...list,

    ]);

    setCigarettes("");

  }

  function remove(id){

    setList(

      list.filter(

        item=>item.id!==id

      )

    );

  }

  const average=useMemo(()=>{

    if(!list.length) return 0;

    return (

      list.reduce(

        (sum,item)=>sum+item.count,

        0

      )/list.length

    ).toFixed(1);

  },[list]);

  return(

    <section className="smoking-section">

      <div className="smoking-header">

        <h2>

          Smoking Tracker

        </h2>

        <h3>

          Avg {average}

        </h3>

      </div>

      <div className="smoking-form">

        <input

          type="number"

          placeholder="Today's Cigarettes"

          value={cigarettes}

          onChange={e=>

            setCigarettes(e.target.value)

          }

        />

        <button

          onClick={save}

        >

          Save

        </button>

      </div>

      <div className="smoking-list">

        {

          list.map(item=>

            <div

              key={item.id}

              className="smoking-item"

            >

              <div>

                <strong>

                  {item.count} cigarettes

                </strong>

                <small>

                  {item.date}

                </small>

              </div>

              <button

                onClick={()=>remove(item.id)}

              >

                ✕

              </button>

            </div>

          )

        }

      </div>

    </section>

  );

}

export default SmokingTracker;