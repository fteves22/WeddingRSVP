// Everything you'd normally edit lives in this file.
const short = (id, title, extra = {}) => ({ id, type: 'text', title, ...extra });
const guest = (n, word) => ({
  title: 'Guest Information',
  showIf: { q: 'guest_count', gte: n + 1 },   // branching
  fields: [
    short(`guest${n}_name`, `What's your ${word} guest's name?`, { required: true }),
    { id: `guest${n}_phone`, type: 'tel', title: "What's their phone number?" },
    { id: `guest${n}_diet`, type: 'long', title: 'Do they have any dietary restrictions or allergies?', required: true },
  ],
});

const FORM = {
  // Paste your Apps Script web app URL here. While empty, nothing is sent.
  scriptUrl: 'https://script.google.com/macros/s/AKfycbz-lrJZdAwO7XFn_Z-xR-2JMGppDokr2YnPbAB4LZKGy4ws2qNh5cY1IxYNWM7u2RDs/exec',

  theme: {
    background: '#F7F3EA', text: '#4A6585', button: '#4A6585', buttonText: '#F7F3EA', required: '#C62828', radius: '6px',
    headerFont: "'Inter', sans-serif",
    bodyFont: "'Inter', sans-serif",
    buttonFont: "'Inter', sans-serif",
    headerSize: 'clamp(1.6rem, 4vw, 2.3rem)', labelSize: '1.1rem', textSize: '1rem', inputSize: '1.25rem', buttonSize: '1.1rem',
  },

  // Conditional formatting: theme overrides applied when a condition is true. Example:
  // { when: { q: 'attendance', eq: 'Unfortunately, no.' }, theme: { background: '#EEEAE0' } }
  styleRules: [],

  // Each screen is one step. Add image: 'images/photo.jpg' to any screen to show a picture.
  screens: [
    { title: 'Primary Guest Information', help: "We'll use this to follow up on your RSVP and provide wedding information.",
      fields: [
        short('guest_name', "What's your full name?", { required: true }),
        { id: 'email', type: 'email', title: "What's your email address?", required: true },
        { id: 'phone', type: 'tel', title: "What's your phone number?", required: true },
      ] },
    { title: 'Will you be joining us in Bali?', help: 'The wedding will be on June 10, 2028.',
      fields: [{ id: 'attendance', type: 'choice', options: ["Absolutely! Wouldn't miss it.", 'Unfortunately, no.'], required: true }],
      endIf: { q: 'attendance', eq: 'Unfortunately, no.' }, ending: 'declined' },
    { title: 'Do you have any dietary restrictions or allergies?',
      help: "You shouldn't count on finding EpiPens in Bali — they aren't routinely in stock, and are not sold over the counter at pharmacies.",
      fields: [{ id: 'diet', type: 'long', required: true }] },
    { title: 'How many people are included in your RSVP?', help: "Include yourself and any guests you're responding for.",
      fields: [{ id: 'guest_count', type: 'number', min: 1, max: 5, required: true }] },
    guest(1, 'first'), guest(2, 'second'), guest(3, 'third'), guest(4, 'fourth'),
    { title: 'What song will get you on the dance floor?', help: "We can't guarantee your song will make the final cut, but we'll certainly keep it in mind!",
      fields: [short('song_title', 'Title', { placeholder: 'Santiana' }), short('song_artist', 'Artist', { placeholder: 'The Longest Johns' })] },
    { title: 'Travel Information', help: "If you know your travel dates, please share them. It's okay to leave this blank if your plans aren't final.",
      fields: [
        { id: 'arrival_date', type: 'date', title: 'When do you expect to arrive in Bali?' },
        { id: 'departure_date', type: 'date', title: 'When do you expect to leave Bali?' },
      ] },
    { title: "Is there anything else you'd like us to know?", help: 'You can share accessibility needs, questions, or a message for the couple.',
      fields: [{ id: 'other_details', type: 'long' }] },
  ],

  endings: {
    accepted: { title: "We can't wait to celebrate with you in Bali!", help: 'If your plans change, please let us know.' },
    declined: { title: "We'll miss you in Bali!", help: 'Thanks for letting us know.' },
  },
};
