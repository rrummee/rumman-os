import "./BottomNav.css";

import { NavLink } from "react-router-dom";

import {
  House,
  Heart,
  GraduationCap,
  BriefcaseBusiness,
  Mountain,
  Flag,
  Settings,
} from "lucide-react";

const items = [

  {
    label:"Home",
    to:"/",
    icon:House,
  },

  {
    label:"Health",
    to:"/health",
    icon:Heart,
  },

  {
    label:"CCNY",
    to:"/ccny",
    icon:GraduationCap,
  },

  {
    label:"Work",
    to:"/work",
    icon:BriefcaseBusiness,
  },

  {
    label:"Adventure",
    to:"/adventure",
    icon:Mountain,
  },

  {
    label:"USA",
    to:"/usa",
    icon:Flag,
  },

  {
    label:"Settings",
    to:"/settings",
    icon:Settings,
  },

];

function BottomNav(){

  return(

    <nav className="bottom-nav">

      {

        items.map(item=>{

          const Icon=item.icon;

          return(

            <NavLink

              key={item.label}

              to={item.to}

              end={item.to==="/"}

              className={({isActive})=>

                isActive

                ?"nav-item active"

                :"nav-item"

              }

            >

              <div className="nav-icon">

                <Icon

                  size={22}

                  strokeWidth={2.2}

                />

              </div>

              <span>

                {item.label}

              </span>

            </NavLink>

          );

        })

      }

    </nav>

  );

}

export default BottomNav;