import React, { useState, useEffect } from 'react';
import { Calendar, Mail, CheckSquare, Plus, Send, Archive, Clock, User, Search, Filter, Bell, Bot, Tag, MessageSquare, AlertCircle, Zap, Target, BookOpen, RefreshCw, Settings, Link, CheckCircle as CheckCircleIcon, LogOut, Download, Wifi, WifiOff, Shield, Cloud, Smartphone, Mic, MicOff, Volume2 } from 'lucide-react';

const DigitalSecretaryApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState({ name: 'テストユーザー', email: 'test@example.com' });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [emails] = useState([
    {
      id: 1,
      sender: "田中太郎",
      subject: "会議の件について",
      preview: "来週の企画会議の資料準備についてご相談があります...",
      time: "2時間前",
      priority: "high",
      read: false
    },
    {
      id: 2,
      sender: "佐藤花子", 
      subject: "プロジェクト進捗報告",
      preview: "第2四半期のプロジェクト進捗をお送りします...",
      time: "4時間前",
      priority: "medium",
      read: true
    }
  ]);

  const [tasks] = useState([
    {
      id: 1,
      title: "企画書の作成",
      dueDate: "2025-07-30",
      priority: "high",
      completed: false
    },
    {
      id: 2,
      title: "クライアントとの打ち合わせ準備",
      dueDate: "2025-07-28", 
      priority: "high",
      completed: false
    }
  ]);

  const unreadCount = emails.filter(email => !email.read).length;
  const pendingTasks = tasks.filter(task => !task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bot className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-bold text-gray-800">AIデジタル秘書</h1>
            </div>
            
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                ダッシュボード
              </button>
              <button
                onClick={() => setActiveTab('emails')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                  activeTab === 'emails'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                メール
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('tasks')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                  activeTab === 'tasks'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                タスク
                {pendingTasks > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                    {pendingTasks}
                  </span>
                )}
              </button>
<button
                onClick={() => setActiveTab('calendar')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                  activeTab === 'calendar'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                カレンダー
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">ダッシュボード</h2>
              <p className="text-gray-600">こんにちは、{user?.name}さん</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="gradient-blue rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">未読メール</p>
                    <p className="text-3xl font-bold">{unreadCount}</p>
                  </div>
                  <Mail size={32} className="text-blue-200" />
                </div>
              </div>

              <div className="gradient-green rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">未完了タスク</p>
                    <p className="text-3xl font-bold">{pendingTasks}</p>
                  </div>
                  <CheckSquare size={32} className="text-green-200" />
                </div>
              </div>

              <div className="gradient-purple rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">今日の予定</p>
                    <p className="text-3xl font-bold">3</p>
                  </div>
                  <Calendar size={32} className="text-purple-200" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4">AIデジタル秘書へようこそ！</h3>
              <p className="text-gray-600">
                このアプリは正常に動作しています。メールの管理、タスクの追跡、スケジュールの管理ができます。
              </p>
            </div>
          </div>
        )}

        {activeTab === 'emails' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">メール管理</h2>
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="divide-y">
                {emails.map(email => (
                  <div key={email.id} className={`p-4 hover:bg-gray-50 ${!email.read ? 'bg-blue-50' : ''}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{email.sender}</p>
                        <p className="text-sm text-gray-600">{email.subject}</p>
                        <p className="text-sm text-gray-500">{email.preview}</p>
                      </div>
                      <span className="text-xs text-gray-500">{email.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">タスク管理</h2>
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="space-y-4">
                {tasks.map(task => (
                  <div key={task.id} className="flex items-center p-3 border rounded-lg">
                    <input type="checkbox" className="mr-3 w-4 h-4" />
                    <div className="flex-1">
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-gray-500">締切: {task.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
{activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">カレンダー</h2>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-600">Google Calendar連携済み</span>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
                  <Plus size={16} className="mr-2" />
                  予定追加
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4">今日の予定</h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 border rounded-lg">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium">チーム会議</p>
                    <p className="text-sm text-gray-500">10:00 - 11:00</p>
                  </div>
                </div>
                <div className="flex items-center p-3 border rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium">クライアント訪問</p>
                    <p className="text-sm text-gray-500">14:00 - 16:00</p>
                  </div>
                </div>
                <div className="flex items-center p-3 border rounded-lg">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium">企画書締切</p>
                    <p className="text-sm text-gray-500">17:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DigitalSecretaryApp;