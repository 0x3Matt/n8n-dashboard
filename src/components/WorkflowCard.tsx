import React from 'react';
import { Play, Pause, Settings, MoreHorizontal, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Workflow {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'error';
  lastRun: string;
  executions: number;
  successRate: number;
  nodes: number;
}

interface WorkflowCardProps {
  workflow: Workflow;
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({ workflow }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'paused':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'error':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'paused':
        return <Clock className="w-4 h-4" />;
      case 'error':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-gray-700 rounded-lg p-4 border border-gray-600 hover:border-gray-500 transition-all duration-200 hover:shadow-lg group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors duration-200">
            {workflow.name}
          </h4>
          <p className="text-gray-400 text-sm">{workflow.description}</p>
        </div>
        <button className="p-1 hover:bg-gray-600 rounded transition-colors duration-200">
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      
      <div className="flex items-center space-x-2 mb-4">
        <span className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getStatusColor(workflow.status)}`}>
          {getStatusIcon(workflow.status)}
          <span className="capitalize">{workflow.status}</span>
        </span>
        <span className="text-gray-400 text-xs">{workflow.nodes} nodes</span>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mb-4 text-xs">
        <div>
          <p className="text-gray-400">Last Run</p>
          <p className="text-white font-medium">{workflow.lastRun}</p>
        </div>
        <div>
          <p className="text-gray-400">Executions</p>
          <p className="text-white font-medium">{workflow.executions}</p>
        </div>
        <div>
          <p className="text-gray-400">Success Rate</p>
          <p className={`font-medium ${workflow.successRate > 95 ? 'text-green-400' : workflow.successRate > 85 ? 'text-yellow-400' : 'text-red-400'}`}>
            {workflow.successRate}%
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center space-x-1">
          <Play className="w-4 h-4" />
          <span>Execute</span>
        </button>
        <button className="p-2 hover:bg-gray-600 rounded-lg transition-colors duration-200">
          <Settings className="w-4 h-4 text-gray-400" />
        </button>
        <button className="p-2 hover:bg-gray-600 rounded-lg transition-colors duration-200">
          {workflow.status === 'active' ? (
            <Pause className="w-4 h-4 text-gray-400" />
          ) : (
            <Play className="w-4 h-4 text-gray-400" />
          )}
        </button>
      </div>
    </div>
  );
};

export default WorkflowCard;