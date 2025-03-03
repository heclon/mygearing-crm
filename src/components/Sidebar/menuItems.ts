// This file likely defines menu items for the sidebar
// Let's add Account to the menu items if it's not already there

import {
  IconAgents,
  IconProperties,
  IconDevelopers,
  IconAccounts,
  IconProjects,
  // Add any other icons needed
} from "./icons";

export const menuItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: IconDashboard,
  },
  {
    title: "Accounts",
    path: "/account",
    icon: IconAccounts,
  },
  {
    title: "Agents",
    path: "/agent",
    icon: IconAgents,
  },
  {
    title: "Properties",
    path: "/property",
    icon: IconProperties,
  },
  {
    title: "Developers",
    path: "/developer",
    icon: IconDevelopers,
  },
  {
    title: "Projects",
    path: "/project",
    icon: IconProjects,
  },
  // Other menu items
];
