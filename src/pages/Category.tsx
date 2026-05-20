import { useParams, useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getAppsByCategory, miniappCategories, officialAccountCategories, allApps } from '../data'
import { AppItem } from '../types'
import AppCard from '../components/AppCard'

export default function Category() {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const type = searchParams.get('type') || 'miniapp'
  const [apps, setApps] = useState<AppItem[]>([])
  const [sortBy, setSortBy] = useState('hot')

  const categories = type === 'miniapp' ? miniappCategories : officialAccountCategories
  const category = categories.find(c => c.id === id)

  useEffect(() => {
    if (id) {
      let items = getAppsByCategory(id, type)
      if (items.length === 0) {
        items = allApps.filter(a => type === 'all' || a.type === type).slice(0, 8)
      }
      // Sort
      switch (sortBy) {
        case 'hot':
          items.sort((a, b) => b.ratingCount - a.ratingCount)
          break
        case 'rating':
          items.sort((a, b) => b.rating - a.rating)
          break
        case 'newest':
          items.sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
          break
      }
      setApps(items)
    }
  }, [id, type, sortBy])

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{category?.icon || '📂'}</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{category?.name || '分类'}</h1>
            <p className="text-sm text-gray-500">
              共 {category?.count || apps.length} 个{type === 'miniapp' ? '小程序' : '公众号'}
            </p>
          </div>
        </div>
      </div>

      {/* Sort Bar */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-gray-500">排序:</span>
        {[
          { value: 'hot', label: '最热' },
          { value: 'rating', label: '评分最高' },
          { value: 'newest', label: '最新更新' },
        ].map(opt => (
          <button
            key={opt.value}
            onClick={() => setSortBy(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              sortBy === opt.value
                ? 'bg-green-100 text-green-700 font-medium'
                : 'text-gray-500 hover:bg-gray-100 bg-white border border-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* App List */}
      {apps.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-medium text-gray-600">该分类暂无内容</h3>
          <p className="text-sm text-gray-400 mt-1">内容正在收录中，敬请期待</p>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map((app, i) => (
            <AppCard key={app.id} app={app} rank={i + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
