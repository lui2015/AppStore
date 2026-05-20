import { Link } from 'react-router-dom'
import { AppItem } from '../types'

interface AppCardProps {
  app: AppItem
  rank?: number
}

export default function AppCard({ app, rank }: AppCardProps) {
  return (
    <Link
      to={`/detail/${app.id}`}
      className="flex items-center p-4 bg-white rounded-xl hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-green-200 group"
    >
      {rank !== undefined && (
        <span className={`text-lg font-bold w-8 text-center flex-shrink-0 ${rank <= 3 ? 'text-orange-500' : 'text-gray-400'}`}>
          {rank}
        </span>
      )}

      {/* Icon */}
      <div className={`w-14 h-14 flex-shrink-0 rounded-xl flex items-center justify-center text-2xl ${
        app.type === 'official_account'
          ? 'bg-gradient-to-br from-orange-100 to-red-100 rounded-full'
          : 'bg-gradient-to-br from-green-100 to-emerald-100'
      } ${rank !== undefined ? 'ml-3' : ''}`}>
        {app.icon}
      </div>

      {/* Info */}
      <div className="ml-4 flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-semibold text-gray-900 truncate group-hover:text-green-600 transition-colors">
            {app.name}
          </h3>
          {app.verified && (
            <span className="inline-flex items-center px-1.5 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">
              ✓
            </span>
          )}
          <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
            {app.type === 'miniapp' ? '小程序' : '公众号'}
          </span>
        </div>
        <p className="text-xs text-gray-500 mt-1 truncate">{app.description}</p>
        <div className="flex items-center mt-1.5 space-x-3">
          <span className="text-xs text-yellow-600 font-medium">⭐ {app.rating}</span>
          <span className="text-xs text-gray-400">{app.categoryName}</span>
          {app.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-xs text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded hidden sm:inline">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <svg className="w-4 h-4 text-gray-300 group-hover:text-green-500 transition-colors flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  )
}
