import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import React from "react";
import { LayoutDashboard, SettingsIcon } from "lucide-react";

// Extend dayjs with custom parsing support
dayjs.extend(customParseFormat);

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
};

export class Utility {
  /**
   * Generates a list of navigation items based on permission modules.
   */
  static generateNavBarItem(): NavItem[] {
    const staticPages: NavItem[] = [
      {
        name: "Dashboard",
        icon: React.createElement(LayoutDashboard),
        path: "/dashboard",
      },
      {
        name: "Setting",
        icon: React.createElement(SettingsIcon),
        path: "/setting",
      },
    ];

    return staticPages;
  }
}