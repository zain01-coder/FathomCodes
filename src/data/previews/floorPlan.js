// Sample data for the restaurant floor plan preview. Not real figures.

export const floor = {
  title: 'Main hall',
  service: 'Dinner service, 7:40 pm',
}

// status: free | seated | ordering | pay
export const statuses = [
  { key: 'free', label: 'Free' },
  { key: 'seated', label: 'Seated' },
  { key: 'ordering', label: 'Ordering' },
  { key: 'pay', label: 'Ready to pay' },
]

// shape: square | round. Laid out row by row on a 4 × 3 grid.
export const tables = [
  { n: 1, shape: 'square', status: 'seated' },
  { n: 2, shape: 'round', status: 'free' },
  { n: 3, shape: 'square', status: 'ordering' },
  { n: 4, shape: 'round', status: 'pay' },
  { n: 5, shape: 'round', status: 'seated' },
  { n: 6, shape: 'square', status: 'ordering' },
  { n: 7, shape: 'round', status: 'free' },
  { n: 8, shape: 'square', status: 'seated' },
  { n: 9, shape: 'square', status: 'pay' },
  { n: 10, shape: 'round', status: 'free' },
  { n: 11, shape: 'square', status: 'seated' },
  { n: 12, shape: 'round', status: 'ordering' },
]

export const readyOrders = [
  { id: 318, table: 3, items: 'Lentil soup, flatbread', wait: '1 min' },
  { id: 316, table: 8, items: 'Grilled sea bass', wait: '3 min' },
  { id: 315, table: 1, items: 'Chicken shawarma ×2', wait: '4 min' },
  { id: 312, table: 11, items: 'Halloumi salad', wait: '6 min' },
]
