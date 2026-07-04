import "./DashboardGrid.css";
import DashboardTile from "./DashboardTile";
import dashboardModules from "../constants/dashboard";
import { useApp } from "../context/AppContext";

function DashboardGrid() {

  const { health, ccny, adventure, usa } = useApp();

  const getData = (type) => {

    switch (type) {

      case "health":

        return {

          value: `${health.weight} kg`,

          subtitle: "Fitness Dashboard",

          status: "Healthy",

          details: [

            { label: "Workout", value: health.workout },

            { label: "Water", value: `${health.water}/${health.waterGoal}L` },

            { label: "Steps", value: health.steps.toLocaleString() },

          ],

        };

      case "ccny":

        return {

          value: "Fall 2026",

          subtitle: "MS Architecture",

          status: "Preparing",

          details: [

            { label: "Visa", value: "F-1 COS" },

            { label: "Credits", value: "12" },

            { label: "Status", value: "Admitted" },

          ],

        };

      case "work":

        return {

          value: "3",

          subtitle: "Projects",

          status: "Busy",

          details: [

            { label: "Meetings", value: "2" },

            { label: "Priority", value: "High" },

            { label: "Studio", value: "ICS" },

          ],

        };

      case "adventure":

        return {

          value: adventure.nextTrip,

          subtitle: "Travel",

          status: "Planning",

          details: [

            { label: "Budget", value: `$${adventure.budget}` },

            { label: "Camping", value: adventure.campingNights },

            { label: "Treks", value: adventure.totalHikes },

          ],

        };

      case "usa":

        return {

          value: usa.city,

          subtitle: "Daily Life",

          status: "Growing",

          details: [

            { label: "Visa", value: usa.visa },

            { label: "State", value: usa.state },

            { label: "Gym", value: usa.gym ? "Active" : "Inactive" },

          ],

        };

      case "settings":

        return {

          value: "v1.0",

          subtitle: "Preferences",

          status: "Stable",

          details: [

            { label: "Theme", value: "Dark" },

            { label: "Storage", value: "Local" },

            { label: "Sync", value: "Soon" },

          ],

        };

      default:

        return {

          value: "",

          subtitle: "",

          status: "",

          details: [],

        };

    }

  };

  return (

    <section className="dashboard-section">

      <div className="section-title">

        Life Modules

      </div>

      <div className="dashboard-grid">

        {

          dashboardModules.map(module => (

            <DashboardTile

              key={module.id}

              icon={module.icon}

              title={module.title}

              accent={module.accent}

              link={module.route}

              {...getData(module.valueType)}

            />

          ))

        }

      </div>

    </section>

  );

}

export default DashboardGrid;