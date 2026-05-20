import { useSearchParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { searchApps, hotSearchWords } from '../data'
import { AppItem } from '../types'
import AppCard from '../components/AppCard'

export default function Search() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState<AppItem[]>([])
  const [filterType, setFilterType] = useState('all')
  const [sortBy, setSortBy] = useState('relevance')

  useEffect(() => {
    if (query) {
      const items = searchApps(query, filterType)
      // Sort
      const sorted = [...items]
      switch (sortBy) {
        case 'rating':
          sorted.sort((a, b) => b.rating - a.rating)
          break
        case 'newest':
          sorted.sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
          break
      }
      setResults(sorted)
    } else {
      setResults([])
    }
  }, [query, filterType, sortBy])

  return (
    <div className="max-w-4xl mx-auto">
      {/* Query Info */}
      {query && (
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">
            搜索 "{query}" 的结果
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            找到 {results.length} 个相关结果
          </p>
        </div>
      )}

      {/* No query - show hot searches */}
      {!query && (
        <div className="space-y-6">
          <h1 className="text-xl font-bold text-gray-900">搜索</h1>
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">🔥 热门搜索</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {hotSearchWords.map((word, i) => (
                <button
                  key={word}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(word)}`)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors text-left"
                >
                  <span className={`text-sm font-bold ${i < 3 ? 'text-orange-500' : 'text-gray-400'}`}>
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-700">{word}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results with filters */}
      {query && (
        <>
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-4 p-3 bg-white rounded-xl border border-gray-100">
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-500 mr-1">类型:</span>
              {[
                { value: 'all', label: '全部' },
                { value: 'miniapp', label: '小程序' },
                { value: 'official_account', label: '公众号' },
              ].map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setFilterType(opt.value)}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    filterType === opt.value
                      ? 'bg-green-100 text-green-700 font-medium'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="h-4 w-px bg-gray-200 hidden sm:block" />
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-500 mr-1">排序:</span>
              {[
                { value: 'relevance', label: '相关度' },
                { value: 'rating', label: '评分' },
                { value: 'newest', label: '最新' },
              ].map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    sortBy === opt.value
                      ? 'bg-green-100 text-green-700 font-medium'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results List */}
          {results.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关结果</h3>
              <p className="text-sm text-gray-500">试试其他关键词吧</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map(app => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
