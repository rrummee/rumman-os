import "./Today.css";

import { Plus, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";

function Today() {

  const {

    tasks,

    toggleTask,

    addTask,

  } = useApp();

  const [text,setText] = useState("");

  const completed = tasks.filter(

    task => task.completed

  ).length;

  const progress = Math.round(

    (completed/(tasks.length||1))*100

  );

  function submit(e){

    e.preventDefault();

    if(!text.trim()) return;

    addTask(text);

    setText("");

  }

  return(

    <section className="today-card">

      <div className="today-header">

        <div>

          <h2>

            Today's Mission

          </h2>

          <span>

            {completed}/{tasks.length} Completed

          </span>

        </div>

        <div className="today-progress">

          <CheckCircle2 size={18}/>

          {progress}%

        </div>

      </div>

      <form

        className="today-add"

        onSubmit={submit}

      >

        <input

          value={text}

          onChange={e=>setText(e.target.value)}

          placeholder="Add today's mission..."

        />

        <button type="submit">

          <Plus size={18}/>

        </button>

      </form>

      <div className="today-list">

        {

          tasks.map(task=>(

            <label

              key={task.id}

              className={`today-task ${task.completed?"completed":""}`}

            >

              <input

                type="checkbox"

                checked={task.completed}

                onChange={()=>toggleTask(task.id)}

              />

              <span>

                {task.text}

              </span>

            </label>

          ))

        }

      </div>

    </section>

  );

}

export default Today;