import { useEffect, useState } from "react";

export interface TabsModal {
  name: string;
  value: string;
  id: string;
}

interface NavBarProps {
  tabs: TabsModal[];
  onTabSelect?: (tab: { name: string; value: string; id: string }) => void;
  navBarType: "round" | "underline" | "icon" | "vertical";
  children?: React.ReactNode;
  border?: boolean;
  selectedTab?: string;
}

export default function NavBarRound({
  tabs,
  onTabSelect,
  navBarType,
  children,
  border = true,
  selectedTab: externalSelectedTab,
}: NavBarProps) {
  const [selectedTab, setSelectedTab] = useState(tabs[0]?.value || "");

  const handleTabClick = (tab: TabsModal) => {
    setSelectedTab(tab.value);
    onTabSelect?.(tab);
  };

  useEffect(() => {
    if (externalSelectedTab && externalSelectedTab !== selectedTab) {
      setSelectedTab(externalSelectedTab);
    }
  }, [externalSelectedTab]);

  return (
    <div className="space-y-6">
      <div
        className={`p-3 ${
          border ? "border border-gray-200 dark:border-gray-800" : ""
        } rounded-xl bg-white dark:bg-white/[0.03] flex flex-col`}
      >
        {" "}
        {/* MODIFIED SECTION FOR "round" */}
        {navBarType == "round" && (
          <nav className="flex overflow-x-auto rounded-lg bg-gray-50 dark:bg-gray-800 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={`relative inline-flex items-center rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ease-in-out
          ${
            selectedTab === tab.value
              ? "bg-brand-500 text-white dark:bg-brand-500 dark:text-white"
              : "bg-transparent text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
          }`}
                onClick={() => handleTabClick(tab)}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        )}
        {/* Other navBarTypes remain unchanged */}
        {navBarType == "underline" && (
          <nav className="flex overflow-x-auto rounded-lg bg-gray-50">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={`relative inline-flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 ease-in-out
                                ${
                                  selectedTab === tab.value
                                    ? "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-3/4 after:h-0.5 after:bg-brand-400 after:rounded-full text-brand-400 hover:text-brand-500 dark:text-brand-400"
                                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                }
                            `}
                onClick={() => handleTabClick(tab)}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        )}
        {navBarType == "icon" && (
          <nav className="flex space-x-4">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={`flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 ease-in-out
                                ${
                                  selectedTab === tab.value
                                    ? "text-gray-900 dark:text-white"
                                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                }
                            `}
                onClick={() => handleTabClick(tab)}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        )}
        {navBarType === "vertical" && (
          <div className="flex flex-col md:flex-row md:space-x-6">
            <nav className="flex overflow-x-auto pb-2 md:w-[200px] md:flex-col md:space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  className={`flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 ease-in-out
                                        ${
                                          selectedTab === tab.value
                                            ? "inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ease-in-out sm:p-3 text-brand-500 dark:bg-brand-400/20 dark:text-brand-400 bg-brand-50"
                                            : "inline-flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ease-in-out sm:p-3 bg-transparent text-gray-500 border-transparent hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                        }
                                    `}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab.name}
                </button>
              ))}
            </nav>

            <div className="mt-4 md:mt-0 md:flex-1">{children}</div>
          </div>
        )}
        {(navBarType === "round" ||
          navBarType === "underline" ||
          navBarType === "icon") && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
