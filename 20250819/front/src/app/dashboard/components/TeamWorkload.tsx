'use client';

export default function TeamWorkload() {
  // サンプルデータ
  const teamMembers = [
    {
      name: '田中太郎',
      role: 'フロントエンド',
      currentTasks: 3,
      completedTasks: 8,
      workload: 75,
      avatar: 'TT'
    },
    {
      name: '佐藤花子',
      role: 'デザイナー',
      currentTasks: 2,
      completedTasks: 5,
      workload: 60,
      avatar: 'SK'
    },
    {
      name: '山田次郎',
      role: 'バックエンド',
      currentTasks: 4,
      completedTasks: 6,
      workload: 85,
      avatar: 'YJ'
    },
    {
      name: '鈴木美咲',
      role: 'QA',
      currentTasks: 2,
      completedTasks: 7,
      workload: 50,
      avatar: 'SM'
    }
  ];

  const getWorkloadColor = (workload: number) => {
    if (workload >= 80) return 'text-red-600';
    if (workload >= 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getWorkloadStatus = (workload: number) => {
    if (workload >= 80) return '高負荷';
    if (workload >= 60) return '中負荷';
    return '適正';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">チーム作業負荷</h3>
      
      <div className="space-y-4">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">{member.avatar}</span>
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${getWorkloadColor(member.workload)}`}>
                    {member.workload}%
                  </p>
                  <p className="text-xs text-gray-500">{getWorkloadStatus(member.workload)}</p>
                </div>
              </div>
              
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      member.workload >= 80 ? 'bg-red-500' : 
                      member.workload >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${member.workload}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>進行中: {member.currentTasks}</span>
                <span>完了: {member.completedTasks}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <span className="text-sm text-gray-500">平均負荷: </span>
          <span className="text-sm font-medium text-gray-900">
            {(teamMembers.reduce((sum, member) => sum + member.workload, 0) / teamMembers.length).toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
