import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMenu, addMenuItem, setItemAvailable, deleteMenuItem } from '../services/vendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '' }

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  const [note, setNote] = useState('')
  const online = useOnlineStatus()

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0) || !values.category.trim()) {
      return setError('Name, category and a price above 0 are required.')
    }
    setError('')
    setNote('')
    // Offline: save on the phone and let Firestore sync it later.
    if (!online) {
      const item = { ...values, name: values.name.trim(), price }
      addMenuItem(vendorId, item).catch((err) => console.error('Not sent:', err))
      setValues(EMPTY)
      setNote('Saved on this device. It will sync when you are back online.')
      return
    }
    try {
      await addMenuItem(vendorId, { ...values, name: values.name.trim(), price })
      setValues(EMPTY)
    } catch (err) { setError(err.message) }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)} · {item.category || 'no category'}</p>
            <label><input type="checkbox" checked={item.available}
              onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)} /> Available</label>
            <button type="button" className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}>Delete</button>
          </li>
        ))}
        {menu.length === 0 && <li className="muted">No items yet.</li>}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        <label htmlFor="m-name">Name</label>
        <input id="m-name" name="name" value={values.name} onChange={handleChange} />
        <label htmlFor="m-desc">Description</label>
        <input id="m-desc" name="description" value={values.description} onChange={handleChange} />
        <label htmlFor="m-price">Price (RM)</label>
        <input id="m-price" name="price" type="number" step="0.01" value={values.price} onChange={handleChange} />
        <label htmlFor="m-cat">Category</label>
        <input id="m-cat" name="category" value={values.category} onChange={handleChange} />
        <label htmlFor="m-photo">Photo URL (optional)</label>
        <input id="m-photo" name="photoUrl" value={values.photoUrl} onChange={handleChange}
          placeholder="https://..." />
        {error && <p className="field-error" role="alert">{error}</p>}
        {note && <p className="pending-note" role="status">{note}</p>}
        <button type="submit" className="btn btn-small">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager
