import {

  createContext,

  useContext,

  useEffect,

  useState,

} from "react";

const AppContext=createContext();

const defaultHealth={

  weight:82,

  targetWeight:75,

  workout:"Push Day",

  water:2.2,

  waterGoal:3,

  steps:8654,

};

const defaultCCNY={

  status:"Accepted",

  semester:"Fall 2026",

  credits:12,

  totalCredits:36,

  gpa:"--",

};

const defaultAdventure={

  nextTrip:"Delaware Water Gap",

  budget:150,

  campingNights:2,

  totalHikes:4,

};

const defaultUSA={

  city:"Secaucus",

  state:"New Jersey",

  visa:"F-2",

  gym:true,

};

const defaultTasks=[

  {

    id:1,

    text:"Gym",

    completed:false,

  },

  {

    id:2,

    text:"Drink 3L Water",

    completed:false,

  },

  {

    id:3,

    text:"Architecture Study",

    completed:true,

  },

];

function load(key,fallback){

  try{

    const value=localStorage.getItem(key);

    return value

      ?JSON.parse(value)

      :fallback;

  }

  catch{

    return fallback;

  }

}

export function AppProvider({

  children,

}){

  const[health,setHealth]=useState(

    ()=>load("rumman-health",defaultHealth)

  );

  const[ccny,setCcny]=useState(

    ()=>load("rumman-ccny",defaultCCNY)

  );

  const[adventure,setAdventure]=useState(

    ()=>load("rumman-adventure",defaultAdventure)

  );

  const[usa,setUsa]=useState(

    ()=>load("rumman-usa",defaultUSA)

  );

  const[tasks,setTasks]=useState(

    ()=>load("rumman-tasks",defaultTasks)

  );

  function toggleTask(id){

    setTasks(tasks=>

      tasks.map(task=>

        task.id===id

          ?{

              ...task,

              completed:!task.completed,

            }

          :task

      )

    );

  }

  function addTask(text){

    setTasks(tasks=>[

      ...tasks,

      {

        id:Date.now(),

        text,

        completed:false,

      },

    ]);

  }

  useEffect(()=>{

    localStorage.setItem(

      "rumman-health",

      JSON.stringify(health)

    );

  },[health]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-ccny",

      JSON.stringify(ccny)

    );

  },[ccny]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-adventure",

      JSON.stringify(adventure)

    );

  },[adventure]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-usa",

      JSON.stringify(usa)

    );

  },[usa]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-tasks",

      JSON.stringify(tasks)

    );

  },[tasks]);

  return(

    <AppContext.Provider

      value={{

        health,

        setHealth,

        ccny,

        setCcny,

        adventure,

        setAdventure,

        usa,

        setUsa,

        tasks,

        toggleTask,

        addTask,

      }}

    >

      {children}

    </AppContext.Provider>

  );

}

export function useApp(){

  return useContext(AppContext);

}