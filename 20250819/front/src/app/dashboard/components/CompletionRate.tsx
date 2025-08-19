'use client';

export default function CompletionRate() {
  // サンプルデータ
  const completionData = {
    total: 32,
    completed: 24,
    inProgress: 6,
    blocked: 2
  };

  const completionRate = (completionData.completed / completionData.total) * 100;
  const inProgressRate = (completionData.inProgress / completionData.total) * 100;
  const blockedRate = (completionData.blocked / completionData.total) * 100;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">完了率</h3>
      
      <div className="mb-6">
        <div className="text-center mb-4">
          <span className="text-4xl font-bold text-green-600">{completionRate.toFixed(1)}%</span>
          <div className="text-sm text-gray-500">全体完了率</div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-green-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600">完了</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{completionData.completed}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600">進行中</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{completionData.inProgress}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600">ブロック</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{completionData.blocked}</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <span className="text-sm text-gray-500">残りタスク: </span>
          <span className="text-sm font-medium text-gray-900">{completionData.total - completionData.completed}</span>
        </div>
      </div>
    </div>
  );
}
