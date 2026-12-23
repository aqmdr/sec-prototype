// ---------- App State ----------
const state = {
  isLoggedIn: false,
  stayLoggedIn: true,
  activeTab: 'timetable', // timetable | subject | groups | meet
  timetableView: 'daily', // daily | weekly
  selectedDay: 'Mon',
  offlineMode: false,
  loginEmail: '',
  loginPassword: '',
  loginError: '',
  showPassword: false,
  subjects: JSON.parse(JSON.stringify(INITIAL_SUBJECTS)),
  subjectTab: 'joined', // joined | find
  subjectSearch: '',
  selectedSubjectId: null,
  groups: JSON.parse(JSON.stringify(INITIAL_GROUPS)),
  selectedGroupId: null,
  groupSearch: '',
  generatedCode: null,
  hostMode: 'instant', // instant | schedule
  schedTitle: '',
  schedDateTime: '',
  schedError: '',
  scheduledMeetings: [
    { id: 'sm1', title: 'WIA2006 Alpha Testing Walkthrough', start: '2026-12-27 20:30', code: 'SEC-2006' }
  ],
  activeMeetingCode: null,
  joinCodeInput: '',
  joinCodeError: '',
  inRoom: false,
  activeJoinTime: null,
  meetingLogs: [],
  micMuted: false,
  camOff: false,
  screenSharing: false
};
