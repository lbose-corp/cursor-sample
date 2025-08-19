'use client';

import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import SprintProgress from './components/SprintProgress';
import TeamVelocity from './components/TeamVelocity';
import CompletionRate from './components/CompletionRate';
import BlockerList from './components/BlockerList';
import TeamWorkload from './components/TeamWorkload';
import ProjectProgress from './components/ProjectProgress';

export default function Dashboard() {
  const [selectedSprint, setSelectedSprint] = useState('current');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
      
      <div className="lg:ml-64">
        <DashboardHeader 
          selectedSprint={selectedSprint}
          setSelectedSprint={setSelectedSprint}
          selectedTeam={selectedTeam}
          setSelectedTeam={setSelectedTeam}
          onMenuToggle={toggleSidebar}
        />
        
        <main className="container mx-auto px-4 py-6">
          {/* メイン指標セクション */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">完了タスク</h3>
              <p className="text-3xl font-bold text-green-600">24</p>
              <p className="text-sm text-gray-400">前週比 +12%</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">進行中タスク</h3>
              <p className="text-3xl font-bold text-blue-600">8</p>
              <p className="text-sm text-gray-400">残り3日</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">チームベロシティ</h3>
              <p className="text-3xl font-bold text-purple-600">32</p>
              <p className="text-sm text-gray-400">ストーリーポイント</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">スプリント進捗</h3>
              <p className="text-3xl font-bold text-orange-600">75%</p>
              <p className="text-sm text-gray-400">目標達成予定</p>
            </div>
          </div>

          {/* チャートセクション */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <SprintProgress />
            <TeamVelocity />
          </div>

          {/* 詳細情報セクション */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <CompletionRate />
            <BlockerList />
            <TeamWorkload />
          </div>

          {/* プロジェクト全体進捗 */}
          <ProjectProgress />
        </main>
      </div>
    </div>
  );
}
