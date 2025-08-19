'use client';

export default function TeamVelocity() {
  // サンプルデータ
  const velocityData = [
    { sprint: 'Sprint 1', points: 28, color: 'bg-blue-500' },
    { sprint: 'Sprint 2', points: 32, color: 'bg-green-500' },
    { sprint: 'Sprint 3', points: 30, color: 'bg-purple-500' },
    { sprint: 'Sprint 4', points: 35, color: 'bg-orange-500' },
    { sprint: 'Sprint 5', points: 32, color: 'bg-indigo-500' },
    { sprint: 'Sprint 6', points: 38, color: 'bg-pink-500' }
  ];

  const averageVelocity = velocityData.reduce((sum, item) => sum + item.points, 0) / velocityData.length;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">チームベロシティ</h3>
        <span className="text-sm text-gray-500">過去6スプリント</span>
      </div>
      
      <div className="mb-6">
        <div className="text-center mb-2">
          <span className="text-3xl font-bold text-blue-600">{averageVelocity.toFixed(1)}</span>
          <span className="text-sm text-gray-500 ml-2">平均ポイント</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {velocityData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-gray-600 w-16">{item.sprint}</span>
            <div className="flex-1 mx-3">
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${item.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${(item.points / 40) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-900 w-8 text-right">{item.points}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">トレンド</span>
          <span className="text-green-600 font-medium">上昇傾向</span>
        </div>
      </div>
    </div>
  );
}
