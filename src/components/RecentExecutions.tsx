import React from 'react';
import { CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';

const RecentExecutions: React.FC = () => {
  const executions = [
    {
      id: 1,
      workflow: 'Slack Notifications',
      status: 'success',
      duration: '1.2s',
      timestamp: '2 minutes ago'
    },
    {
      id: 2,
      workflow: 'Email Marketing Sync',
      status: 'success',
      duration: '3.1s',
      timestamp: '5 minutes ago'
    },
    {
      id: 3,
      workflow: 'Invoice Processing',
      status: 'error',
      duration: '0.8s',
      timestamp: '8 minutes ago'
    },
    {
      id: 4,
      workflow: 'Social Media Monitor',
      status: 'success',
      duration: '2.7s',
      timestamp: '12 minutes ago'
    },
    {
      id: 5,
      workflow: 'Customer Onboarding',
      status: 'running',
      duration: '-',
      timestamp: '15 minutes ago'
    },
    {
      id: 6,
      workflow: 'Data Backup',
      status: 'success',
      duration: '45.2s',
      timestamp: '1 hour ago'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-400" />;
      case 'running':
        return <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-400';
      case 'error':
        return 'text-red-400';
      case 'running':
        return 'text-blue-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 h-fit">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Recent Executions</h3>
        <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-200">
          View All
        </button>
      </div>
      
      <div className="space-y-3">
        {executions.map((execution) => (
          <div key={execution.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center space-x-3">
              {getStatusIcon(execution.status)}
              <div>
                <p className="text-white text-sm font-medium">{execution.workflow}</p>
                <p className="text-gray-400 text-xs">{execution.timestamp}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium capitalize ${getStatusColor(execution.status)}`}>
                {execution.status}
              </p>
              <p className="text-gray-400 text-xs">{execution.duration}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-600">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Success Rate (24h)</span>
          <span className="text-green-400 font-medium">94.2%</span>
        </div>
        <div className="mt-2 w-full bg-gray-600 rounded-full h-2">
          <div className="bg-green-400 h-2 rounded-full" style={{ width: '94.2%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default RecentExecutions;