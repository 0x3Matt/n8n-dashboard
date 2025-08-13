import React from 'react';
import { TrendingUp, TrendingDown, Activity, CheckCircle, XCircle, Clock } from 'lucide-react';

const StatsOverview: React.FC = () => {
  const stats = [
    {
      label: 'Active Workflows',
      value: '12',
      change: '+2.5%',
      trending: 'up',
      icon: Activity,
      color: 'blue'
    },
    {
      label: 'Successful Executions',
      value: '1,247',
      change: '+12.3%',
      trending: 'up',
      icon: CheckCircle,
      color: 'green'
    },
    {
      label: 'Failed Executions',
      value: '23',
      change: '-8.1%',
      trending: 'down',
      icon: XCircle,
      color: 'red'
    },
    {
      label: 'Avg. Execution Time',
      value: '2.4s',
      change: '-5.2%',
      trending: 'down',
      icon: Clock,
      color: 'yellow'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500/10 text-blue-400',
      green: 'bg-green-500/10 text-green-400',
      red: 'bg-red-500/10 text-red-400',
      yellow: 'bg-yellow-500/10 text-yellow-400'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-200 hover:shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className={`flex items-center space-x-1 text-sm ${
              stat.trending === 'up' ? 'text-green-400' : 'text-red-400'
            }`}>
              {stat.trending === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{stat.change}</span>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;