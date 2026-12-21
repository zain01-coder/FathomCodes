// Sample data for the mock orders board in the hero. Not real figures.

export const service = {
  title: "Tonight's service",
  time: 'Saturday, 7:42 pm',
}

export const sidebar = ['Orders', 'Tables', 'Menu', 'Staff', 'Reports']

export const stats = [
  { value: 18, label: 'Open orders' },
  { value: 14, suffix: ' min', label: 'Average ticket time' },
  { value: 26, of: 34, label: 'Tables seated' },
]

// `status` maps to a status color token: new | preparing | ready
export const columns = [
  {
    status: 'new',
    title: 'New',
    count: 4,
    tickets: [
      { id: 2051, table: 7, timer: '0:48', items: 'Burrata, grilled peaches' },
      { id: 2050, table: 15, timer: '1:32', items: 'Mezze platter, flatbread' },
      { id: 2049, table: 3, timer: '2:05', items: 'Lamb kofta ×2, tabbouleh' },
      { id: 2048, table: 21, timer: '3:40', items: 'Sea bream, charred greens' },
    ],
  },
  {
    status: 'preparing',
    title: 'Preparing',
    count: 6,
    tickets: [
      { id: 2047, table: 9, timer: '6:15', items: 'Ribeye medium-rare, fries' },
      { id: 2045, table: 12, timer: '8:02', items: 'Chicken shawarma, garlic sauce' },
      { id: 2044, table: 4, timer: '9:47', items: 'Halloumi salad, lentil soup' },
      { id: 2043, table: 12, timer: '11:20', items: 'Mezze platter, flatbread' },
    ],
  },
  {
    status: 'ready',
    title: 'Ready',
    count: 3,
    tickets: [
      { id: 2042, table: 18, timer: '13:05', items: 'Falafel wrap, pickles' },
      { id: 2041, table: 6, timer: '14:38', items: 'Grilled octopus, potatoes' },
      { id: 2039, table: 11, timer: '15:12', items: 'Baklava ×3, mint tea' },
    ],
  },
]
