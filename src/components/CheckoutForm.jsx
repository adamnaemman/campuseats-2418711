import { useState } from 'react'
import { validateCheckout } from '../validation.js'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsah', 'Uthman', 'Zubair']

// Cafe accpet the pickup within 7 am until 10 pm
const EARLIEST_PICKUP = '07:00'
const LATEST_PICKUP = '22:00'
 
function CheckoutForm({ defaultName = '', onPlaceOrder }) {
    const [values, setValues] = useState({ name: defaultName, mahallah: '', pickupTime: '' })
    const [errors, setErrors] = useState({})

    // A handler for all input
    function handleChange(event) {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value}))
    }

    function handleSubmit(event) {
        event.preventDefault() // prevent page reload
        const found = validateCheckout(values)
        setErrors(found)

        if (Object.keys(found).length === 0) {
            onPlaceOrder(values)
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit} noValidate>
            <h3>Checkout</h3>

            <label htmlFor="name">Name</label>
            <input
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}

            <label htmlFor="mahallah">Mahallah</label>
            <select
                id="mahallah"
                name="mahallah"
                value={values.mahallah}
                onChange={handleChange}
                aria-invalid={Boolean(errors.mahallah)}
            >
                <option value="">Select...</option>
                {MAHALLAHS.map((m) => (
                    <option key={m} value={m}>
                        {m}
                    </option>
                ))}
            </select>
            {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}

            <label htmlFor="pickupTime">Pickup time</label>
            <input
                id="pickupTime"
                name="pickupTime"
                type="time"
                min={EARLIEST_PICKUP}
                max={LATEST_PICKUP}
                value={values.pickupTime}
                onChange={handleChange}
                aria-invalid={Boolean(errors.pickupTime)}
            />
            {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}

            <button type="submit" className="btn">
                Place Order
            </button>
        </form>
    )
}

export default CheckoutForm