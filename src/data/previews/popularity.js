// Sample data for the music preview. Track titles and artists are invented.

export const chart = {
  title: 'Predicted popularity',
  caption: 'Twelve new releases, scored 0–100',
  // Bars at or above this score use the accent.
  highlightFrom: 70,
  bars: [42, 58, 81, 36, 64, 88, 51, 29, 74, 47, 92, 55],
  // Index into `bars` of the track shown in the detail strip.
  selected: 5,
}

export const selectedTrack = {
  title: 'Northbound',
  artist: 'The Quiet Fleet',
  facts: [
    { label: 'Score', value: '88' },
    { label: 'Tempo', value: '112 bpm' },
    { label: 'Energy', value: '0.72' },
    { label: 'Genre', value: 'Indie pop' },
  ],
}

export const recommended = [
  { title: 'Low Tide Radio', artist: 'Marrow Bay', score: '0.94' },
  { title: 'Paper Lanterns', artist: 'Ilse Harrow', score: '0.91' },
  { title: 'Northbound', artist: 'The Quiet Fleet', score: '0.88' },
  { title: 'Glasshouse', artist: 'Juno Reyes', score: '0.83' },
  { title: 'Saltwater Hours', artist: 'Cobalt Pier', score: '0.79' },
]
