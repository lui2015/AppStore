export interface AppItem {
  id: string
  type: 'miniapp' | 'official_account'
  name: string
  icon: string
  developer: string
  category: string
  categoryName: string
  description: string
  rating: number
  ratingCount: number
  users?: string
  followers?: string
  tags: string[]
  updateTime: string
  verified: boolean
  trending: boolean
  hot: boolean
  articles?: Article[]
  updateFreq?: string
}

export interface Article {
  title: string
  reads: string
  date: string
}

export interface CategoryItem {
  id: string
  name: string
  icon: string
  count: number
}

export interface Topic {
  id: string
  title: string
  description: string
  gradient: string
  count: number
}
