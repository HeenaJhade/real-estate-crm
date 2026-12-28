export const stages = [
  'New',
  'Contacted',
  'Qualified',
  'Visit booked',
  'Negotiating',
] as const
export type Stage = (typeof stages)[number]
export const owners = [
  'Aarav Mehta',
  'Nisha Joshi',
  'Kabir Sethi',
  'Ananya Rao',
]
export type Lead = {
  id: number
  name: string
  area: string
  property: string
  stage: Stage
  budget: string
  source: string
  owner: string
  day: string
  time: string
  note: string
}
export function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
export function dateLabel(value: string) {
  if (!value) return 'Unscheduled'
  if (value === day()) return 'Today'
  if (value === day(1)) return 'Tomorrow'
  return new Date(value + 'T12:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}
export function timeLabel(t: string) {
  if (!t) return ''
  const h = Number(t.slice(0, 2))
  return (h % 12 || 12) + t.slice(2) + (h >= 12 ? ' PM' : ' AM')
}
const names = [
  'Aditi Sharma',
  'Rohan Kapoor',
  'Meera Patel',
  'Kabir Shah',
  'Naina Joshi',
  'Arjun Verma',
  'Ishita Malhotra',
  'Vikram Singh',
  'Devika Gupta',
  'Sanjay Rao',
  'Shreya Jain',
  'Aman Chawla',
  'Nikhil Batra',
  'Divya Khanna',
  'Priya Menon',
  'Ankit Das',
  'Riya Singh',
  'Aakash Patel',
  'Neel Shah',
  'Rohit Gupta',
  'Leela Thomas',
  'Dev Chandra',
  'Sakshi Rao',
  'Rishi Jain',
  'Ira Malik',
  'Veer Singh',
  'Anjali Dubey',
  'Varun Bansal',
  'Tanvi Sinha',
  'Karan Iyer',
  'Zoya Khan',
  'Ishaan Bose',
]
export const demoLeads: Lead[] = names.map((name, i) => ({
  id: i + 1,
  name,
  area: [
    'Arera Colony',
    'Kolar Road',
    'Hoshangabad Rd',
    'Bawadia Kalan',
    'Shahpura',
    'Gulmohar',
    'Danish Kunj',
  ][i % 7],
  property: [
    '3 BHK Apartment',
    'Independent Villa',
    '2 BHK Apartment',
    'Office Space',
    '4 BHK Villa',
    'Residential Plot',
    '3 BHK Apartment',
    '2 BHK Apartment',
  ][i % 8],
  stage: stages[[2, 0, 3, 1, 4, 2, 0, 1, 2, 0, 3][i % 11]],
  budget: [
    '₹85 L',
    '₹1.8 Cr',
    '₹52 L',
    '₹75 L',
    '₹2.4 Cr',
    '₹42 L',
    '₹90 L',
    '₹55 L',
  ][i % 8],
  source: [
    'Website',
    '99acres',
    'Referral',
    'Instagram',
    'Walk-in',
    'Google Ads',
  ][i % 6],
  owner: owners[[0, 1, 2, 3, 1, 0, 3, 2][i % 8]],
  day: i % 7 === 6 ? '' : day(i < 4 ? 0 : i < 7 ? 1 : (i % 8) - 2),
  time: [
    '10:30',
    '11:45',
    '14:00',
    '16:15',
    '10:00',
    '12:30',
    '15:30',
    '17:00',
  ][i % 8],
  note: [
    'Needs covered parking and a lift.',
    'Prefers a quiet street near a park.',
    'Confirm the meeting point before the visit.',
    'Share floor plans before calling.',
  ][i % 4],
}))
