import DashboardTile from "./DashboardTile";
import Card from "./Card";
import { useApp } from "../context/AppContext";

function DashboardGrid() {
  const { health } = useApp();

  return (
    <div className="dashboard-grid">

      <DashboardTile
        icon="❤️"
        title="Health"
        value={`${health.weight} kg`}
        subtitle="Current Weight"
        accent="#ef4444"
        status="Healthy"
        statusColor="#22c55e"
        details={[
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
        ]}
        link="/health"
      />

      <Card
        emoji="🎓"
        title="CCNY"
        text="Admission • Classes • Visa"
        link="/ccny"
      />

      <Card
        emoji="💼"
        title="Work"
        text="Architecture • Projects"
        link="/work"
      />

      <Card
        emoji="🥾"
        title="Adventure"
        text="Camping • Trekking • Travel"
        link="/adventure"
      />

      <Card
        emoji="🇺🇸"
        title="USA Life"
        text="Bills • Shopping • Documents"
        link="/usa"
      />

      <Card
        emoji="⚙️"
        title="Settings"
        text="Profile • Theme • Backup"
        link="/settings"
      />

    </div>
  );
}

export default DashboardGrid;