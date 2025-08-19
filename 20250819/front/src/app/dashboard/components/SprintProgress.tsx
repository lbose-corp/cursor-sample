'use client';

export default function SprintProgress() {
  // サンプルデータ
  const sprintData = {
    name: 'Sprint 3',
    startDate: '2025-01-20',
    endDate: '2025-02-02',
    totalPoints: 40,
    completedPoints: 30,
    remainingDays: 3
  };

  const progressPercentage = (sprintData.completedPoints / sprintData.totalPoints) * 100;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">スプリント進捗</h3>
        <span className="text-sm text-gray-500">
          {sprintData.startDate} - {sprintData.endDate}
        </span>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>完了: {sprintData.completedPoints} / {sprintData.totalPoints} ポイント</span>
          <span>{progressPercentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{sprintData.completedPoints}</div>
          <div className="text-sm text-gray-500">完了ポイント</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">{sprintData.remainingDays}</div>
          <div className="text-sm text-gray-500">残り日数</div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">目標達成予定</span>
          <span className="text-green-600 font-medium">順調</span>
        </div>
      </div>
    </div>
  );
}
