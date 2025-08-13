import React from 'react';
import StatsOverview from './StatsOverview';
import WorkflowGrid from './WorkflowGrid';
import RecentExecutions from './RecentExecutions';

const MainContent: React.FC = () => {
  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">Dashboard</h2>
            <p className="text-gray-400 mt-1">Welcome back! Here's what's happening with your workflows.</p>
          </div>
        </div>
        
        <StatsOverview />
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <WorkflowGrid />
          </div>
          <div className="xl:col-span-1">
            <RecentExecutions />
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;