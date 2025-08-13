import React from 'react';
import WorkflowCard from './WorkflowCard';

const WorkflowGrid: React.FC = () => {
  const workflows = [
    {
      id: 1,
      name: 'Slack Notifications',
      description: 'Send automated messages to Slack channels',
      status: 'active',
      lastRun: '2 hours ago',
      executions: 156,
      successRate: 98.2,
      nodes: 4
    },
    {
      id: 2,
      name: 'Email Marketing Sync',
      description: 'Sync contacts between CRM and email platform',
      status: 'active',
      lastRun: '30 minutes ago',
      executions: 89,
      successRate: 95.5,
      nodes: 6
    },
    {
      id: 3,
      name: 'Data Backup',
      description: 'Daily backup of database to cloud storage',
      status: 'paused',
      lastRun: '1 day ago',
      executions: 342,
      successRate: 99.1,
      nodes: 3
    },
    {
      id: 4,
      name: 'Invoice Processing',
      description: 'Automated invoice generation and email sending',
      status: 'error',
      lastRun: '5 minutes ago',
      executions: 67,
      successRate: 87.3,
      nodes: 8
    },
    {
      id: 5,
      name: 'Social Media Monitor',
      description: 'Track mentions and respond automatically',
      status: 'active',
      lastRun: '15 minutes ago',
      executions: 203,
      successRate: 92.1,
      nodes: 5
    },
    {
      id: 6,
      name: 'Customer Onboarding',
      description: 'Welcome new users with email sequence',
      status: 'active',
      lastRun: '1 hour ago',
      executions: 45,
      successRate: 100,
      nodes: 7
    }
  ];

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Your Workflows</h3>
        <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-200">
          View All
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </div>
    </div>
  );
};

export default WorkflowGrid;