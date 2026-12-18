// A pure function: same input, same output, no React. Easy to test.
const EARLIEST_PICKUP = '07:00'
const LATEST_PICKUP = '22:00'

// Function when values come in, object errors appear. No object = valid
export function validateCheckout(values) {
    const errors = {}

    if (values.name.trim().length < 3) {
        errors.name = 'Enter your name (at least 3 characters).'
    }

    if (!values.mahallah) {
        errors.mahallah = 'Choose your mahallah.'
    }

    if (!values.pickupTime) {
        errors.pickupTime = 'Choose a pickup time.'
    } else if (values.pickupTime < EARLIEST_PICKUP || values.pickupTime > LATEST_PICKUP) {
        errors.pickupTime = `Pickup must be between ${EARLIEST_PICKUP} and ${LATEST_PICKUP}.`
    }

    return errors
}
