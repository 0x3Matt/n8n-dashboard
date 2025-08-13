import React from 'react';
import { Home, Workflow, Activity, Database, Users, BarChart3, Plus } from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Workflow, label: 'Workflows', count: 12 },
    { icon: Activity, label: 'Executions', count: 156 },
    { icon: Database, label: 'Credentials' },
    { icon: Users, label: 'Templates' },
    { icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <aside className="w-64 bg-gray-800 border-r border-gray-700 min-h-screen">
      <div className="p-6">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2 mb-6">
          <Plus className="w-4 h-4" />
          <span>New Workflow</span>
        </button>
        
        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                item.active 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.count && (
                <span className={`text-xs px-2 py-1 rounded-full ${
                  item.active ? 'bg-blue-500' : 'bg-gray-600 group-hover:bg-gray-600'
                }`}>
                  {item.count}
                </span>
              )}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;