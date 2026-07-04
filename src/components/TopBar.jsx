import "./TopBar.css";

import { Search, Bell, UserCircle2 } from "lucide-react";

function TopBar({

  title,

  subtitle,

}) {

  const now = new Date();

  const time = now.toLocaleTimeString([],{

    hour:"2-digit",

    minute:"2-digit",

  });

  return(

    <header className="top-bar">

      <div className="top-bar-left">

        <div className="hero-greeting">

          {time}

        </div>

        <h1>

          {title}

        </h1>

        <p>

          {subtitle}

        </p>

      </div>

      <div className="top-actions">

        <button className="top-btn">

          <Search size={20}/>

        </button>

        <button className="top-btn">

          <Bell size={20}/>

        </button>

        <button className="top-btn">

          <UserCircle2 size={20}/>

        </button>

      </div>

    </header>

  );

}

export default TopBar;