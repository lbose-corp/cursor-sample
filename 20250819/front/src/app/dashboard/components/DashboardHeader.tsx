'use client';

interface DashboardHeaderProps {
  selectedSprint: string;
  setSelectedSprint: (sprint: string) => void;
  selectedTeam: string;
  setSelectedTeam: (team: string) => void;
  onMenuToggle: () => void;
}

export default function DashboardHeader({
  selectedSprint,
  setSelectedSprint,
  selectedTeam,
  setSelectedTeam,
  onMenuToggle
}: DashboardHeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* モバイルメニューボタン */}
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div>
              <h1 className="text-2xl font-bold text-gray-900">TaskFlow ダッシュボード</h1>
              <p className="text-sm text-gray-600">プロジェクトの進捗とチームの状況を一覧で確認</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* スプリント選択 */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">スプリント</label>
              <select
                value={selectedSprint}
                onChange={(e) => setSelectedSprint(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="current">現在のスプリント</option>
                <option value="previous">前スプリント</option>
                <option value="next">次スプリント</option>
              </select>
            </div>
            
            {/* チーム選択 */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">チーム</label>
              <select
                value={selectedTeam}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">全チーム</option>
                <option value="frontend">フロントエンド</option>
                <option value="backend">バックエンド</option>
                <option value="qa">QA</option>
                <option value="design">デザイン</option>
              </select>
            </div>
            
            {/* 更新ボタン */}
            <div className="flex flex-col justify-end">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm font-medium">
                更新
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
