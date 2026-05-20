import { useState } from 'react'
import { allApps } from '../data'
import { AppItem } from '../types'
import AppCard from '../components/AppCard'

type RankType = 'hot' | 'trending' | 'new' | 'rating'
type FilterType = 'all' | 'miniapp' | 'official_account'

const rankTabs: { value: RankType; label: string; icon: string }[] = [
  { value: 'hot', label: '总榜', icon: '🏆' },
  { value: 'trending', label: '飙升榜', icon: '🔥' },
  { value: 'new', label: '新锐榜', icon: '✨' },
  { value: 'rating', label: '口碑榜', icon: '⭐' },
]

export default function Ranking() {
  const [rankType, setRankType] = useState<RankType>('hot')
  const [filterType, setFilterType] = useState<FilterType>('all')

  const getRankedApps = (): AppItem[] => {
    let items = [...allApps]

    // Filter by type
    if (filterType !== 'all') {
      items = items.filter(a => a.type === filterType)
    }

    // Sort by rank type
    switch (rankType) {
      case 'hot':
        items.sort((a, b) => b.ratingCount - a.ratingCount)
        break
      case 'trending':
        items = items.filter(a => a.trending)
        items.sort((a, b) => b.rating - a.rating)
        break
      case 'new':
        items.sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
        break
      case 'rating':
        items.sort((a, b) => b.rating - a.rating)
        break
    }

    return items.slice(0, 20)
  }

  const rankedApps = getRankedApps()

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">排行榜</h1>

      {/* Rank Type Tabs */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {rankTabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => setRankType(tab.value)}
            className={`flex flex-col items-center p-4 rounded-xl transition-all ${
              rankType === tab.value
                ? 'bg-green-50 border-2 border-green-500 shadow-sm'
                : 'bg-white border-2 border-gray-100 hover:border-green-200'
            }`}
          >
            <span className="text-2xl mb-1">{tab.icon}</span>
            <span className={`text-xs font-medium ${rankType === tab.value ? 'text-green-700' : 'text-gray-600'}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-gray-500">筛选:</span>
        {[
          { value: 'all' as FilterType, label: '全部' },
          { value: 'miniapp' as FilterType, label: '小程序' },
          { value: 'official_account' as FilterType, label: '公众号' },
        ].map(opt => (
          <button
            key={opt.value}
            onClick={() => setFilterType(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              filterType === opt.value
                ? 'bg-green-100 text-green-700 font-medium'
                : 'text-gray-500 hover:bg-gray-100 bg-white border border-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Top 3 Highlight */}
      {rankedApps.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          {rankedApps.slice(0, 3).map((app, i) => (
            <div key={app.id} className="bg-white rounded-xl p-4 border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold mb-3 ${
                i === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                i === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                'bg-gradient-to-br from-orange-300 to-orange-400'
              }`}>
                {i + 1}
              </div>
              <div className={`w-16 h-16 mx-auto rounded-xl flex items-center justify-center text-3xl mb-3 ${
                app.type === 'official_account'
                  ? 'bg-gradient-to-br from-orange-50 to-red-50 rounded-full'
                  : 'bg-gradient-to-br from-green-50 to-emerald-50'
              }`}>
                {app.icon}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 truncate">{app.name}</h3>
              <p className="text-xs text-gray-400 mt-1">
                {app.type === 'miniapp' ? '小程序' : '公众号'}
              </p>
              <div className="text-sm text-yellow-500 font-medium mt-2">⭐ {app.rating}</div>
            </div>
          ))}
        </div>
      )}

      {/* Full List */}
      <div className="space-y-3">
        {rankedApps.slice(3).map((app, i) => (
          <AppCard key={app.id} app={app} rank={i + 4} />
        ))}
      </div>

      {/* Footer info */}
      <div className="text-center mt-8 text-xs text-gray-400">
        榜单每日更新 · 数据更新于今日 10:00
      </div>
    </div>
  )
}
