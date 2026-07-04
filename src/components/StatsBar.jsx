import "./StatsBar.css";

import {

  Heart,

  GraduationCap,

  BriefcaseBusiness,

  Mountain,

} from "lucide-react";

import { useApp } from "../context/AppContext";

function StatsBar(){

  const{

    health,

    tasks,

  }=useApp();

  const completed=tasks.filter(

    t=>t.completed

  ).length;

  return(

    <section className="stats-bar">

      <div className="stat-box">

        <Heart size={18}/>

        <h3>{health.weight} kg</h3>

        <span>Weight</span>

      </div>

      <div className="stat-box">

        <GraduationCap size={18}/>

        <h3>{completed}</h3>

        <span>Tasks</span>

      </div>

      <div className="stat-box">

        <BriefcaseBusiness size={18}/>

        <h3>3</h3>

        <span>Projects</span>

      </div>

      <div className="stat-box">

        <Mountain size={18}/>

        <h3>4</h3>

        <span>Treks</span>

      </div>

    </section>

  );

}

export default StatsBar;