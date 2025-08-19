'use client';

export default function BlockerList() {
  // サンプルデータ
  const blockers = [
    {
      id: 1,
      title: 'API仕様書の確認待ち',
      description: 'バックエンドチームからの仕様書確認が必要',
      priority: 'high',
      assignee: '田中太郎',
      status: 'open',
      createdAt: '2025-01-25'
    },
    {
      id: 2,
      title: 'デザインアセット不足',
      description: 'アイコンとボタンのデザインが未完成',
      priority: 'medium',
      assignee: '佐藤花子',
      status: 'in-progress',
      createdAt: '2025-01-24'
    },
    {
      id: 3,
      title: 'テスト環境の不具合',
      description: 'テストサーバーでログインができない',
      priority: 'high',
      assignee: '山田次郎',
      status: 'open',
      createdAt: '2025-01-23'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">ブロッカー一覧</h3>
        <span className="text-sm text-gray-500">{blockers.length}件</span>
      </div>
      
      <div className="space-y-3">
        {blockers.map((blocker) => (
          <div key={blocker.id} className="border border-gray-200 rounded-lg p-3">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{blocker.title}</h4>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(blocker.priority)}`}>
                {blocker.priority === 'high' ? '高' : blocker.priority === 'medium' ? '中' : '低'}
              </span>
            </div>
            
            <p className="text-xs text-gray-600 mb-2 line-clamp-2">{blocker.description}</p>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>担当: {blocker.assignee}</span>
              <span>{blocker.createdAt}</span>
            </div>
            
            <div className="mt-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(blocker.status)}`}>
                {blocker.status === 'open' ? '未対応' : blocker.status === 'in-progress' ? '対応中' : '解決済み'}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md border border-blue-200 hover:border-blue-300 transition-colors">
          すべてのブロッカーを表示
        </button>
      </div>
    </div>
  );
}
