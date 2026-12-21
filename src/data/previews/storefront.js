// Sample data for the storefront preview. The shop is a fictional demo store.

export const shop = {
  name: 'Kiln & Co.',
  categories: ['Kitchen', 'Table', 'Linen', 'Sale'],
  activeCategory: 'Kitchen',
  cartCount: 3,
}

// shape picks the simple drawing on the tile: mug | apron | kettle
export const products = [
  { name: 'Stoneware mug', price: '$24', shape: 'mug' },
  { name: 'Linen apron', price: '$38', shape: 'apron' },
  { name: 'Pour-over kettle', price: '$56', shape: 'kettle' },
]

// status: shipped | processing
export const recentOrders = [
  { id: '#1042', date: '12 Dec', status: 'processing', label: 'Processing' },
  { id: '#1038', date: '9 Dec', status: 'shipped', label: 'Shipped' },
]

export const summary = {
  lines: [
    { label: 'Stoneware mug ×2', amount: '$48' },
    { label: 'Pour-over kettle', amount: '$56' },
  ],
  subtotal: '$104',
  shipping: '$6',
  total: '$110',
  payment: 'Payment: Stripe',
}
