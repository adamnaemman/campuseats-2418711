import { collection, doc, onSnapshot, query, where, serverTimestamp, writeBatch, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// Lab 11 B3: placeOrders is not async any more. Offline, the commit only
// resolves after the phone reconnects, so the page decides whether to wait.
export function placeOrders(user, cart, details) {
    const byVendor = new Map()
    for (const line of cart) {
        const lines = byVendor.get(line.item.vendorId) ?? []
        byVendor.set(line.item.vendorId, [...lines, line])
    }
    const batch = writeBatch(db)
    for (const [vendorId, lines] of byVendor) {
        const ref = doc(collection(db, 'orders'))
        batch.set(ref, {
            studentUid: user.uid,
            studentName: details.name,
            mahallah: details.mahallah,
            pickupTime: details.pickupTime,
            vendorId,
            vendorName: lines[0].item.vendorName,
            vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
            items: lines.map(({ item, qty }) => ({
                itemId: item.id, name: item.name, price: item.price, qty
            })),
            total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
            status: 'Received',
            createdAt: serverTimestamp(),
        })
    }
    return batch.commit()
}

export function subscribeToMyOrders(uid, onData, onError) {
    const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
    // Listen to metadata too: pending tells the page the order is still queued
    // on this phone, fromCache tells it this copy is from the last visit.
    return onSnapshot(
        q,
        { includeMetadataChanges: true },
        (snapshot) => {
            const orders = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
                pending: d.metadata.hasPendingWrites, // TODO 3: is this still queued?
            }))
            orders.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()))
            onData(orders, snapshot.metadata.fromCache)
        },
        onError,
    )
}

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

export function subscribeToVendorOrders(ownerUid, onData, onError) {
    const q = query(collection(db, 'orders'), where('vendorOwnerUid', '==', ownerUid))
    return onSnapshot(q, (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))), onError)
}

export const updateOrderStatus = (orderId, status) => updateDoc(doc(db, 'orders', orderId), { status })

export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}