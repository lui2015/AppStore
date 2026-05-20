import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { miniappCategories, officialAccountCategories, miniapps, officialAccounts, hotSearchWords, topics } from '../data'
import AppCard from '../components/AppCard'

type TabType = 'miniapp' | 'official_account'

export default function Home() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('miniapp')

  const hotMiniapps = miniapps.filter(a => a.hot).slice(0, 6)
  const trendingMiniapps = miniapps.filter(a => a.trending).slice(0, 6)
  const hotAccounts = officialAccounts.filter(a => a.hot).slice(0, 6)
  const trendingAccounts = officialAccounts.filter(a => a.trending).slice(0, 6)

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 md:p-12 text-white">
        <h1 className="text-2xl md:text-4xl font-bold mb-3">发现最好的小程序和公众号</h1>
        <p className="text-green-100 text-sm md:text-base mb-6">
          聚合全网 {(miniapps.length + officialAccounts.length).toLocaleString()}+ 优质应用，一站式搜索、发现、评估
        </p>
        <div className="flex flex-wrap gap-2">
          {hotSearchWords.slice(0, 6).map(word => (
            <button
              key={word}
              onClick={() => navigate(`/search?q=${encodeURIComponent(word)}`)}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-full text-sm transition-colors backdrop-blur-sm"
            >
              {word}
            </button>
          ))}
        </div>
      </section>

      {/* Tab Switch */}
      <section>
        <div className="flex items-center border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('miniapp')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'miniapp'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            🟢 小程序
          </button>
          <button
            onClick={() => setActiveTab('official_account')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'official_account'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            🟠 公众号
          </button>
        </div>

        {/* 小程序 Tab 内容 */}
        {activeTab === 'miniapp' && (
          <div className="space-y-8">
            {/* 小程序分类 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">小程序分类</h2>
                <span className="text-sm text-gray-400">共 {miniappCategories.length} 个分类</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-3">
                {miniappCategories.slice(0, 8).map(cat => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}?type=miniapp`}
                    className="flex flex-col items-center p-3 bg-white rounded-xl hover:shadow-md transition-all border border-gray-100 hover:border-green-200 group"
                  >
                    <span className="text-2xl mb-1.5">{cat.icon}</span>
                    <span className="text-xs text-gray-600 group-hover:text-green-600">{cat.name}</span>
                    <span className="text-xs text-gray-400 mt-0.5">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* 热门小程序 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">🔥 热门小程序</h2>
                <Link to="/ranking" className="text-sm text-green-600 hover:text-green-700">查看榜单 →</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {hotMiniapps.map((app, i) => (
                  <AppCard key={app.id} app={app} rank={i + 1} />
                ))}
              </div>
            </div>

            {/* 飙升小程序 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">📈 飙升小程序</h2>
                <Link to="/ranking" className="text-sm text-green-600 hover:text-green-700">更多 →</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {trendingMiniapps.map((app, i) => (
                  <AppCard key={app.id} app={app} rank={i + 1} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 公众号 Tab 内容 */}
        {activeTab === 'official_account' && (
          <div className="space-y-8">
            {/* 公众号分类 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">公众号分类</h2>
                <span className="text-sm text-gray-400">共 {officialAccountCategories.length} 个分类</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {officialAccountCategories.map(cat => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}?type=official_account`}
                    className="flex flex-col items-center p-3 bg-white rounded-xl hover:shadow-md transition-all border border-gray-100 hover:border-orange-200 group"
                  >
                    <span className="text-2xl mb-1.5">{cat.icon}</span>
                    <span className="text-xs text-gray-600 group-hover:text-orange-600">{cat.name}</span>
                    <span className="text-xs text-gray-400 mt-0.5">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* 热门公众号 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">🔥 热门公众号</h2>
                <Link to="/ranking" className="text-sm text-orange-600 hover:text-orange-700">查看榜单 →</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {hotAccounts.map((app, i) => (
                  <AppCard key={app.id} app={app} rank={i + 1} />
                ))}
              </div>
            </div>

            {/* 飙升公众号 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">📈 飙升公众号</h2>
                <Link to="/ranking" className="text-sm text-orange-600 hover:text-orange-700">更多 →</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {trendingAccounts.map((app, i) => (
                  <AppCard key={app.id} app={app} rank={i + 1} />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Topics - 放在 Tab 外面，两种类型共享 */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">精选专题</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topics.map(topic => (
            <div key={topic.id} className="rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
              <div className={`bg-gradient-to-br ${topic.gradient} p-5 text-white`}>
                <div className="text-xs bg-white/20 inline-block px-2 py-0.5 rounded-full mb-3 backdrop-blur-sm">
                  {topic.count} 个推荐
                </div>
                <h3 className="font-semibold text-sm leading-tight">{topic.title}</h3>
                <p className="text-xs text-white/80 mt-1">{topic.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
