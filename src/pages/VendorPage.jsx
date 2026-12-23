import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import CategoryFilter from '../components/CategoryFilter.jsx'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { filterByCategory } from '../features.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function VendorPage() {
    const { id } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const { user } = useAuth()
    const [savedCategory, setSavedCategory] = useLocalStorage('ce-category-' + (user ? user.uid : 'guest'), 'All')
    const online = useOnlineStatus()
    
    const selectedCategory = searchParams.get('cat') ?? (user ? savedCategory : 'All')
    const { vendor, menu, loading, error } = useVendor(id, selectedCategory)

    // Each cart line must know its vendor, so orders can be split per vendor.
    const items = useMemo(
        () => menu.map((item) => ({ ...item, vendorName: vendor?.name, vendorOwnerUid: vendor?.ownerUid ?? null })),
        [menu, vendor],
    )
    // Personal feature (digit 1): the same filter as the Firestore query, as a pure function.
    const filtered = useMemo(() => filterByCategory(items, selectedCategory), [items, selectedCategory])

    function handleSelectCategory(category) {
        if (user) setSavedCategory(category)
        if (category === 'All') {
            setSearchParams({})
        } else {
            setSearchParams({ cat: category})
        }
    }

    if (loading) return <Loading/>
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()}/>
    
    // const vendor = vendors.find((v) => v.id === id)

    if (!vendor) {
        return (
            <div className="card">
                <h2>Vendor not found</h2>
                <Link to="/">Back to vendors.</Link>
            </div>
        )
    }

    const categories = ['All', ...(vendor.categories ?? [])]


    return (
        <section>
            <p><Link to="/">← All vendors</Link></p>
            <h2 className="section-title">{vendor.name}</h2>
            <p className="muted">{vendor.location} - {vendor.openHours}</p>
            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
            />
            {!online && selectedCategory !== 'All' && (
                <p className="cache-note">
                    Showing your saved menu for {selectedCategory} while offline.
                </p>
            )}
            <MenuList items={filtered}/>
        </section>
    )
}

export default VendorPage