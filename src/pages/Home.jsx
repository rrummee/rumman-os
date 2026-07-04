import { useState } from "react";

import Layout from "../components/Layout";
import MissionHero from "../components/MissionHero";
import StatsBar from "../components/StatsBar";
import Today from "../components/Today";
import DashboardGrid from "../components/DashboardGrid";
import Notes from "../components/Notes";
import ExpenseTracker from "../components/ExpenseTracker";
import WeightTracker from "../components/WeightTracker";
import GoalProgress from "../components/GoalProgress";
import WorkoutHistory from "../components/WorkoutHistory";
import SmokingTracker from "../components/SmokingTracker";
import FloatingActionButton from "../components/FloatingActionButton";
import QuickActions from "../components/QuickActions";

function Home() {

  const [open, setOpen] = useState(false);

  return (

    <Layout
      title="Rumman OS"
      subtitle="Your Personal Life Operating System"
    >

      <MissionHero />

      <StatsBar />

      <Today />

      <DashboardGrid />

      <Notes />

      <ExpenseTracker />

      <WeightTracker />

      <GoalProgress />

      <WorkoutHistory />

      <SmokingTracker />

      <FloatingActionButton
        onClick={() => setOpen(true)}
      />

      <QuickActions
        open={open}
        onClose={() => setOpen(false)}
      />

    </Layout>

  );

}

export default Home;