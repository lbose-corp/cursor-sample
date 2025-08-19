'use client';

export default function ProjectProgress() {
  // サンプルデータ
  const projectData = {
    name: 'TaskFlow 開発プロジェクト',
    startDate: '2024-10-01',
    endDate: '2025-06-30',
    totalEpics: 8,
    completedEpics: 3,
    totalStories: 156,
    completedStories: 89,
    totalPoints: 520,
    completedPoints: 312
  };

  const epicProgress = (projectData.completedEpics / projectData.totalEpics) * 100;
  const storyProgress = (projectData.completedStories / projectData.totalStories) * 100;
  const pointProgress = (projectData.completedPoints / projectData.totalPoints) * 100;

  const getOverallProgress = () => {
    return ((epicProgress + storyProgress + pointProgress) / 3).toFixed(1);
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 60) return 'text-blue-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{projectData.name}</h3>
        <p className="text-sm text-gray-600">
          期間: {projectData.startDate} - {projectData.endDate}
        </p>
      </div>
      
      <div className="mb-6">
        <div className="text-center">
          <span className={`text-5xl font-bold ${getProgressColor(parseFloat(getOverallProgress()))}`}>
            {getOverallProgress()}%
          </span>
          <div className="text-sm text-gray-500">全体進捗率</div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* エピック進捗 */}
        <div className="text-center">
          <div className="mb-3">
            <div className="text-2xl font-bold text-blue-600">{epicProgress.toFixed(1)}%</div>
            <div className="text-sm text-gray-500">エピック進捗</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${epicProgress}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            {projectData.completedEpics} / {projectData.totalEpics} 完了
          </div>
        </div>
        
        {/* ストーリー進捗 */}
        <div className="text-center">
          <div className="mb-3">
            <div className="text-2xl font-bold text-green-600">{storyProgress.toFixed(1)}%</div>
            <div className="text-sm text-gray-500">ストーリー進捗</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${storyProgress}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            {projectData.completedStories} / {projectData.totalStories} 完了
          </div>
        </div>
        
        {/* ポイント進捗 */}
        <div className="text-center">
          <div className="mb-3">
            <div className="text-2xl font-bold text-purple-600">{pointProgress.toFixed(1)}%</div>
            <div className="text-sm text-gray-500">ポイント進捗</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${pointProgress}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            {projectData.completedPoints} / {projectData.totalPoints} ポイント
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">{projectData.totalEpics}</div>
            <div className="text-sm text-gray-500">総エピック数</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">{projectData.totalStories}</div>
            <div className="text-sm text-gray-500">総ストーリー数</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">{projectData.totalPoints}</div>
            <div className="text-sm text-gray-500">総ポイント数</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">8ヶ月</div>
            <div className="text-sm text-gray-500">プロジェクト期間</div>
          </div>
        </div>
      </div>
    </div>
  );
}
