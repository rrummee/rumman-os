import {

  Heart,

  GraduationCap,

  BriefcaseBusiness,

  Mountain,

  Flag,

  Settings,

} from "lucide-react";

const dashboardModules=[

  {

    id:1,

    title:"Health",

    icon:Heart,

    accent:"#EF4444",

    route:"/health",

    valueType:"health",

  },

  {

    id:2,

    title:"CCNY",

    icon:GraduationCap,

    accent:"#3B82F6",

    route:"/ccny",

    valueType:"ccny",

  },

  {

    id:3,

    title:"Work",

    icon:BriefcaseBusiness,

    accent:"#F59E0B",

    route:"/work",

    valueType:"work",

  },

  {

    id:4,

    title:"Adventure",

    icon:Mountain,

    accent:"#22C55E",

    route:"/adventure",

    valueType:"adventure",

  },

  {

    id:5,

    title:"USA Life",

    icon:Flag,

    accent:"#06B6D4",

    route:"/usa",

    valueType:"usa",

  },

  {

    id:6,

    title:"Settings",

    icon:Settings,

    accent:"#8B5CF6",

    route:"/settings",

    valueType:"settings",

  },

];

export default dashboardModules;