interface FilterTab {
  id: string;
  label: string;
  count?: number;
}

interface FilterTabsProps {
  tabs: FilterTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function FilterTabs({ tabs, activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              isActive
                ? 'shadow-sm'
                : 'hover:bg-gray-50'
            }`}
            style={
              isActive
                ? {
                    backgroundColor: '#E79824',
                    color: '#FFFFFF',
                  }
                : {
                    backgroundColor: '#FFFFFF',
                    color: '#4E4D4D',
                    border: '1px solid #E5E5E5',
                  }
            }
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold"
                style={
                  isActive
                    ? {
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        color: '#FFFFFF',
                      }
                    : {
                        backgroundColor: '#F7F7F7',
                        color: '#9D9D9D',
                      }
                }
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
