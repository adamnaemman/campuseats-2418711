import { describe, it, expect } from 'vitest'
import { filterByCategory } from '../features.js'

const menu = [
  { id: 'm1', name: 'Mochi Matcha', category: 'Mochi' },
  { id: 'm2', name: 'Cheesecake Chocolate', category: 'Cheese Cake' },
  { id: 'm3', name: 'Mochi Durian', category: 'Mochi' },
]

describe('filterByCategory', () => {
  it('returns only items in one category', () => {
    expect(filterByCategory(menu, 'Mochi').map((i) => i.id)).toEqual(['m1', 'm3'])
  })

  it('returns every item for All', () => {
    expect(filterByCategory(menu, 'All')).toEqual(menu)
  })

  it('returns an empty list for an unknown category', () => {
    expect(filterByCategory(menu, 'Sushi')).toEqual([])
  })
})
