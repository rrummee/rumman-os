import "./MissionHero.css";

import {
  CalendarDays,
  Target,
  Dumbbell,
  GraduationCap,
  HeartPulse,
} from "lucide-react";

import { useApp } from "../context/AppContext";

function MissionHero() {

  const { tasks, health } = useApp();

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const progress = Math.round(
    completed / (tasks.length || 1) * 100
  );

  const greeting = (() => {

    const h = new Date().getHours();

    if(h<12) return "GOOD MORNING ☀️";

    if(h<17) return "GOOD AFTERNOON ☀️";

    return "GOOD EVENING 🌙";

  })();

  const today = new Date().toLocaleDateString(

    "en-US",

    {

      weekday:"long",

      month:"long",

      day:"numeric",

      year:"numeric",

    }

  );

  return(

    <section className="mission-hero">

      <div className="hero-overlay">

        <div className="hero-top">

          <div>

            <div className="hero-greeting">

              {greeting}

            </div>

            <h1>

              Discipline

              <br/>

              Today.

              <br/>

              Freedom

              <br/>

              Tomorrow.

            </h1>

            <div className="hero-date">

              <CalendarDays size={16}/>

              {today}

            </div>

          </div>

          <div>

            <div

              className="progress-circle"

              style={{

                background:

                `radial-gradient(circle,#0F172A 64%,transparent 65%),conic-gradient(#31D4FF ${progress*3.6}deg,rgba(255,255,255,.08) 0deg)`

              }}

            >

              {progress}%

            </div>

            <div className="progress-label">

              {completed}/{tasks.length}

              <br/>

              Tasks

            </div>

          </div>

        </div>

        <div className="hero-cards">

          <div className="hero-card">

            <HeartPulse size={18}/>

            <p>

              {health.weight} kg

            </p>

          </div>

          <div className="hero-card">

            <Target size={18}/>

            <p>

              Goal {health.targetWeight} kg

            </p>

          </div>

          <div className="hero-card">

            <Dumbbell size={18}/>

            <p>

              {health.workout}

            </p>

          </div>

          <div className="hero-card">

            <GraduationCap size={18}/>

            <p>

              CCNY 2026

            </p>

          </div>

        </div>

      </div>

    </section>

  );

}

export default MissionHero;