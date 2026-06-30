import {
  Heart,
  GraduationCap,
  BriefcaseBusiness,
  Mountain,
  Flag,
  Settings,
} from "lucide-react";

import colors from "../styles/colors";

const dashboardModules = [
  {
    id: "health",
    title: "Health",
    icon: Heart,
    accent: colors.health,
    route: "/health",
    valueType: "health",
  },
  {
    id: "ccny",
    title: "CCNY",
    icon: GraduationCap,
    accent: colors.ccny,
    route: "/ccny",
    valueType: "ccny",
  },
  {
    id: "work",
    title: "Work",
    icon: BriefcaseBusiness,
    accent: colors.work,
    route: "/work",
    valueType: "work",
  },
  {
    id: "adventure",
    title: "Adventure",
    icon: Mountain,
    accent: colors.adventure,
    route: "/adventure",
    valueType: "adventure",
  },
  {
    id: "usa",
    title: "USA Life",
    icon: Flag,
    accent: colors.usa,
    route: "/usa",
    valueType: "usa",
  },
  {
    id: "settings",
    title: "Settings",
    icon: Settings,
    accent: colors.settings,
    route: "/settings",
    valueType: "settings",
  },
];

export default dashboardModules;