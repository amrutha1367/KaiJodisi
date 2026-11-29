// DEMO DATA ONLY: fictional people, NGOs and events. No passwords or secrets live here.
// Replace by real API responses once the backend is connected (see README).

const d = (offsetDays, h = 9, m = 0) => {
  const t = new Date('2026-11-29T00:00:00+05:30');
  t.setDate(t.getDate() + offsetDays);
  t.setHours(h, m, 0, 0);
  return t.toISOString();
};

const fullWeek = { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] };

export const users = [
  { id: 'u-admin', role: 'admin', name: 'Kavya Rao', email: 'admin@demo.kaijodi.test', title: 'Programme Coordinator' },
  {
    id: 'u-1', role: 'volunteer', name: 'Meera Nair', email: 'meera@demo.kaijodi.test', phone: '+91 98450 11122',
    city: 'Bengaluru', bio: 'Second-year student who loves weekend teaching drives and clean-up campaigns.',
    skills: ['Teaching', 'Photography', 'Social Media'], interests: ['Education', 'Environment', 'Children & Youth'],
    availability: { ...fullWeek, sat: ['morning', 'afternoon'], sun: ['morning'], wed: ['evening'] }, joinedAt: d(-120),
  },
  { id: 'u-2', role: 'volunteer', name: 'Rohan Shetty', email: 'rohan@demo.kaijodi.test', city: 'Bengaluru', skills: ['Driving', 'First Aid'], interests: ['Healthcare'], availability: { ...fullWeek, sat: ['morning'] }, joinedAt: d(-200) },
  { id: 'u-3', role: 'volunteer', name: 'Ananya Iyer', email: 'ananya@demo.kaijodi.test', city: 'Mysuru', skills: ['Counselling', 'Teaching'], interests: ['Education', 'Women Empowerment'], availability: { ...fullWeek, sun: ['morning', 'afternoon'] }, joinedAt: d(-90) },
  { id: 'u-4', role: 'volunteer', name: 'Imran Pasha', email: 'imran@demo.kaijodi.test', city: 'Bengaluru', skills: ['Cooking', 'Event Planning'], interests: ['Disaster Relief'], availability: { ...fullWeek, fri: ['evening'], sat: ['afternoon'] }, joinedAt: d(-60) },
  { id: 'u-5', role: 'volunteer', name: 'Divya Menon', email: 'divya@demo.kaijodi.test', city: 'Bengaluru', skills: ['Graphic Design', 'Social Media'], interests: ['Animal Welfare'], availability: { ...fullWeek, sun: ['afternoon'] }, joinedAt: d(-45) },
  { id: 'u-6', role: 'volunteer', name: 'Karthik Gowda', email: 'karthik@demo.kaijodi.test', city: 'Tumakuru', skills: ['Coding', 'Data Entry'], interests: ['Education'], availability: { ...fullWeek, sat: ['morning'] }, joinedAt: d(-30) },
  { id: 'u-7', role: 'volunteer', name: 'Sneha Pillai', email: 'sneha@demo.kaijodi.test', city: 'Bengaluru', skills: ['Fundraising', 'Event Planning'], interests: ['Community Building'], availability: { ...fullWeek, sat: ['evening'] }, joinedAt: d(-150) },
  { id: 'u-8', role: 'volunteer', name: 'Arjun Bhat', email: 'arjun@demo.kaijodi.test', city: 'Bengaluru', skills: ['Photography'], interests: ['Environment'], availability: { ...fullWeek, sun: ['morning'] }, joinedAt: d(-20) },
  { id: 'u-9', role: 'volunteer', name: 'Lakshmi Hegde', email: 'lakshmi@demo.kaijodi.test', city: 'Hubballi', skills: ['Translation', 'Teaching'], interests: ['Elder Care'], availability: { ...fullWeek, wed: ['afternoon'] }, joinedAt: d(-75) },
  { id: 'u-10', role: 'volunteer', name: 'Farhan Sheikh', email: 'farhan@demo.kaijodi.test', city: 'Bengaluru', skills: ['Driving', 'Cooking'], interests: ['Food & Relief'], availability: { ...fullWeek, sat: ['morning', 'afternoon'] }, joinedAt: d(-10) },
];

const ev = (id, title, ngo, category, description, location, day, sh, eh, hours, capacity, skills) => ({
  id, title, ngo, category, description, location, startsAt: d(day, sh), endsAt: d(day, eh),
  hours, capacity, skills,
});

export const events = [
  ev('e-1', 'Lake Clean-up Sunday', 'Green Roots Trust', 'Environment', 'Join us to clear plastic and restore the shoreline of Ulsoor Lake. Gloves and bags provided; bring a water bottle and a cap.', 'Ulsoor Lake, Bengaluru', 3, 7, 11, 4, 60, ['Event Planning']),
  ev('e-2', 'Weekend Reading Circle', 'Akshara Foundation', 'Education', 'Read aloud and help children from the neighbourhood build confidence with books in English and Kannada.', 'Community Hall, Jayanagar', 5, 10, 13, 3, 25, ['Teaching']),
  ev('e-3', 'Community Kitchen Drive', 'Anna Seva Collective', 'Food & Relief', 'Prepare and distribute 500 hot meals to families near the Majestic bus stand.', 'Seva Kitchen, Gandhinagar', 6, 15, 20, 5, 40, ['Cooking', 'Driving']),
  ev('e-4', 'Free Health Check-up Camp', 'Arogya Samithi', 'Health', 'Support registration, queue management and first-aid at a free general health camp.', 'Govt. School, Yelahanka', 9, 8, 14, 6, 30, ['First Aid']),
  ev('e-5', 'Stray Care Adoption Fair', 'Paws & Purpose', 'Animal Welfare', 'Help families meet adoptable dogs and cats. Photographers and social media volunteers especially welcome.', 'Cubbon Park Pavilion', 12, 10, 16, 6, 20, ['Photography', 'Social Media']),
  ev('e-6', 'Elders’ Storytelling Afternoon', 'Sandhya Care Home', 'Elder Care', 'Spend an afternoon with residents: play carrom, write letters and listen to their stories.', 'Sandhya Care Home, Malleshwaram', 14, 14, 17, 3, 15, ['Counselling']),
  ev('e-7', 'Digital Skills for Girls', 'Disha Women’s Network', 'Education', 'Teach basic computer skills and internet safety to teenage girls in a two-hour workshop.', 'Disha Centre, Rajajinagar', 16, 10, 13, 3, 20, ['Teaching', 'Coding']),
  ev('e-8', 'Winter Blanket Distribution', 'Anna Seva Collective', 'Community', 'Pack and distribute blankets to families living along the highway flyovers.', 'Hebbal Flyover, Bengaluru', 19, 18, 21, 3, 35, ['Driving']),
  ev('e-9', 'Tree Plantation Day', 'Green Roots Trust', 'Environment', 'Plant 300 native saplings at the Bannerghatta buffer zone with trained foresters.', 'Bannerghatta Road', 23, 7, 12, 5, 80, []),
  ev('e-10', 'Disaster-Response Basics', 'Arogya Samithi', 'Health', 'Training session on first response, communication and logistics during floods.', 'Town Hall, Bengaluru', 27, 9, 16, 7, 50, ['First Aid']),
  ev('e-11', 'Diwali Gift Packing', 'Akshara Foundation', 'Community', 'Pack festive kits for 400 children.', 'Akshara Office, Indiranagar', -18, 10, 14, 4, 30, []),
  ev('e-12', 'Book Donation Drive', 'Akshara Foundation', 'Education', 'Collected and sorted 2,000 books for rural libraries.', 'Phoenix Marketcity', -30, 10, 16, 6, 40, []),
  ev('e-13', 'Beach & River Clean-up', 'Green Roots Trust', 'Environment', 'Joint clean-up with local schools.', 'Vrishabhavathi River', -45, 7, 11, 4, 70, []),
  ev('e-14', 'Pet Vaccination Camp', 'Paws & Purpose', 'Animal Welfare', 'Free rabies vaccination for community pets.', 'Koramangala Playground', -60, 9, 14, 5, 25, []),
].map((e) => ({ ...e, status: new Date(e.endsAt) < new Date('2026-11-29T12:00:00+05:30') ? 'completed' : 'upcoming' }));

// Registrations / attendance: status values are decided by the SERVER in a real system.
const reg = (id, eventId, volunteerId, status = 'registered', assigned = false, dayAgo = 5) => ({
  id, eventId, volunteerId, status, assigned, createdAt: d(-dayAgo),
});

export const registrations = [
  reg('r-1', 'e-1', 'u-1'), reg('r-2', 'e-2', 'u-1', 'registered', true), reg('r-3', 'e-3', 'u-2'),
  reg('r-4', 'e-1', 'u-3'), reg('r-5', 'e-1', 'u-5'), reg('r-6', 'e-4', 'u-2', 'registered', true),
  reg('r-7', 'e-3', 'u-4', 'registered', true), reg('r-8', 'e-3', 'u-10'), reg('r-9', 'e-5', 'u-5'),
  reg('r-10', 'e-5', 'u-8'), reg('r-11', 'e-7', 'u-3'), reg('r-12', 'e-7', 'u-6'), reg('r-13', 'e-9', 'u-8'),
  reg('r-14', 'e-6', 'u-9'), reg('r-15', 'e-8', 'u-2'), reg('r-16', 'e-4', 'u-7'),
  reg('r-17', 'e-11', 'u-1', 'registered', true, 25), reg('r-18', 'e-12', 'u-1', 'registered', true, 40),
  reg('r-19', 'e-13', 'u-1', 'registered', true, 50), reg('r-20', 'e-14', 'u-1', 'no-show', false, 65),
  reg('r-21', 'e-11', 'u-2', 'registered', true, 25), reg('r-22', 'e-12', 'u-3', 'registered', true, 40),
  reg('r-23', 'e-12', 'u-7', 'registered', true, 40), reg('r-24', 'e-13', 'u-4', 'registered', true, 50),
  reg('r-25', 'e-13', 'u-8', 'registered', true, 50), reg('r-26', 'e-14', 'u-5', 'registered', true, 65),
];

export const attendance = [
  { id: 'a-1', eventId: 'e-11', volunteerId: 'u-1', checkedInAt: d(-18, 10, 5), hours: 4 },
  { id: 'a-2', eventId: 'e-12', volunteerId: 'u-1', checkedInAt: d(-30, 10, 2), hours: 6 },
  { id: 'a-3', eventId: 'e-13', volunteerId: 'u-1', checkedInAt: d(-45, 7, 10), hours: 4 },
  { id: 'a-4', eventId: 'e-11', volunteerId: 'u-2', checkedInAt: d(-18, 10, 20), hours: 4 },
  { id: 'a-5', eventId: 'e-12', volunteerId: 'u-3', checkedInAt: d(-30, 10, 8), hours: 6 },
  { id: 'a-6', eventId: 'e-12', volunteerId: 'u-7', checkedInAt: d(-30, 10, 12), hours: 6 },
  { id: 'a-7', eventId: 'e-13', volunteerId: 'u-4', checkedInAt: d(-45, 7, 5), hours: 4 },
  { id: 'a-8', eventId: 'e-13', volunteerId: 'u-8', checkedInAt: d(-45, 7, 18), hours: 4 },
  { id: 'a-9', eventId: 'e-14', volunteerId: 'u-5', checkedInAt: d(-60, 9, 3), hours: 5 },
];

export const announcements = [
  { id: 'n-1', title: 'Volunteer orientation this Saturday', body: 'New volunteers: join our 30-minute orientation at 10 AM at the KaiJodi hub. Tea and snacks provided.', audience: 'all', pinned: true, createdAt: d(-1), author: 'Kavya Rao' },
  { id: 'n-2', title: 'Lake clean-up: what to wear', body: 'Closed shoes, a cap and a reusable water bottle. We supply gloves and bags.', audience: 'volunteers', pinned: false, createdAt: d(-3), author: 'Kavya Rao' },
  { id: 'n-3', title: 'Certificates are now available', body: 'Certificates for completed events can be downloaded from your History page.', audience: 'volunteers', pinned: false, createdAt: d(-9), author: 'Kavya Rao' },
];

export const monthlyHours = [
  { label: 'Jun', value: 120 }, { label: 'Jul', value: 168 }, { label: 'Aug', value: 150 },
  { label: 'Sep', value: 214 }, { label: 'Oct', value: 262 }, { label: 'Nov', value: 231 },
];
