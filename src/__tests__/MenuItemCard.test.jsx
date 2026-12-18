import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'

const item = { id: 'x1', name: 'Kek Tapak Kuda Matcha', description: 'Made with original Japanese matcha ganache', price: 28, category: 'Kek Tapak Kuda', available: true }

describe('MenuItemCard', () => {
  it('shows the name and the price with two decimals', () => {
    render(<MenuItemCard item={item} onAdd={() => {}} />)
    expect(screen.getByText('Kek Tapak Kuda Matcha')).toBeInTheDocument()
    expect(screen.getByText('RM 28.00')).toBeInTheDocument()
  })

  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const onAdd = vi.fn()                       // a fake function that records its calls
    render(<MenuItemCard item={item} onAdd={onAdd} />)
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith(item)
  })

  it('disables the button when the item is sold out', () => {
    render(<MenuItemCard item={{ ...item, available: false }} onAdd={() => {}} />)
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})
