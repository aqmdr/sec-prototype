// ---------- Main Render ----------
function render() {
  const root = document.getElementById('screen-root');
  const nav = document.getElementById('bottom-nav');
  updateStatusBar();

  if (!state.isLoggedIn) {
    nav.classList.add('hidden');
    root.innerHTML = renderLogin();
  } else {
    if (state.inRoom && state.activeTab === 'meet') {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }
    if (state.activeTab === 'timetable') root.innerHTML = renderTimetable();
    else if (state.activeTab === 'subject') root.innerHTML = renderSubjects();
    else if (state.activeTab === 'groups') root.innerHTML = renderGroups();
    else if (state.activeTab === 'meet') root.innerHTML = renderMeet();

    document.querySelectorAll('.nav-btn').forEach(btn => {
      const active = btn.dataset.tab === state.activeTab;
      btn.className = `nav-btn flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-colors ${
        active ? 'bg-blue-50 text-[#1e3a8a]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
      }`;
    });
  }

  if (window.lucide) lucide.createIcons();
  bindEvents();
}

// ---------- Bind Events ----------
function bindEvents() {
  // Login
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    document.getElementById('login-email').addEventListener('input', e => state.loginEmail = e.target.value);
    document.getElementById('login-password').addEventListener('input', e => state.loginPassword = e.target.value);
    const stayEl = document.getElementById('login-stay');
    if (stayEl) stayEl.addEventListener('change', e => state.stayLoggedIn = e.target.checked);
    document.getElementById('toggle-pw-btn').addEventListener('click', () => {
      state.showPassword = !state.showPassword;
      const pwEl = document.getElementById('login-password');
      if (pwEl) pwEl.type = state.showPassword ? 'text' : 'password';
      const btn = document.getElementById('toggle-pw-btn');
      if (btn) {
        btn.innerHTML = `<i data-lucide="${state.showPassword ? 'eye' : 'eye-off'}" class="h-4 w-4"></i>`;
        if (window.lucide) lucide.createIcons();
      }
    });
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = state.loginEmail.trim();
      const pw = state.loginPassword.trim();
      if (!email) {
        state.loginError = 'Please enter your Siswamail email address.';
        render();
        return;
      }
      if (!email.endsWith('@siswa.um.edu.my')) {
        state.loginError = 'Email must end with @siswa.um.edu.my.';
        render();
        return;
      }
      if (!pw) {
        state.loginError = 'Please enter your password.';
        render();
        return;
      }
      STUDENT = resolveUserFromEmail(email);
      state.loginError = '';
      state.isLoggedIn = true;
      state.activeTab = 'timetable';
      try {
        if (state.stayLoggedIn) localStorage.setItem('sec_saved_user', JSON.stringify(STUDENT));
        else localStorage.removeItem('sec_saved_user');
      } catch (e) {}
      try { history.pushState({ tab: 'timetable' }, ''); } catch (e) {}
      render();
      showToast(`Welcome back, ${STUDENT.shortName}!`);
    });
  }

  // Timetable
  const toggleOff = document.getElementById('btn-toggle-offline');
  if (toggleOff) toggleOff.addEventListener('click', () => { state.offlineMode = !state.offlineMode; render(); });
  const prevRem = document.getElementById('btn-preview-reminder');
  if (prevRem) prevRem.addEventListener('click', showReminder);
  document.querySelectorAll('[data-tt-view]').forEach(btn => {
    btn.addEventListener('click', () => { state.timetableView = btn.dataset.ttView; render(); });
  });
  document.querySelectorAll('.day-pill').forEach(btn => {
    btn.addEventListener('click', () => { state.selectedDay = btn.dataset.day; render(); });
  });
  document.querySelectorAll('.class-card').forEach(btn => {
    btn.addEventListener('click', () => openClassDetail(btn.dataset.classId));
  });

  // Subjects
  document.querySelectorAll('[data-subject-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.subjectTab = btn.dataset.subjectTab;
      render();
    });
  });
  const subSearch = document.getElementById('subject-search');
  if (subSearch) {
    subSearch.addEventListener('input', e => {
      state.subjectSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const fresh = document.getElementById('subject-search');
      if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
    });
  }
  document.querySelectorAll('.subject-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = state.subjects.find(s => s.id === btn.dataset.openSubject);
      if (sub && sub.status === 'Joined' && sub.posts) {
        sub.posts.forEach(p => { if (!p.self) p.unread = false; });
      }
      state.selectedSubjectId = btn.dataset.openSubject;
      render();
    });
  });
  const subInfoBtn = document.getElementById('btn-subject-info');
  if (subInfoBtn) subInfoBtn.addEventListener('click', () => {
    const sub = state.subjects.find(s => s.id === state.selectedSubjectId);
    if (!sub) return;
    openGroupDetailsModal({
      name: sub.name,
      subtitle: `${sub.code} · ${sub.occ} (${subjectMemberCount(sub)} students)`,
      members: getMemberListForSubject(sub),
      mediaItems: collectSharedMedia(sub.sharedMedia, sub.posts)
    });
  });
  const backSub = document.getElementById('btn-back-subjects');
  if (backSub) backSub.addEventListener('click', () => { state.selectedSubjectId = null; render(); });
  document.querySelectorAll('[data-join-occ]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = state.subjects.find(s => s.id === btn.dataset.joinOcc);
      if (sub) {
        sub.status = 'Joined';
        if (!sub.memberIds) sub.memberIds = [];
        if (!sub.memberIds.includes(STUDENT.matric)) sub.memberIds.unshift(STUDENT.matric);
        if (sub.posts) sub.posts.forEach(p => { if (!p.self) p.unread = false; });
        render();
        showToast(`Joined ${sub.code} ${sub.occ}`);
      }
    });
  });
  const subAttachBtn = document.getElementById('btn-subject-attach');
  if (subAttachBtn) subAttachBtn.addEventListener('click', () => openAttachModal(state.selectedSubjectId, 'subject'));
  const subPostForm = document.getElementById('subject-post-form');
  if (subPostForm) {
    subPostForm.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('subject-post-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const sub = state.subjects.find(s => s.id === state.selectedSubjectId);
      if (sub) {
        sub.posts.push({ id: 'p' + Date.now(), author: STUDENT.shortName, time: 'Just now', text: txt, self: true, pinned: false, failed: state.offlineMode });
        render();
        const sc = document.getElementById('subject-chat-scroll');
        if (sc) sc.scrollTop = sc.scrollHeight;
      }
    });
  }

  // Groups
  const grpSearch = document.getElementById('group-search');
  if (grpSearch) {
    grpSearch.addEventListener('input', e => {
      state.groupSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const fresh = document.getElementById('group-search');
      if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
    });
  }
  const attachBtn = document.getElementById('btn-attach-link');
  if (attachBtn) attachBtn.addEventListener('click', () => openAttachModal(state.selectedGroupId));
  const newGrpBtn = document.getElementById('btn-new-group');
  if (newGrpBtn) newGrpBtn.addEventListener('click', () => {
    openNewGroupModal();
    const form = document.getElementById('new-group-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('new-group-name').value.trim();
        const task = document.getElementById('new-group-task').value.trim() || 'Coordinate project milestones here';
        if (!name) return;
        const selectedMatrics = Array.from(form.querySelectorAll('input[name="group-member"]:checked')).map(el => el.value);
        const members = [STUDENT.matric, ...selectedMatrics];
        const addedNames = selectedMatrics.map(id => {
          const cm = CLASSMATES.find(c => c.matric === id);
          return cm ? cm.short : id;
        });
        const id = 'g' + Date.now();
        state.groups.unshift({
          id, name, tag: (document.getElementById('new-group-tag') ? document.getElementById('new-group-tag').value : 'General Project'), members,
          messages: [{
            id: 'm' + Date.now(), sender: STUDENT.shortName, time: 'Just now',
            text: addedNames.length ? `Group created with ${addedNames.join(', ')}! First notice: ${task}` : `Group created! First notice: ${task}`,
            self: true, pinned: true
          }]
        });
        closeModal();
        state.selectedGroupId = id;
        render();
        showToast(`Group created (${members.length} members)`);
      });
    }
  });
  document.querySelectorAll('.group-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = state.groups.find(g => g.id === btn.dataset.openGroup);
      if (grp && grp.messages) {
        grp.messages.forEach(m => { if (!m.self) m.unread = false; });
      }
      state.selectedGroupId = btn.dataset.openGroup;
      render();
    });
  });
  const grpInfoBtn = document.getElementById('btn-group-info');
  if (grpInfoBtn) grpInfoBtn.addEventListener('click', () => {
    const grp = state.groups.find(g => g.id === state.selectedGroupId);
    if (!grp) return;
    openGroupDetailsModal({
      name: grp.name,
      subtitle: `${grp.tag || 'Project Group'} · ${(grp.members || [STUDENT.matric]).length} members`,
      members: getMemberListForGroup(grp),
      mediaItems: collectSharedMedia(grp.sharedMedia, grp.messages)
    });
  });
  const backGrp = document.getElementById('btn-back-groups');
  if (backGrp) backGrp.addEventListener('click', () => { state.selectedGroupId = null; render(); });
  const grpMembersBtn = document.getElementById('btn-group-members');
  if (grpMembersBtn) grpMembersBtn.addEventListener('click', () => openGroupMembersModal(state.selectedGroupId));
  const grpMsgForm = document.getElementById('group-msg-form');
  if (grpMsgForm) {
    grpMsgForm.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('group-msg-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const grp = state.groups.find(g => g.id === state.selectedGroupId);
      if (grp) {
        grp.messages.push({ id: 'm' + Date.now(), sender: STUDENT.shortName, time: 'Just now', text: txt, self: true, pinned: false, failed: state.offlineMode });
        render();
        const sc = document.getElementById('group-chat-scroll');
        if (sc) sc.scrollTop = sc.scrollHeight;
      }
    });
  }

  // Edit & Delete own messages (Subject & Groups)
  document.querySelectorAll('[data-edit-subject]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = state.subjects.find(x => x.id === state.selectedSubjectId);
      const post = sub ? sub.posts.find(p => p.id === btn.dataset.editSubject) : null;
      if (!post) return;
      openEditMessageModal(post.text, newText => {
        post.text = newText;
        if (!post.time.includes('edited')) post.time += ' · edited';
        render();
        showToast('Message updated');
      });
    });
  });
  document.querySelectorAll('[data-del-subject]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = state.subjects.find(x => x.id === state.selectedSubjectId);
      if (!sub) return;
      sub.posts = sub.posts.filter(p => p.id !== btn.dataset.delSubject);
      render();
      showToast('Message deleted');
    });
  });
  document.querySelectorAll('[data-edit-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = state.groups.find(x => x.id === state.selectedGroupId);
      const msg = grp ? grp.messages.find(m => m.id === btn.dataset.editGroup) : null;
      if (!msg) return;
      openEditMessageModal(msg.text || '', newText => {
        msg.text = newText;
        if (!msg.time.includes('edited')) msg.time += ' · edited';
        render();
        showToast('Message updated');
      });
    });
  });
  document.querySelectorAll('[data-del-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = state.groups.find(x => x.id === state.selectedGroupId);
      if (!grp) return;
      grp.messages = grp.messages.filter(m => m.id !== btn.dataset.delGroup);
      render();
      showToast('Message deleted');
    });
  });

  // Retry sending failed offline messages
  document.querySelectorAll('[data-retry-subject]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.offlineMode) { showToast('Still offline, reconnect to send'); return; }
      const sub = state.subjects.find(x => x.id === state.selectedSubjectId);
      const post = sub ? sub.posts.find(p => p.id === btn.dataset.retrySubject) : null;
      if (!post) return;
      post.failed = false;
      post.time = 'Just now';
      render();
      showToast('Message sent');
    });
  });
  document.querySelectorAll('[data-retry-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.offlineMode) { showToast('Still offline, reconnect to send'); return; }
      const grp = state.groups.find(x => x.id === state.selectedGroupId);
      const msg = grp ? grp.messages.find(m => m.id === btn.dataset.retryGroup) : null;
      if (!msg) return;
      msg.failed = false;
      msg.time = 'Just now';
      render();
      showToast('Message sent');
    });
  });

  // Pin & Jump-to-Pinned Message handlers (real is_pinned behavior)
  document.querySelectorAll('[data-jump-pin]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById('msg-' + btn.dataset.jumpPin);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('pin-highlight');
        void target.offsetWidth;
        target.classList.add('pin-highlight');
        setTimeout(() => target.classList.remove('pin-highlight'), 2300);
      }
    });
  });
  document.querySelectorAll('[data-pin-subject]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = state.subjects.find(x => x.id === state.selectedSubjectId);
      if (!sub) return;
      const post = sub.posts.find(p => p.id === btn.dataset.pinSubject);
      if (!post) return;
      const willPin = !post.pinned;
      sub.posts.forEach(p => p.pinned = false);
      post.pinned = willPin;
      render();
      showToast(willPin ? 'Message pinned' : 'Message unpinned');
    });
  });
  document.querySelectorAll('[data-pin-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = state.groups.find(x => x.id === state.selectedGroupId);
      if (!grp) return;
      const msg = grp.messages.find(m => m.id === btn.dataset.pinGroup);
      if (!msg) return;
      const willPin = !msg.pinned;
      grp.messages.forEach(m => m.pinned = false);
      msg.pinned = willPin;
      render();
      showToast(willPin ? 'Message pinned' : 'Message unpinned');
    });
  });

  // Meet
  document.querySelectorAll('[data-host-mode]').forEach(btn => {
    btn.addEventListener('click', () => { state.hostMode = btn.dataset.hostMode; state.schedError = ''; render(); });
  });
  const schedForm = document.getElementById('schedule-meet-form');
  if (schedForm) {
    document.getElementById('sched-title').addEventListener('input', e => state.schedTitle = e.target.value);
    document.getElementById('sched-datetime').addEventListener('input', e => state.schedDateTime = e.target.value);
    schedForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = state.schedTitle.trim();
      const dt = state.schedDateTime.trim();
      if (!title || !dt) {
        state.schedError = 'Please enter both a meeting title and date/time.';
        render();
        return;
      }
      const rand = Math.floor(1000 + Math.random() * 9000);
      const code = `SEC-${rand}`;
      state.scheduledMeetings.unshift({ id: 'sm' + Date.now(), title, start: dt, code });
      state.schedTitle = '';
      state.schedDateTime = '';
      state.schedError = '';
      render();
      showToast(`Scheduled (${code})`);
    });
  }
  document.querySelectorAll('[data-join-sched]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.offlineMode) { showToast('Go online to join a video meeting'); return; }
      state.activeMeetingCode = btn.dataset.joinSched;
      state.activeJoinTime = nowTimeStr();
      state.inRoom = true;
      render();
    });
  });
  const hostBtn = document.getElementById('btn-host-meet');
  if (hostBtn) hostBtn.addEventListener('click', () => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    state.generatedCode = `SEC-${rand}`;
    render();
    showToast(`Meeting code ${state.generatedCode} ready`);
  });
  const enterHosted = document.getElementById('btn-enter-hosted');
  if (enterHosted) enterHosted.addEventListener('click', () => {
    if (state.offlineMode) { showToast('Go online to enter a video meeting'); return; }
    state.activeMeetingCode = state.generatedCode;
    state.activeJoinTime = nowTimeStr();
    state.inRoom = true;
    render();
  });
  const joinForm = document.getElementById('join-meet-form');
  if (joinForm) {
    document.getElementById('join-code-input').addEventListener('input', e => state.joinCodeInput = e.target.value);
    joinForm.addEventListener('submit', e => {
      e.preventDefault();
      const entered = state.joinCodeInput.trim().toUpperCase();
      const validCodes = ['SEC-2006', ...state.scheduledMeetings.map(m => m.code.toUpperCase())];
      if (state.generatedCode) validCodes.push(state.generatedCode.toUpperCase());
      if (!entered || !validCodes.includes(entered)) {
        state.joinCodeError = 'Invalid meeting code. Try SEC-2006 or host a new meeting.';
        render();
        return;
      }
      if (state.offlineMode) {
        state.joinCodeError = 'Cannot join while offline. Turn off Offline mode first.';
        render();
        return;
      }
      state.joinCodeError = '';
      state.activeMeetingCode = entered;
      state.activeJoinTime = nowTimeStr();
      state.inRoom = true;
      render();
    });
  }
  const micBtn = document.getElementById('btn-toggle-mic');
  if (micBtn) micBtn.addEventListener('click', () => { state.micMuted = !state.micMuted; render(); });
  const camBtn = document.getElementById('btn-toggle-cam');
  if (camBtn) camBtn.addEventListener('click', () => { state.camOff = !state.camOff; render(); });
  const screenBtn = document.getElementById('btn-toggle-screen');
  if (screenBtn) screenBtn.addEventListener('click', () => {
    state.screenSharing = !state.screenSharing;
    render();
    showToast(state.screenSharing ? 'Screen sharing started' : 'Screen sharing stopped');
  });
  const leaveBtn = document.getElementById('btn-leave-room');
  if (leaveBtn) leaveBtn.addEventListener('click', () => {
    if (state.activeMeetingCode && state.activeJoinTime) {
      state.meetingLogs.unshift({ code: state.activeMeetingCode, joinedAt: state.activeJoinTime, leftAt: nowTimeStr() });
    }
    state.inRoom = false;
    state.screenSharing = false;
    state.activeJoinTime = null;
    render();
    showToast('Left study room');
  });
}

// Static listeners
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeTab = btn.dataset.tab;
    if (state.activeTab !== 'subject') state.selectedSubjectId = null;
    if (state.activeTab !== 'groups') state.selectedGroupId = null;
    state.inRoom = false;
    render();
  });
});
document.getElementById('btn-dismiss-reminder').addEventListener('click', hideReminder);
document.getElementById('modal-backdrop').addEventListener('click', e => {
  if (e.target.id === 'modal-backdrop') closeModal();
});

// Expose globals for inline modal buttons
window.closeModal = closeModal;
window.openProfileModal = openProfileModal;
window.handleLogout = handleLogout;
window.copyText = copyText;

// Restore saved login session if user checked Stay logged in
try {
  const savedUser = localStorage.getItem('sec_saved_user');
  if (savedUser) {
    STUDENT = JSON.parse(savedUser);
    state.isLoggedIn = true;
  }
} catch (e) {}

// Phone / browser Back button support
window.addEventListener('popstate', () => {
  if (!state.isLoggedIn) return;
  if (state.inRoom) { state.inRoom = false; state.screenSharing = false; render(); return; }
  if (state.selectedSubjectId) { state.selectedSubjectId = null; render(); return; }
  if (state.selectedGroupId) { state.selectedGroupId = null; render(); return; }
});

// Initial render
render();
