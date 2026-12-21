// Team members. Fill these in when the details are ready.
// photo: leave null to show the placeholder panel, or set an imported image
//   (e.g. import alex from '../assets/team/alex.jpg') to show the real photo.
// photoAlt: describe the photo when one is set.
const placeholder = {
  name: '[Team member name]',
  role: '[Role]',
  description: "[Short description of this person's focus and what they work on.]",
  photo: null,
  photoAlt: '',
  links: { github: '#', linkedin: '#' },
}

export const team = [
  { id: 'member-1', ...placeholder },
  { id: 'member-2', ...placeholder },
  { id: 'member-3', ...placeholder },
]
