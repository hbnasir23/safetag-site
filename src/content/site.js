// The text most likely to change, kept in one place: people, prices and the
// contact form's address. Edit here, then commit and push.

/** Web3Forms access key. Public by design: it identifies the form, and the
 *  messages go to the inbox it was created for. */
export const CONTACT_ACCESS_KEY = '245db6b4-ba97-473d-a40c-025c8686928b';

/** The team's public inbox, shown in the footer and on the contact page. */
export const CONTACT_EMAIL = 'safetag.sos@gmail.com';

export const UPDATED = '12 October 2026';

// `role` and `bio` are optional lines under the name. `photo` is a path under
// /public (for example '/img/team/haris.jpg'); leave it out for no picture.
export const TEAM = [
  { name: 'Haris Bin Nasir', photo: '/img/team/haris.jpg' },
  { name: 'Syed Muhammad Aun Zaidi', photo: '/img/team/aun.jpg' },
  { name: 'Mariha Mahmood', photo: '/img/team/mariha.jpg' },
  { name: 'Batool Fatima', photo: '/img/team/batool.jpg' },
];

export const SUPERVISORS = [
  { name: 'Engr Sana Fatima', role: 'Supervisor', bio: 'Lecturer, Department of Software Engineering, NEDUET' },
  { name: 'Mr Shaheer Shah', role: 'External supervisor', bio: 'Head of Engineering, Zvolta Pvt. Ltd.' },
];

// Planning figures, not offers. Nothing is on sale yet.
export const PLANS = [
  {
    when: 'In testing',
    name: 'SafeTag App',
    price: 'Free',
    note: 'Your phone acts as the SafeTag.',
    features: ['SOS, loud and silent', 'Live location for your contacts', 'Journeys and safe zones', 'Trusted contacts with permissions'],
    action: { label: 'Watch how it works', to: '/#watch', primary: true },
  },
  {
    when: 'Coming soon',
    name: 'SafeTag Device',
    price: 'Under Rs 7,500',
    unit: 'one time',
    note: 'Plus Rs 299 a month for its mobile connection.',
    features: ['Everything in the app', 'Works without a phone', 'Voice call to contacts on SOS', 'Key ring and charging cable'],
    action: { label: 'Ask about the device', to: '/contact?topic=Device' },
    featured: true,
  },
  {
    when: 'Coming soon',
    name: 'Family Pack',
    price: 'Under Rs 22,000',
    unit: 'for three',
    note: 'Plus Rs 749 a month for all three.',
    features: ['Three SafeTag devices', 'One shared family view', 'Costs less than three single devices', 'Priority support'],
    action: { label: 'Ask about the pack', to: '/contact?topic=Family%20pack' },
  },
];

export const COMPARISON = [
  ['Audible and silent SOS', true, true, true],
  ['Live location for contacts', true, true, true],
  ['Journeys with off-route alerts', true, true, true],
  ['Safe zone notices', true, true, true],
  ['Works with no phone', false, true, true],
  ['Voice call to contacts', false, true, true],
  ['Contacts can ask for its location', false, true, true],
  ['Number of devices', 'Your phone', '1', '3'],
];
