import { useParams, Link } from 'react-router-dom'
import { getAppById, getRelatedApps } from '../data'
import AppCard from '../components/AppCard'

// 生成二维码 SVG（使用简单的占位二维码样式）
function QRCode({ value, size = 160 }: { value: string; size?: number }) {
  // 使用一个简单的算法生成看起来像二维码的图案
  const cells = 21
  const cellSize = size / cells
  const hash = Array.from(value).reduce((acc, c) => acc + c.charCodeAt(0), 0)

  const generatePattern = () => {
    const pattern: boolean[][] = []
    for (let i = 0; i < cells; i++) {
      pattern[i] = []
      for (let j = 0; j < cells; j++) {
        // 固定角落的定位图案
        if (
          (i < 7 && j < 7) || // 左上
          (i < 7 && j >= cells - 7) || // 右上
          (i >= cells - 7 && j < 7) // 左下
        ) {
          const isOuterBorder = i === 0 || j === 0 || i === 6 || j === 6 ||
            i === cells - 7 || j === cells - 7 ||
            (i < 7 && j === cells - 1) || (j < 7 && i === cells - 1)
          const isInnerBlock = (i >= 2 && i <= 4 && j >= 2 && j <= 4) ||
            (i >= 2 && i <= 4 && j >= cells - 5 && j <= cells - 3) ||
            (i >= cells - 5 && i <= cells - 3 && j >= 2 && j <= 4)

          if (i < 7 && j < 7) {
            pattern[i][j] = (i === 0 || i === 6 || j === 0 || j === 6) ||
              (i >= 2 && i <= 4 && j >= 2 && j <= 4)
          } else if (i < 7 && j >= cells - 7) {
            const lj = j - (cells - 7)
            pattern[i][j] = (i === 0 || i === 6 || lj === 0 || lj === 6) ||
              (i >= 2 && i <= 4 && lj >= 2 && lj <= 4)
          } else {
            const li = i - (cells - 7)
            pattern[i][j] = (li === 0 || li === 6 || j === 0 || j === 6) ||
              (li >= 2 && li <= 4 && j >= 2 && j <= 4)
          }
        } else {
          // 伪随机填充数据区
          const seed = (hash * (i + 1) * (j + 1) + i * 31 + j * 37) % 100
          pattern[i][j] = seed > 50
        }
      }
    }
    return pattern
  }

  const pattern = generatePattern()

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="border border-gray-200 rounded-lg">
      <rect width={size} height={size} fill="white" />
      {pattern.map((row, i) =>
        row.map((cell, j) =>
          cell ? (
            <rect
              key={`${i}-${j}`}
              x={j * cellSize}
              y={i * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#000"
            />
          ) : null
        )
      )}
    </svg>
  )
}

export default function Detail() {
  const { id } = useParams<{ id: string }>()
  const app = id ? getAppById(id) : undefined
  const relatedApps = app ? getRelatedApps(app) : []

  if (!app) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">😔</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">未找到该应用</h2>
        <Link to="/" className="text-green-600 hover:text-green-700 text-sm">返回首页</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Icon */}
          <div className={`w-24 h-24 flex-shrink-0 rounded-2xl flex items-center justify-center text-4xl ${
            app.type === 'official_account'
              ? 'bg-gradient-to-br from-orange-100 to-red-100 rounded-full'
              : 'bg-gradient-to-br from-green-100 to-emerald-100'
          }`}>
            {app.icon}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center flex-wrap gap-2 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{app.name}</h1>
              {app.verified && (
                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                  已认证
                </span>
              )}
              <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                {app.type === 'miniapp' ? '小程序' : '公众号'}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-1">{app.developer}</p>
            <p className="text-sm text-gray-600 mb-3">{app.description}</p>

            <div className="flex items-center flex-wrap gap-4 text-sm">
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                <span className="font-bold text-gray-900">{app.rating}</span>
                <span className="text-gray-400 ml-1">({app.ratingCount.toLocaleString()} 评分)</span>
              </div>
              <span className="text-gray-400">
                {app.type === 'miniapp' ? `${app.users} 用户` : `${app.followers} 关注`}
              </span>
              <span className="text-gray-400">{app.categoryName}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100">
          <button className="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-full text-sm font-medium transition-colors">
            {app.type === 'miniapp' ? '🔗 打开小程序' : '👉 关注公众号'}
          </button>
          <button className="px-6 py-2.5 border border-gray-300 hover:border-green-300 hover:bg-green-50 text-gray-700 rounded-full text-sm font-medium transition-colors">
            ❤️ 收藏
          </button>
          <button className="px-6 py-2.5 border border-gray-300 hover:border-green-300 hover:bg-green-50 text-gray-700 rounded-full text-sm font-medium transition-colors">
            📤 分享
          </button>
        </div>
      </div>

      {/* QR Code Section */}
      <div className="mt-6 bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">
          {app.type === 'miniapp' ? '📱 扫码使用小程序' : '📱 扫码关注公众号'}
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex flex-col items-center">
            <QRCode value={`${app.type}://${app.id}/${app.name}`} size={160} />
            <p className="text-xs text-gray-500 mt-3 text-center">
              {app.type === 'miniapp' ? '微信扫码直接使用' : '微信扫码关注'}
            </p>
          </div>
          <div className="flex-1 text-sm text-gray-600 space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">①</span>
              <span>打开微信，点击右上角 "+" 号</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">②</span>
              <span>选择「扫一扫」</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">③</span>
              <span>
                {app.type === 'miniapp'
                  ? '对准上方二维码，即可打开小程序'
                  : '对准上方二维码，即可关注公众号'}
              </span>
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">
                💡 提示：也可以在微信内搜索「{app.name}」直接{app.type === 'miniapp' ? '使用' : '关注'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-3">标签</h3>
        <div className="flex flex-wrap gap-2">
          {app.tags.map(tag => (
            <Link
              key={tag}
              to={`/search?q=${encodeURIComponent(tag)}`}
              className="px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs hover:bg-green-100 transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Articles (for official accounts) */}
      {app.type === 'official_account' && app.articles && (
        <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">近期文章</h3>
          <div className="space-y-4">
            {app.articles.map((article, i) => (
              <div key={i} className="flex justify-between items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="flex-1 min-w-0 pr-4">
                  <h4 className="text-sm font-medium text-gray-900 truncate">{article.title}</h4>
                  <span className="text-xs text-gray-400 mt-1">{article.date}</span>
                </div>
                <span className="text-xs text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full flex-shrink-0">
                  {article.reads}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* App Info */}
      <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">应用信息</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">类型</span>
            <span className="text-gray-900">{app.type === 'miniapp' ? '微信小程序' : '微信公众号'}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">分类</span>
            <span className="text-gray-900">{app.categoryName}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">开发者</span>
            <span className="text-gray-900 truncate ml-4">{app.developer}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">最近更新</span>
            <span className="text-gray-900">{app.updateTime}</span>
          </div>
          {app.updateFreq && (
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">更新频率</span>
              <span className="text-gray-900">{app.updateFreq}</span>
            </div>
          )}
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">认证状态</span>
            <span className={app.verified ? 'text-green-600' : 'text-gray-400'}>
              {app.verified ? '已认证' : '未认证'}
            </span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">用户评价</h3>
        <div className="space-y-4">
          {[
            { user: '用户A', rating: 5, content: '非常好用，强烈推荐！界面简洁，功能齐全。', time: '2天前', likes: 23 },
            { user: '用户B', rating: 4, content: '功能不错，偶尔有点卡顿，整体体验很好。', time: '5天前', likes: 12 },
            { user: '用户C', rating: 5, content: '用了很久了，越来越好用，更新很勤快。', time: '1周前', likes: 8 },
          ].map((review, i) => (
            <div key={i} className="pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-medium">
                    {review.user[2]}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{review.user}</span>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span key={j} className={`text-xs ${j < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                    ))}
                  </div>
                </div>
                <span className="text-xs text-gray-400">{review.time}</span>
              </div>
              <p className="text-sm text-gray-600 ml-9">{review.content}</p>
              <div className="ml-9 mt-2">
                <button className="text-xs text-gray-400 hover:text-green-600">👍 {review.likes}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related */}
      {relatedApps.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">相关推荐</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedApps.map(a => (
              <AppCard key={a.id} app={a} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
