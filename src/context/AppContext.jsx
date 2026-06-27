import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

  // =========================
  // HEALTH
  // =========================

  const [health, setHealth] = useState(() => {

    const saved = localStorage.getItem("rummanHealth");

    if (saved) return JSON.parse(saved);

    return {
      weight: 82,
      workout: "Push",
      water: 3,
    };

  });

  // =========================
  // NOTES
  // =========================

  const [notes, setNotes] = useState(() => {
    return localStorage.getItem("rummanNotes") || "";
  });

  // =========================
  // TASKS
  // =========================

  const [tasks, setTasks] = useState(() => {

    const saved = localStorage.getItem("rummanTasks");

    if (saved) return JSON.parse(saved);

    return [
      {
        id: 1,
        text: "Leg Day at LA Fitness",
        done: false,
      },
      {
        id: 2,
        text: "Drink 3L Water",
        done: false,
      },
      {
        id: 3,
        text: "Review CCNY",
        done: false,
      },
      {
        id: 4,
        text: "Finish React Lesson",
        done: false,
      },
    ];

  });

  // =========================
  // SAVE HEALTH
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "rummanHealth",
      JSON.stringify(health)
    );

  }, [health]);

  // =========================
  // SAVE NOTES
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "rummanNotes",
      notes
    );

  }, [notes]);

  // =========================
  // SAVE TASKS
  // =========================

  useEffect(() => {

    localStorage.setItem(
      "rummanTasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  return (

    <AppContext.Provider
      value={{
        health,
        setHealth,

        notes,
        setNotes,

        tasks,
        setTasks,
      }}
    >

      {children}

    </AppContext.Provider>

  );

}

export function useApp() {
  return useContext(AppContext);
}