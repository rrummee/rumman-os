import MissionHero from "../components/MissionHero";
import DashboardGrid from "../components/DashboardGrid";
import BottomNav from "../components/BottomNav";

function Home() {
  return (
    <div className="app">

      <MissionHero />

      <DashboardGrid />

      <BottomNav />

    </div>
  );
}

export default Home;