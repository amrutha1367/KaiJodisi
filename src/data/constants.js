export const CATEGORIES = [
  'Education', 'Environment', 'Health', 'Food & Relief', 'Animal Welfare', 'Community', 'Elder Care',
];

export const SKILLS = [
  'Teaching', 'First Aid', 'Photography', 'Event Planning', 'Cooking', 'Driving', 'Fundraising',
  'Social Media', 'Counselling', 'Data Entry', 'Translation', 'Graphic Design', 'Coding',
];

export const INTERESTS = [
  'Children & Youth', 'Environment', 'Healthcare', 'Animal Welfare', 'Elder Care',
  'Disaster Relief', 'Women Empowerment', 'Education', 'Community Building',
];

export const DAYS = [
  ['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat'], ['sun', 'Sun'],
];
export const SLOTS = [['morning', 'Morning'], ['afternoon', 'Afternoon'], ['evening', 'Evening']];

// Tone per category, used for event card accents (palette-only colours)
export const CATEGORY_TONE = {
  Education: { bg: 'bg-gold-100', fg: 'text-gold-600', bar: '#D6A85F' },
  Environment: { bg: 'bg-sage-100', fg: 'text-sage', bar: '#477A60' },
  Health: { bg: 'bg-forest/10', fg: 'text-forest', bar: '#173F35' },
  'Food & Relief': { bg: 'bg-gold-100', fg: 'text-gold-600', bar: '#D6A85F' },
  'Animal Welfare': { bg: 'bg-sage-100', fg: 'text-sage', bar: '#6B9A82' },
  Community: { bg: 'bg-cream-200', fg: 'text-forest', bar: '#1E4B40' },
  'Elder Care': { bg: 'bg-sage-100', fg: 'text-forest', bar: '#477A60' },
};
