// ---------- Sample Prototype Data ----------
const DEFAULT_STUDENT = {
  name: 'Muhammad Irzam Redza',
  shortName: 'Redza',
  initials: 'IR',
  matric: '24000784',
  email: '24000784@siswa.um.edu.my',
  programme: 'Computer System & Networking',
  occ: 'OCC 1'
};
const KNOWN_USERS = {
  '24000784': DEFAULT_STUDENT,
  '24001353': { name: 'Syahril Aswad', shortName: 'Syahril', initials: 'SA', matric: '24001353', email: '24001353@siswa.um.edu.my', programme: 'Computer System & Networking', occ: 'OCC 1' },
  '24001364': { name: 'Muhamad Syahmi', shortName: 'Syahmi', initials: 'MS', matric: '24001364', email: '24001364@siswa.um.edu.my', programme: 'Computer System & Networking', occ: 'OCC 1' },
  '24000991': { name: 'Mohamad Aqil Aqmar', shortName: 'Aqil', initials: 'AQ', matric: '24000991', email: '24000991@siswa.um.edu.my', programme: 'Computer System & Networking', occ: 'OCC 1' },
  '24001299': { name: 'Ammar Rusydi', shortName: 'Ammar', initials: 'AR', matric: '24001299', email: '24001299@siswa.um.edu.my', programme: 'Computer System & Networking', occ: 'OCC 1' },
  '24002104': { name: 'Nurul Izzati', shortName: 'Izzati', initials: 'NI', matric: '24002104', email: '24002104@siswa.um.edu.my', programme: 'Computer Science (FCSIT)', occ: 'OCC 1' },
  '24002318': { name: 'Daniel Tan', shortName: 'Daniel', initials: 'DT', matric: '24002318', email: '24002318@siswa.um.edu.my', programme: 'Computer Science (FCSIT)', occ: 'OCC 3' }
};
let STUDENT = { ...DEFAULT_STUDENT };

function resolveUserFromEmail(email) {
  const clean = String(email || '').trim().toLowerCase();
  const local = clean.split('@')[0] || '';
  if (KNOWN_USERS[local]) return { ...KNOWN_USERS[local], email: clean };
  if (!local) return { ...DEFAULT_STUDENT, email: clean || DEFAULT_STUDENT.email };
  const pretty = local
    .replace(/[._-]+/g, ' ')
    .replace(/\w/g, c => c.toUpperCase());
  const parts = pretty.trim().split(/\s+/);
  const isNumeric = /^\d+$/.test(local);
  const name = isNumeric ? `FCSIT Student (${local})` : pretty;
  const shortName = isNumeric ? local : parts[0];
  const initials = isNumeric ? local.slice(-2).toUpperCase() : (parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : pretty.slice(0, 2).toUpperCase());
  return { name, shortName, initials, matric: local, email: clean, programme: 'Computer System & Networking', occ: 'OCC 1' };
}

function nowTimeStr() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const TIMETABLE_DATA = {
  Mon: [
    {
      id: 'mon1', code: 'WIA2008', name: 'Advanced Network Technology',
      occ: 'OCC 1', time: '10:00 AM – 12:00 PM', venue: 'MM7',
      mode: 'Offline', lecturer: 'Dr. Ahmad Faiz',
      email: 'ahmadfaiz@um.edu.my', type: 'Lecture'
    },
    {
      id: 'mon2', code: 'WIA2003', name: 'Probability and Statistics',
      occ: 'OCC 11', time: '02:00 PM – 04:00 PM', venue: 'DK1',
      mode: 'Offline', lecturer: 'Dr. Nurul Huda',
      email: 'nurulhuda@um.edu.my', type: 'Lecture'
    },
    {
      id: 'mon3', code: 'WIX2002', name: 'Project Management',
      occ: 'OCC 1', time: '04:00 PM – 05:00 PM', venue: 'Online',
      mode: 'Online', lecturer: 'Dr. Kevin Tan',
      email: 'kevintan@um.edu.my', type: 'Tutorial'
    }
  ],
  Tue: [
    {
      id: 'tue1', code: 'WIA2008', name: 'Advanced Network Technology',
      occ: 'OCC 1', time: '08:00 AM – 10:00 AM', venue: 'CCNALAB',
      mode: 'Offline', lecturer: 'Dr. Ahmad Faiz',
      email: 'ahmadfaiz@um.edu.my', type: 'Tutorial'
    },
    {
      id: 'tue2', code: 'WIA2006', name: 'Systems Analysis and Design',
      occ: 'OCC 1', time: '10:00 AM – 11:00 AM', venue: 'Online',
      mode: 'Online', lecturer: 'Assoc Prof Dr Nor Aniza Abdullah',
      email: 'noraniza@um.edu.my', type: 'Tutorial'
    },
    {
      id: 'tue3', code: 'WIX2002', name: 'Project Management',
      occ: 'OCC 1', time: '12:00 PM – 02:00 PM', venue: 'BK',
      mode: 'Offline', lecturer: 'Dr. Kevin Tan',
      email: 'kevintan@um.edu.my', type: 'Lecture'
    },
    {
      id: 'tue4', code: 'WIA2009', name: 'Digital Design and Hardware Description Language',
      occ: 'OCC 1', time: '04:00 PM – 06:00 PM', venue: 'MM7',
      mode: 'Offline', lecturer: 'Dr. Mohd Haziq',
      email: 'mohdhaziq@um.edu.my', type: 'Lecture'
    }
  ],
  Wed: [
    {
      id: 'wed1', code: 'WIA2009', name: 'Digital Design and Hardware Description Language',
      occ: 'OCC 1', time: '10:00 AM – 11:00 AM', venue: 'MM4',
      mode: 'Offline', lecturer: 'Dr. Mohd Haziq',
      email: 'mohdhaziq@um.edu.my', type: 'Tutorial'
    },
    {
      id: 'wed2', code: 'WIA2001', name: 'Database',
      occ: 'OCC 1', time: '01:00 PM – 02:00 PM', venue: 'Online',
      mode: 'Online', lecturer: 'Dr. Siti Aisyah',
      email: 'sitiaisyah@um.edu.my', type: 'Tutorial'
    },
    {
      id: 'wed3', code: 'WIA2003', name: 'Probability and Statistics',
      occ: 'OCC 11', time: '02:00 PM – 03:00 PM', venue: 'MM3',
      mode: 'Offline', lecturer: 'Dr. Nurul Huda',
      email: 'nurulhuda@um.edu.my', type: 'Tutorial'
    },
    {
      id: 'wed4', code: 'GIG1013', name: 'Appreciation of Ethics and Civilisations',
      occ: 'OCC 1', time: '05:00 PM – 07:00 PM', venue: 'Online',
      mode: 'Online', lecturer: 'Dr. Chong Wei',
      email: 'chongwei@um.edu.my', type: 'Lecture'
    }
  ],
  Thu: [
    {
      id: 'thu1', code: 'WIA2001', name: 'Database',
      occ: 'OCC 1', time: '12:00 PM – 02:00 PM', venue: 'DK1',
      mode: 'Offline', lecturer: 'Dr. Siti Aisyah',
      email: 'sitiaisyah@um.edu.my', type: 'Lecture'
    },
    {
      id: 'thu2', code: 'WIA2006', name: 'Systems Analysis and Design',
      occ: 'OCC 1', time: '04:00 PM – 06:00 PM', venue: 'DK1',
      mode: 'Offline', lecturer: 'Assoc Prof Dr Nor Aniza Abdullah',
      email: 'noraniza@um.edu.my', type: 'Lecture'
    }
  ],
  Fri: []
};

const CLASSMATES = [
  { matric: '24001353', name: 'Syahril Aswad', short: 'Syahril', initials: 'SA', role: 'Systems Analyst' },
  { matric: '24001364', name: 'Muhamad Syahmi', short: 'Syahmi', initials: 'MS', role: 'Database Designer' },
  { matric: '24000991', name: 'Mohamad Aqil Aqmar', short: 'Aqil', initials: 'AQ', role: 'UI/UX Designer' },
  { matric: '24001299', name: 'Ammar Rusydi', short: 'Ammar', initials: 'AR', role: 'QA & Process Modeler' },
  { matric: '24002104', name: 'Nurul Izzati', short: 'Izzati', initials: 'NI', role: 'FCSIT Student · OCC 1' },
  { matric: '24002318', name: 'Daniel Tan', short: 'Daniel', initials: 'DT', role: 'FCSIT Student · OCC 3' }
];

const INITIAL_SUBJECTS = [
  // All 7 courses from Redza's timetable (Joined)
  {
    id: 's1', code: 'WIA2006', name: 'Systems Analysis and Design',
    occ: 'OCC 1', members: 38, status: 'Joined',
    memberIds: ['24000784', '24001353', '24001364', '24000991', '24001299', '24002104'],
    sharedMedia: [
      { type: 'doc', title: 'Group_Project_Brief_2026_2027.pdf', url: 'https://maya.um.edu.my' },
      { type: 'link', title: 'UM SPeCTRUM WIA2006 Course Page', url: 'https://spectrum.um.edu.my' }
    ],
    posts: [
      { id: 'p_wia2006_1', author: 'Class Rep · OCC 1', time: 'Mon · 10:05 AM', text: 'Reminder from class: Final Report is due on 5 Jan 2027. Prepare your interactive UI prototype walkthrough for presentations (5–14 Jan 2027).', self: false, pinned: true, unread: false },
      { id: 'p_wia2006_2', author: 'Syahril Aswad', time: 'Yesterday · 4:15 PM', text: 'Reminder: Check Appendix A and Appendix 2(b) before submitting.', self: false, pinned: false, unread: false },
      { id: 'p_wia2006_3', author: 'Redza', time: 'Yesterday · 4:20 PM', text: 'Noted! Omnitech is wrapping up our prototype testing this week.', self: true, pinned: false },
      { id: 'p_wia2006_4', author: 'Ammar Rusydi', time: 'Today · 09:10 AM', text: 'I pushed the latest prototype updates to GitHub Pages, ready for testing.', self: false, pinned: false, unread: true }
    ]
  },
  {
    id: 's2', code: 'WIA2008', name: 'Advanced Network Technology',
    occ: 'OCC 1', members: 40, status: 'Joined',
    memberIds: ['24000784', '24001353', '24001364', '24002104', '24002318'],
    posts: [
      { id: 'p_wia2008_1', author: 'Class Rep · OCC 1', time: 'Mon · 12:10 PM', text: 'Tuesday 08:00 AM tutorial is in CCNALAB. Bring your laptop.', self: false, pinned: true, unread: false },
      { id: 'p_wia2008_2', author: 'Redza', time: 'Mon · 12:22 PM', text: 'Thanks for the heads up!', self: true, pinned: false },
      { id: 'p_wia2008_3', author: 'Nurul Izzati', time: 'Today · 08:45 AM', text: 'Does anyone have the Packet Tracer file for this week lab?', self: false, pinned: false, unread: true }
    ]
  },
  {
    id: 's3', code: 'WIA2003', name: 'Probability and Statistics',
    occ: 'OCC 11', members: 44, status: 'Joined',
    memberIds: ['24000784', '24001364', '24002104', '24000991'],
    posts: [
      { id: 'p_wia2003_1', author: 'Class Rep · OCC 11', time: 'Mon · 4:05 PM', text: 'Wednesday tutorial is in MM3 (02:00 PM – 03:00 PM).', self: false, pinned: true }
    ]
  },
  {
    id: 's4', code: 'WIX2002', name: 'Project Management',
    occ: 'OCC 1', members: 45, status: 'Joined',
    memberIds: ['24000784', '24001353', '24000991', '24001299', '24002318'],
    posts: [
      { id: 'p_wix2002_1', author: 'Admin · OCC 1', time: 'Mon · 5:02 PM', text: 'Monday tutorial is online; Tuesday lecture is in BK (12:00 PM – 02:00 PM).', self: false, pinned: true }
    ]
  },
  {
    id: 's5', code: 'WIA2009', name: 'Digital Design and Hardware Description Language',
    occ: 'OCC 1', members: 36, status: 'Joined',
    memberIds: ['24000784', '24001299', '24001364', '24002104'],
    posts: [
      { id: 'p_wia2009_1', author: 'Admin · OCC 1', time: 'Tue · 6:05 PM', text: 'Wednesday tutorial is in MM4 (10:00 AM – 11:00 AM).', self: false, pinned: true }
    ]
  },
  {
    id: 's6', code: 'WIA2001', name: 'Database',
    occ: 'OCC 1', members: 48, status: 'Joined',
    memberIds: ['24000784', '24001353', '24001364', '24002104', '24002318'],
    posts: [
      { id: 'p_wia2001_1', author: 'Nurul Izzati', time: 'Wed · 2:10 PM', text: 'Thursday lecture is in DK1 (12:00 PM – 02:00 PM).', self: false, pinned: true, unread: true }
    ]
  },
  {
    id: 's7', code: 'GIG1013', name: 'Appreciation of Ethics and Civilisations',
    occ: 'OCC 1', members: 62, status: 'Joined',
    memberIds: ['24000784', '24000991', '24001299', '24002318'],
    posts: [
      { id: 'p_gig1013_1', author: 'Daniel Tan', time: 'Wed · 7:05 PM', text: 'Reminder: Wednesday lecture is online from 05:00 PM to 07:00 PM.', self: false, pinned: true }
    ]
  },
  // Other OCCs outside Redza's timetable (locked until joined)
  {
    id: 's8', code: 'WIA2006', name: 'Systems Analysis and Design',
    occ: 'OCC 2', members: 34, status: 'Not Joined',
    memberIds: ['24002318', '24002104', '24001353'],
    posts: [
      { id: 'p_wia2006_occ2', author: 'Class Rep · OCC 2', time: 'Mon · 9:30 AM', text: 'OCC 2 project consultation slots are now open.', self: false, pinned: true }
    ]
  },
  {
    id: 's9', code: 'WIA2003', name: 'Probability and Statistics',
    occ: 'OCC 1', members: 49, status: 'Not Joined',
    memberIds: ['24002318', '24001299', '24000991'],
    posts: [
      { id: 'p_wia2003_occ1', author: 'Admin · OCC 1', time: 'Tue · 3:15 PM', text: 'OCC 1 tutorial moved to BK2 this week.', self: false, pinned: true }
    ]
  },
  {
    id: 's10', code: 'WIA2001', name: 'Database',
    occ: 'OCC 2', members: 41, status: 'Pending',
    memberIds: ['24002104', '24001364', '24002318'],
    posts: [
      { id: 'p_wia2001_occ2', author: 'Admin · OCC 2', time: 'Thu · 11:00 AM', text: 'Lab exercise 5 instructions posted in chat.', self: false, pinned: true }
    ]
  },
  {
    id: 's11', code: 'WIA2004', name: 'Operating Systems',
    occ: 'OCC 1', members: 46, status: 'Not Joined',
    memberIds: ['24002318', '24001353', '24001299', '24002104'],
    posts: [
      { id: 'p_wia2004_occ1', author: 'Admin · OCC 1', time: 'Thu · 9:10 AM', text: 'Online lecture link will be shared 15 minutes before class.', self: false, pinned: true }
    ]
  }
];

const INITIAL_GROUPS = [
  {
    id: 'g1', name: 'Omnitech — WIA2006 Project', tag: 'SEC App',
    members: ['24000784', '24001353', '24001364', '24000991', '24001299'],
    sharedMedia: [
      { type: 'doc', title: 'SAD_Final_Report_Draft.docx', url: 'https://drive.google.com' },
      { type: 'media', title: 'SEC_Prototype_Screens.png', url: 'https://www.figma.com' },
      { type: 'link', title: 'GitHub Pages Prototype Link', url: 'https://github.com' }
    ],
    memberTasks: {
      '24000784': { role: 'PM / Scrum Master', task: 'Compile Final Report & Summary', status: 'In Progress' },
      '24001353': { role: 'Systems Analyst', task: 'Gather Google Scholar refs', status: 'Done' },
      '24001364': { role: 'Database Designer', task: 'Finalize ERD & Data Dictionary', status: 'Done' },
      '24000991': { role: 'UI/UX Designer', task: 'Polish interactive Android screens', status: 'In Progress' },
      '24001299': { role: 'QA & Process Modeler', task: 'Run Alpha & Beta test sessions', status: 'To Do' }
    },
    messages: [
      { id: 'm0', sender: 'Redza', time: 'Yesterday', text: 'Next deadline: Prototype Alpha test & Final Report submission on 5 Jan 2027.', self: true, pinned: true },
      { id: 'm1', sender: 'Aqil', time: '08:15 AM', text: 'Uploading the clickable Figma frames for Timetable and Subject tabs now.', self: false, pinned: false, unread: false },
      { id: 'm2', sender: 'Ammar', time: '08:22 AM', text: 'Nice! Beta test Google Form with the 5 Likert questions is ready to share.', self: false, pinned: false, unread: false },
      { id: 'm3', sender: 'Redza', time: '08:30 AM', text: 'Great work team. Let us test all 11 cases on Google Meet tonight.', self: true, pinned: false },
      { id: 'm4_new', sender: 'Syahril', time: '09:05 AM', text: 'Updated the references list in Google Docs. Please take a look when free.', self: false, pinned: false, unread: true }
    ]
  },
  {
    id: 'g2', name: 'WIA2003 Stats Tutorial Team', tag: 'Assignment 2',
    members: ['24000784', '24001364', '24002104'],
    sharedMedia: [
      { type: 'doc', title: 'Assignment_2_Part_B.pdf', url: 'https://drive.google.com' }
    ],
    memberTasks: {
      '24000784': { role: 'Coordinator', task: 'Compile Part B PDF', status: 'To Do' },
      '24001364': { role: 'Analyst', task: 'Verify regression table Q3', status: 'Done' },
      '24002104': { role: 'Writer', task: 'Draft conclusion paragraph', status: 'In Progress' }
    },
    messages: [
      { id: 'm4_pin', sender: 'Redza', time: 'Mon', text: 'Submit Part B PDF before Friday 5:00 PM.', self: true, pinned: true },
      { id: 'm4', sender: 'Syahmi', time: 'Yesterday', text: 'I finished checking the regression table in Question 3.', self: false, pinned: false, unread: true }
    ]
  }
];
