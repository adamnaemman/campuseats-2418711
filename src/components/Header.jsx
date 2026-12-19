import { NavLink } from 'react-router'
import { useCart } from "../hooks/useCart.js"
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {

const { user, role, logout } = useAuth()
const navigate = useNavigate()
const { count } = useCart()
const { canInstall, install } = useInstallPrompt()

async function handleLogout() {
    // Navigate away first: /cart and /orders are protected, so once the user
    // is signed out ProtectedRoute would bounce us to /login instead of home.
    navigate('/')
    await logout()
}


    return (
        <header className="header">
        <h1 className="logo">CampusEats</h1>
        <nav className="nav">
            {canInstall && (
                <button type="button" className="link install-btn" onClick={install}>
                    Install app
                </button>
            )}
            <NavLink to="/" end>Vendors</NavLink>
            <NavLink to="/orders">My Orders</NavLink>
            <NavLink to="/cart">Cart <span className="badge">{count}</span></NavLink>
            {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
            {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
            {role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}
            {user ? (
                <>
                <span className="user-name">Hi, {user.displayName || user.email}{role === 'admin' ? ' (admin)' : ''}</span>
                <button type="button" className="link" onClick={handleLogout}>Log out</button>
                </>
                ) : (
                <NavLink to="/login">Log in</NavLink>
                )}
        </nav>
        </header>
    )
}

export default Header