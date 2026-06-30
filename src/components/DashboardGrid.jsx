import DashboardTile from "./DashboardTile";
import dashboardModules from "../constants/dashboard";
import { useApp } from "../context/AppContext";

function DashboardGrid() {
  const { health } = useApp();

  const getTileProps = (module) => {
    switch (module.valueType) {
      case "health":
        return {
          value: `${health.weight} kg`,
          subtitle: "Current Weight",
          status: "Healthy",
          details: [
            {
              label: "Workout",
              value: health.workout,
            },
            {
              label: "Water",
              value: `${health.water} L`,
            },
            {
              label: "Goal",
              value: "Fat Loss",
            },
          ],
        };

      case "ccny":
        return {
          value: "Fall 2026",
          subtitle: "MS Architecture",
          status: "Preparing",
          details: [
            {
              label: "Status",
              value: "Admitted",
            },
            {
              label: "Visa",
              value: "F-1 COS",
            },
            {
              label: "Credits",
              value: "12",
            },
          ],
        };

      case "work":
        return {
          value: "3",
          subtitle: "Active Projects",
          status: "Busy",
          details: [
            {
              label: "Office",
              value: "Interior Cafe",
            },
            {
              label: "Meetings",
              value: "2",
            },
            {
              label: "Priority",
              value: "High",
            },
          ],
        };

      case "adventure":
        return {
          value: "Next Trip",
          subtitle: "Camping",
          status: "Ready",
          details: [
            {
              label: "Location",
              value: "Adirondacks",
            },
            {
              label: "Gear",
              value: "80%",
            },
            {
              label: "Budget",
              value: "$250",
            },
          ],
        };

      case "usa":
        return {
          value: "USA Life",
          subtitle: "Daily Living",
          status: "Good",
          details: [
            {
              label: "Insurance",
              value: "Active",
            },
            {
              label: "Bills",
              value: "2 Due",
            },
            {
              label: "DMV",
              value: "Pending",
            },
          ],
        };

      case "settings":
        return {
          value: "System",
          subtitle: "Preferences",
          status: "Updated",
          details: [
            {
              label: "Theme",
              value: "Dark",
            },
            {
              label: "Version",
              value: "3.0",
            },
            {
              label: "Backup",
              value: "Soon",
            },
          ],
        };

      default:
        return {};
    }
  };

  return (
    <div className="dashboard-grid">
      {dashboardModules.map((module) => (
        <DashboardTile
          key={module.id}
          icon={module.icon}
          title={module.title}
          accent={module.accent}
          link={module.route}
          {...getTileProps(module)}
        />
      ))}
    </div>
  );
}

export default DashboardGrid;