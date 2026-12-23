// ---------- Screen Renderers ----------
function renderOfflineBanner(kind) {
  if (!state.offlineMode) return '';
  const msg = kind === 'meet'
    ? 'You are offline — live video meetings need an internet connection.'
    : 'You are offline — showing cached data. New messages will sync once online.';
  return `
    <div class="shrink-0 flex items-center gap-2 bg-amber-50 border-b border-amber-200 px-3.5 py-2 text-[11px] font-medium text-amber-800">
      <i data-lucide="wifi-off" class="h-3.5 w-3.5 shrink-0"></i>
      <span>${msg}</span>
    </div>
  `;
}

function renderHeader(title, subtitle) {
  return `
    <header class="shrink-0 bg-[#1e3a8a] px-4 pb-4 pt-3 text-white">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0">
          ${subtitle ? `<p class="text-[11px] font-medium text-blue-200">${escapeHtml(subtitle)}</p>` : ''}
          <h1 class="text-lg font-extrabold tracking-tight truncate">${escapeHtml(title)}</h1>
        </div>
        <button type="button" onclick="openProfileModal()" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white ring-1 ring-white/25 hover:bg-white/25 transition" aria-label="Open profile">
          ${STUDENT.initials}
        </button>
      </div>
    </header>
  `;
}

function renderLogin() {
  return `
    <div class="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#1e3a8a] via-[#1d4ed8] to-[#f8fafc] overflow-y-auto no-scrollbar">
      <div class="px-6 pt-12 pb-6 text-center text-white">
        <div class="mx-auto mb-3 h-20 w-20 overflow-hidden rounded-[22px] shadow-xl ring-2 ring-white/25 bg-[#0a1d56]">
          <img src="assets/logo.png" alt="SEC Logo" class="h-full w-full object-cover" />
        </div>
        <h1 class="text-2xl font-extrabold tracking-tight">Student Easy Connect</h1>
        <p class="mt-1 text-xs font-medium text-blue-100">Universiti Malaya · FCSIT</p>
      </div>

      <div class="mx-4 mb-6 rounded-3xl bg-white p-5 shadow-xl border border-slate-100">
        <h2 class="text-base font-bold text-slate-900">Sign in to your account</h2>
        <p class="mt-0.5 text-xs text-slate-500">Use your official UM Siswamail credentials.</p>

        <form id="login-form" class="mt-4 space-y-3.5" novalidate>
          <div>
            <label for="login-email" class="block text-xs font-semibold text-slate-700 mb-1">Siswamail Email</label>
            <div class="relative">
              <input id="login-email" type="email" value="${escapeHtml(state.loginEmail)}" placeholder="Enter your siswa mail"
                class="w-full rounded-xl border ${state.loginError ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50'} px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition" />
            </div>
          </div>

          <div>
            <label for="login-password" class="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <div class="relative">
              <input id="login-password" type="${state.showPassword ? 'text' : 'password'}" value="${escapeHtml(state.loginPassword)}" placeholder="Enter your password"
                class="w-full rounded-xl border ${state.loginError ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50'} px-3.5 py-2.5 pr-10 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition" />
              <button type="button" id="toggle-pw-btn" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" aria-label="Toggle password">
                <i data-lucide="${state.showPassword ? 'eye' : 'eye-off'}" class="h-4 w-4"></i>
              </button>
            </div>
          </div>

          <label class="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
            <input id="login-stay" type="checkbox" ${state.stayLoggedIn ? 'checked' : ''} class="h-4 w-4 rounded accent-[#1e3a8a]" />
            <span>Stay logged in automatically</span>
          </label>

          ${state.loginError ? `
            <div class="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 animate-fade-in">
              <i data-lucide="alert-circle" class="h-4 w-4 shrink-0 mt-0.5"></i>
              <span>${escapeHtml(state.loginError)}</span>
            </div>
          ` : ''}

          <button type="submit" class="w-full rounded-xl bg-[#1e3a8a] px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-900 transition">
            Log In
          </button>
        </form>


      </div>

      <p class="pb-5 text-center text-[11px] text-slate-500">Group Omnitech · WIA2006 Prototype</p>
    </div>
  `;
}

function renderTimetable() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const classes = TIMETABLE_DATA[state.selectedDay] || [];

  return `
    ${renderHeader('Daily Timetable', '')}
    <div class="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-4 space-y-3 animate-fade-in">

      <!-- Offline Status & Reminder Action Row -->
      <div class="flex items-center justify-between gap-2 rounded-2xl bg-white p-2.5 shadow-sm border border-slate-200/80">
        <button type="button" id="btn-toggle-offline" class="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${state.offlineMode ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-700'}">
          <i data-lucide="${state.offlineMode ? 'wifi-off' : 'cloud-check'}" class="h-3.5 w-3.5"></i>
          ${state.offlineMode ? 'Offline (Cached)' : 'Synced Online'}
        </button>
        <button type="button" id="btn-preview-reminder" class="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition">
          <i data-lucide="bell-ring" class="h-3.5 w-3.5"></i>
          10-Min Alert
        </button>
      </div>

      ${state.offlineMode ? `
        <div class="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-medium text-amber-800">
          <i data-lucide="info" class="h-3.5 w-3.5 shrink-0"></i>
          UM MAYA unreachable — showing your locally cached timetable.
        </div>
      ` : ''}

      <!-- Daily / Weekly View Toggle -->
      <div class="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/70 p-1">
        <button type="button" data-tt-view="daily" class="rounded-lg py-1.5 text-xs font-bold transition ${state.timetableView === 'daily' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-600'}">Daily View</button>
        <button type="button" data-tt-view="weekly" class="rounded-lg py-1.5 text-xs font-bold transition ${state.timetableView === 'weekly' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-600'}">Weekly Grid</button>
      </div>

      ${state.timetableView === 'daily' ? `
        <!-- Day Pills -->
        <div class="grid grid-cols-5 gap-1.5">
          ${days.map(d => `
            <button type="button" data-day="${d}" class="day-pill rounded-xl py-2 text-xs font-bold transition ${state.selectedDay === d ? 'bg-[#1e3a8a] text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}">
              ${d}
            </button>
          `).join('')}
        </div>

        <!-- Class Cards -->
        <div class="space-y-2.5">
          ${classes.length ? classes.map(c => `
            <button type="button" data-class-id="${c.id}" class="class-card w-full text-left rounded-2xl bg-white p-3.5 shadow-sm border border-slate-200/80 hover:border-blue-300 hover:shadow transition">
              <div class="flex items-center justify-between gap-2 mb-1.5">
                <span class="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a]">${c.code} · ${c.occ}</span>
                <span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.mode === 'Online' ? 'bg-purple-50 text-purple-700' : 'bg-emerald-50 text-emerald-700'}">
                  ${c.mode}
                </span>
              </div>
              <p class="text-sm font-bold text-slate-900 leading-snug">${escapeHtml(c.name)}</p>
              <div class="mt-2 space-y-1 text-xs text-slate-500">
                <p class="flex items-center gap-1.5"><i data-lucide="clock" class="h-3.5 w-3.5 text-slate-400"></i> ${escapeHtml(c.time)}</p>
                <p class="flex items-center gap-1.5"><i data-lucide="map-pin" class="h-3.5 w-3.5 text-slate-400"></i> ${escapeHtml(c.venue)}</p>
              </div>
            </button>
          `).join('') : `
            <div class="rounded-2xl bg-white p-6 text-center shadow-sm border border-slate-200/80">
              <i data-lucide="coffee" class="h-7 w-7 mx-auto text-blue-600 mb-2"></i>
              <p class="text-sm font-bold text-slate-800">No classes on ${state.selectedDay}</p>
              <p class="text-xs text-slate-500 mt-1">Enjoy your free day or catch up with group tasks.</p>
            </div>
          `}
        </div>
        ${classes.length ? `<p class="text-center text-[11px] text-slate-400 pt-1">Tap to view more detail</p>` : ''}
      ` : `
        <!-- Weekly Grid View -->
        <div class="overflow-x-auto no-scrollbar rounded-2xl bg-white border border-slate-200/80 shadow-sm p-2.5">
          <div class="grid grid-cols-7 gap-2 min-w-[780px]">
            ${weekDays.map(d => {
              const list = TIMETABLE_DATA[d] || [];
              return `
                <div class="space-y-1.5">
                  <div class="rounded-lg bg-[#1e3a8a] py-1 text-center text-[11px] font-bold text-white">${d}</div>
                  ${list.length ? list.map(c => `
                    <button type="button" data-class-id="${c.id}" class="class-card w-full text-left rounded-xl p-2 border transition ${c.mode === 'Online' ? 'bg-purple-50/70 border-purple-200 hover:border-purple-400' : 'bg-blue-50/70 border-blue-200 hover:border-blue-400'}">
                      <p class="text-[10px] font-extrabold text-[#1e3a8a] truncate">${c.code}</p>
                      <p class="text-[9px] font-semibold text-slate-600 mt-0.5">${escapeHtml(c.time.split(' – ')[0])}</p>
                      <p class="text-[9px] text-slate-500 truncate">${escapeHtml(c.venue)}</p>
                    </button>
                  `).join('') : `
                    <div class="rounded-xl border border-dashed border-slate-200 p-2 text-center text-[10px] text-slate-400">Free</div>
                  `}
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <p class="text-center text-[11px] text-slate-400 pt-1">Tap to view more detail</p>
      `}
    </div>
  `;
}


function renderSubjects() {
  if (state.selectedSubjectId) {
    const sub = state.subjects.find(s => s.id === state.selectedSubjectId);
    if (sub) {
      return `
        <header class="shrink-0 bg-[#1e3a8a] px-4 pb-3 pt-3 text-white flex items-center gap-2.5">
          <button type="button" id="btn-back-subjects" class="rounded-xl bg-white/15 p-1.5 hover:bg-white/25 transition" aria-label="Back">
            <i data-lucide="arrow-left" class="h-4 w-4"></i>
          </button>
          <div class="min-w-0 flex-1">
            <p class="text-[11px] text-blue-200">${sub.code} · ${sub.occ} (${subjectMemberCount(sub)} students)</p>
            <h1 class="text-sm font-bold truncate">${escapeHtml(sub.name)}</h1>
          </div>
          <button type="button" id="btn-subject-info" class="rounded-xl bg-white/15 p-1.5 hover:bg-white/25 transition shrink-0" aria-label="View community details">
            <i data-lucide="info" class="h-4 w-4"></i>
          </button>
        </header>
        ${sub.status === 'Joined' ? `
          ${(() => {
            const pinnedPost = sub.posts.find(p => p.pinned);
            return pinnedPost ? `
              <button type="button" data-jump-pin="${pinnedPost.id}" class="shrink-0 w-full text-left bg-blue-50 border-b border-blue-200 px-3.5 py-2 text-[11px] text-blue-900 flex items-center gap-1.5 hover:bg-blue-100 transition">
                <i data-lucide="pin" class="h-3.5 w-3.5 shrink-0 text-blue-700"></i>
                <span class="font-bold shrink-0">${escapeHtml(pinnedPost.author)}:</span>
                <span class="truncate flex-1">${escapeHtml(pinnedPost.text || (pinnedPost.attachment ? pinnedPost.attachment.label : ''))}</span>
              </button>
            ` : '';
          })()}
          <div id="subject-chat-scroll" class="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-2.5 animate-fade-in">
            ${sub.posts.map(p => `
              <div id="msg-${p.id}" class="flex flex-col ${p.self ? 'items-end' : 'items-start'} rounded-2xl transition">
                <div class="max-w-[84%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm ${p.self ? 'bg-[#1e3a8a] text-white rounded-br-sm' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'} ${p.pinned ? 'ring-1 ring-amber-400' : ''}">
                  <div class="flex items-center justify-between gap-2 mb-0.5">
                    ${!p.self ? `<p class="text-[10px] font-bold text-blue-700">${escapeHtml(p.author)}</p>` : `<p class="text-[10px] font-semibold text-blue-200">${p.pinned ? 'Pinned' : 'You'}</p>`}
                    <div class="flex items-center gap-0.5">
                      ${p.self ? `
                        <button type="button" data-edit-subject="${p.id}" class="p-0.5 rounded text-white/55 hover:text-white transition" title="Edit message" aria-label="Edit message">
                          <i data-lucide="pencil" class="h-3 w-3"></i>
                        </button>
                        <button type="button" data-del-subject="${p.id}" class="p-0.5 rounded text-white/55 hover:text-rose-300 transition" title="Delete message" aria-label="Delete message">
                          <i data-lucide="trash-2" class="h-3 w-3"></i>
                        </button>
                      ` : ''}
                      <button type="button" data-pin-subject="${p.id}" class="p-0.5 rounded ${p.pinned ? 'text-amber-400' : (p.self ? 'text-white/50 hover:text-white' : 'text-slate-300 hover:text-amber-500')} transition" title="${p.pinned ? 'Unpin message' : 'Pin message'}" aria-label="Pin message">
                        <i data-lucide="pin" class="h-3 w-3"></i>
                      </button>
                    </div>
                  </div>
                  ${p.text ? `<p>${escapeHtml(p.text)}</p>` : ''}
                  ${p.attachment ? `
                    <a href="${escapeHtml(p.attachment.url)}" target="_blank" rel="noopener noreferrer" class="mt-1.5 flex items-center gap-2 rounded-xl px-2.5 py-2 text-[11px] font-semibold ${p.self ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-blue-50 text-[#1e3a8a] hover:bg-blue-100'} transition">
                      <i data-lucide="paperclip" class="h-3.5 w-3.5 shrink-0"></i>
                      <span class="truncate">${escapeHtml(p.attachment.label)}</span>
                    </a>
                  ` : ''}
                </div>
                <div class="mt-0.5 px-1 flex items-center gap-1 ${p.self ? 'justify-end' : 'justify-start'}">
                  <span class="text-[10px] ${p.failed ? 'text-rose-500 font-medium' : 'text-slate-400'}">${p.failed ? 'Not sent' : escapeHtml(p.time)}${p.pinned ? ' · Pinned' : ''}</span>
                  ${p.failed ? `<button type="button" data-retry-subject="${p.id}" class="text-rose-500 hover:text-rose-700 transition" title="Message could not be sent — tap to retry" aria-label="Retry sending message"><i data-lucide="alert-circle" class="h-3.5 w-3.5"></i></button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
          <form id="subject-post-form" class="shrink-0 w-full overflow-hidden border-t border-slate-200 bg-white p-2.5 flex items-center gap-2">
            <button type="button" id="btn-subject-attach" class="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-600 hover:bg-blue-50 hover:text-[#1e3a8a] transition" aria-label="Upload file or share link">
              <i data-lucide="paperclip" class="h-4 w-4"></i>
            </button>
            <input id="subject-post-input" type="text" placeholder="Message ${sub.code} · ${sub.occ}..." class="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
            <button type="submit" class="shrink-0 rounded-xl bg-[#1e3a8a] p-2.5 text-white hover:bg-blue-900" aria-label="Send message">
              <i data-lucide="send" class="h-4 w-4"></i>
            </button>
          </form>
        ` : `
          <div class="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <div class="flex h-16 w-16 items-center justify-center rounded-2xl ${sub.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'} mb-4">
              <i data-lucide="${sub.status === 'Pending' ? 'clock' : 'lock'}" class="h-8 w-8"></i>
            </div>
            <h2 class="text-base font-bold text-slate-900">${sub.status === 'Pending' ? 'Join Request Pending' : 'OCC Chat Locked'}</h2>
            <p class="mt-1.5 text-xs text-slate-500 max-w-[260px] leading-relaxed">
              ${sub.status === 'Pending'
                ? `Your request to join <strong>${sub.code} · ${sub.occ}</strong> is waiting for approval. Messages will appear once you are approved.`
                : `You have not joined <strong>${sub.code} · ${sub.occ}</strong> yet. Request to join to view class messages and pinned updates.`}
            </p>
            ${sub.status === 'Not Joined' ? `
              <button type="button" data-join-occ="${sub.id}" class="mt-5 rounded-xl bg-[#1e3a8a] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-blue-900 transition">
                Request to Join OCC
              </button>
            ` : `
              <span class="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-4 py-2 text-xs font-bold text-amber-800">
                <i data-lucide="hourglass" class="h-3.5 w-3.5"></i> Waiting for Approval
              </span>
            `}
          </div>
        `}
      `;
    }
  }

  const baseList = state.subjectTab === 'joined'
    ? state.subjects.filter(s => s.status === 'Joined')
    : state.subjects;

  const filtered = rankByQuery(baseList, state.subjectSearch, s => [
    s.code, `${s.code} ${s.occ}`, s.name, s.occ
  ]);

  return `
    ${renderHeader('Subject Communities', '')}${renderOfflineBanner('chat')}
    <div class="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-4 space-y-3 animate-fade-in">
      <div class="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/70 p-1">
        <button type="button" data-subject-tab="joined" class="rounded-lg py-1.5 text-xs font-bold transition ${state.subjectTab === 'joined' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-600 hover:text-slate-900'}">
          Joined (${state.subjects.filter(s => s.status === 'Joined').length})
        </button>
        <button type="button" data-subject-tab="find" class="rounded-lg py-1.5 text-xs font-bold transition ${state.subjectTab === 'find' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-600 hover:text-slate-900'}">
          Find Subject (${state.subjects.length})
        </button>
      </div>
      <div class="relative">
        <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"></i>
        <input id="subject-search" type="text" value="${escapeHtml(state.subjectSearch)}" placeholder="Search..."
          class="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs outline-none focus:border-blue-600 shadow-sm" />
      </div>
      <div class="space-y-2.5">
        ${filtered.map(s => {
          const unread = s.status === 'Joined' ? getUnreadCount(s.posts) : 0;
          const count = subjectMemberCount(s);
          return `
          <button type="button" data-open-subject="${s.id}" class="subject-card w-full text-left rounded-2xl bg-white p-3.5 shadow-sm border border-slate-200/80 hover:border-blue-300 transition">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a]">${s.code} · ${s.occ}</span>
              <div class="flex items-center gap-1.5">
                ${unread > 0 ? `<span class="rounded-full bg-[#1e3a8a] px-1.5 py-0.5 text-[10px] font-bold text-white leading-none min-w-[18px] text-center">${unread}</span>` : ''}
                <span class="rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  s.status === 'Joined' ? 'bg-emerald-50 text-emerald-700' :
                  s.status === 'Pending' ? 'bg-amber-50 text-amber-700' :
                  'bg-slate-100 text-slate-600'
                }">${s.status}</span>
              </div>
            </div>
            <p class="text-sm font-bold text-slate-900">${escapeHtml(s.name)}</p>
            <p class="mt-1 text-[11px] text-slate-500">${s.status === 'Joined' ? `${count} students` : `${count} students · Join to view`}</p>
          </button>
        `;
        }).join('') || `<p class="text-center text-xs text-slate-400 py-8">No matching OCC found.</p>`}
      </div>
    </div>
  `;
}

function renderGroups() {
  if (state.selectedGroupId) {
    const grp = state.groups.find(g => g.id === state.selectedGroupId);
    if (grp) {
      return `
        <header class="shrink-0 bg-[#1e3a8a] px-4 pb-3 pt-3 text-white flex items-center gap-2.5">
          <button type="button" id="btn-back-groups" class="rounded-xl bg-white/15 p-1.5 hover:bg-white/25 transition" aria-label="Back">
            <i data-lucide="arrow-left" class="h-4 w-4"></i>
          </button>
          <div class="min-w-0 flex-1">
            <h1 class="text-sm font-bold truncate">${escapeHtml(grp.name)}</h1>
            <p class="text-[11px] text-blue-200">${escapeHtml(grp.tag)} · ${(grp.members || [STUDENT.matric]).length} members</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="btn-group-info" class="rounded-xl bg-white/15 p-1.5 hover:bg-white/25 transition" aria-label="View group details">
              <i data-lucide="info" class="h-4 w-4"></i>
            </button>
            <button type="button" id="btn-group-members" class="rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px] font-semibold hover:bg-white/25 transition inline-flex items-center gap-1" aria-label="View group members and tasks">
              <i data-lucide="list-checks" class="h-3.5 w-3.5"></i> Tasks
            </button>
          </div>
        </header>
        ${(() => {
          const pinnedMsg = grp.messages.find(m => m.pinned);
          return pinnedMsg ? `
            <button type="button" data-jump-pin="${pinnedMsg.id}" class="shrink-0 w-full text-left bg-amber-50 border-b border-amber-200 px-3.5 py-2 text-[11px] text-amber-900 flex items-center gap-1.5 hover:bg-amber-100 transition">
              <i data-lucide="pin" class="h-3.5 w-3.5 shrink-0 text-amber-600"></i>
              <span class="font-bold shrink-0">${escapeHtml(pinnedMsg.sender)}:</span>
              <span class="truncate flex-1">${escapeHtml(pinnedMsg.text || (pinnedMsg.attachment ? pinnedMsg.attachment.label : ''))}</span>
            </button>
          ` : '';
        })()}
        <div id="group-chat-scroll" class="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-2.5 animate-fade-in">
          ${grp.messages.map(m => `
            <div id="msg-${m.id}" class="flex flex-col ${m.self ? 'items-end' : 'items-start'} rounded-2xl transition">
              <div class="max-w-[84%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm ${m.self ? 'bg-[#1e3a8a] text-white rounded-br-sm' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'} ${m.pinned ? 'ring-1 ring-amber-400' : ''}">
                <div class="flex items-center justify-between gap-2 mb-0.5">
                  ${!m.self ? `<p class="text-[10px] font-bold text-blue-700">${escapeHtml(m.sender)}</p>` : `<p class="text-[10px] font-semibold text-blue-200">${m.pinned ? 'Pinned' : 'You'}</p>`}
                  <div class="flex items-center gap-0.5">
                    ${m.self ? `
                      <button type="button" data-edit-group="${m.id}" class="p-0.5 rounded text-white/55 hover:text-white transition" title="Edit message" aria-label="Edit message">
                        <i data-lucide="pencil" class="h-3 w-3"></i>
                      </button>
                      <button type="button" data-del-group="${m.id}" class="p-0.5 rounded text-white/55 hover:text-rose-300 transition" title="Delete message" aria-label="Delete message">
                        <i data-lucide="trash-2" class="h-3 w-3"></i>
                      </button>
                    ` : ''}
                    <button type="button" data-pin-group="${m.id}" class="p-0.5 rounded ${m.pinned ? 'text-amber-400' : (m.self ? 'text-white/50 hover:text-white' : 'text-slate-300 hover:text-amber-500')} transition" title="${m.pinned ? 'Unpin message' : 'Pin message'}" aria-label="Pin message">
                      <i data-lucide="pin" class="h-3 w-3"></i>
                    </button>
                  </div>
                </div>
                ${m.text ? `<p>${escapeHtml(m.text)}</p>` : ''}
                ${m.attachment ? `
                  <a href="${escapeHtml(m.attachment.url)}" target="_blank" rel="noopener noreferrer" class="mt-1.5 flex items-center gap-2 rounded-xl px-2.5 py-2 text-[11px] font-semibold ${m.self ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-blue-50 text-[#1e3a8a] hover:bg-blue-100'} transition">
                    <i data-lucide="paperclip" class="h-3.5 w-3.5 shrink-0"></i>
                    <span class="truncate">${escapeHtml(m.attachment.label)}</span>
                  </a>
                ` : ''}
              </div>
              <div class="mt-0.5 px-1 flex items-center gap-1 ${m.self ? 'justify-end' : 'justify-start'}">
                <span class="text-[10px] ${m.failed ? 'text-rose-500 font-medium' : 'text-slate-400'}">${m.failed ? 'Not sent' : escapeHtml(m.time)}${m.pinned ? ' · Pinned' : ''}</span>
                ${m.failed ? `<button type="button" data-retry-group="${m.id}" class="text-rose-500 hover:text-rose-700 transition" title="Message could not be sent — tap to retry" aria-label="Retry sending message"><i data-lucide="alert-circle" class="h-3.5 w-3.5"></i></button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <form id="group-msg-form" class="shrink-0 w-full overflow-hidden border-t border-slate-200 bg-white p-2.5 flex items-center gap-2">
          <button type="button" id="btn-attach-link" class="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-600 hover:bg-blue-50 hover:text-[#1e3a8a] transition" aria-label="Attach file or link">
            <i data-lucide="paperclip" class="h-4 w-4"></i>
          </button>
          <input id="group-msg-input" type="text" placeholder="Type a message..." class="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
          <button type="submit" class="shrink-0 rounded-xl bg-[#1e3a8a] p-2.5 text-white hover:bg-blue-900" aria-label="Send message">
            <i data-lucide="send" class="h-4 w-4"></i>
          </button>
        </form>
      `;
    }
  }

  const filteredGroups = rankByQuery(state.groups, state.groupSearch, g => [
    g.name, g.tag || ''
  ]);

  return `
    ${renderHeader('Group Discussions', '')}${renderOfflineBanner('chat')}
    <div class="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-4 space-y-3 animate-fade-in relative">
      <div class="relative">
        <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"></i>
        <input id="group-search" type="text" value="${escapeHtml(state.groupSearch)}" placeholder="Search..."
          class="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs outline-none focus:border-blue-600 shadow-sm" />
      </div>
      <div class="flex items-center justify-between">
        <p class="text-xs font-bold text-slate-500 uppercase tracking-wide">Your Project Chats (${filteredGroups.length})</p>
        <button type="button" id="btn-new-group" class="inline-flex items-center gap-1 rounded-xl bg-[#1e3a8a] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-900 transition">
          <i data-lucide="plus" class="h-3.5 w-3.5"></i> New Group
        </button>
      </div>
      <div class="space-y-2.5">
        ${filteredGroups.map(g => {
          const last = g.messages[g.messages.length - 1];
          const mIds = g.members || [STUDENT.matric];
          const tasks = g.memberTasks || {};
          const doneCount = mIds.filter(id => tasks[id] && tasks[id].status === 'Done').length;
          const unread = getUnreadCount(g.messages);
          return `
            <button type="button" data-open-group="${g.id}" class="group-card w-full text-left rounded-2xl bg-white p-3.5 shadow-sm border border-slate-200/80 hover:border-blue-300 transition flex items-start gap-3">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1e3a8a] font-bold text-xs">
                ${escapeHtml(g.name.slice(0, 2).toUpperCase())}
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-sm font-bold text-slate-900 truncate">${escapeHtml(g.name)}</p>
                  <span class="text-[10px] text-slate-400 shrink-0">${last ? escapeHtml(last.time) : ''}</span>
                </div>
                <div class="mt-0.5 flex items-center justify-between gap-2">
                  <p class="text-xs text-slate-500 truncate">${last ? `${escapeHtml(last.sender)}: ${escapeHtml(last.text || (last.attachment ? last.attachment.label : ''))}` : 'No messages yet'}</p>
                  ${unread > 0 ? `<span class="shrink-0 rounded-full bg-[#1e3a8a] px-1.5 py-0.5 text-[10px] font-bold text-white leading-none min-w-[18px] text-center">${unread}</span>` : ''}
                </div>
                <p class="mt-1 text-[10px] font-semibold text-blue-700">${mIds.length} members · ${doneCount}/${mIds.length} tasks done</p>
              </div>
            </button>
          `;
        }).join('') || `<p class="text-center text-xs text-slate-400 py-8">No matching project group found.</p>`}
      </div>
    </div>
  `;
}


function renderMeet() {
  if (state.inRoom && state.activeMeetingCode) {
    const participants = [
      { initials: STUDENT.initials, name: `${STUDENT.shortName} (You)`, color: 'bg-blue-600' },
      { initials: 'SA', name: 'Syahril', color: 'bg-indigo-600' },
      { initials: 'MS', name: 'Syahmi', color: 'bg-emerald-600' },
      { initials: 'AQ', name: 'Aqil', color: 'bg-purple-600' }
    ];
    return `
      <div class="flex-1 flex flex-col bg-slate-900 text-white animate-fade-in">
        <div class="px-4 py-3 flex items-center justify-between border-b border-white/10">
          <div>
            <p class="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">Live Study Room${state.activeJoinTime ? ` · Joined ${escapeHtml(state.activeJoinTime)}` : ''}</p>
            <p class="text-sm font-bold">${escapeHtml(state.activeMeetingCode)}</p>
          </div>
          <button type="button" onclick="copyText('${state.activeMeetingCode}', 'Meeting code')" class="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20">Copy Code</button>
        </div>
        ${state.screenSharing ? `
          <div class="flex-1 p-4 flex flex-col gap-3">
            <div class="rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-emerald-200">
              <i data-lucide="monitor-up" class="h-4 w-4 shrink-0"></i>
              <span>You are sharing your screen</span>
            </div>
            <div class="flex-1 rounded-2xl bg-slate-800 border border-emerald-400/30 p-4 flex flex-col items-center justify-center text-center">
              <i data-lucide="smartphone" class="h-10 w-10 text-blue-300 mb-2"></i>
              <p class="text-sm font-bold text-white">You are presenting now...</p>
            </div>
            <div class="grid grid-cols-4 gap-2">
              ${participants.map(p => `
                <div class="rounded-xl bg-slate-800 border border-white/10 py-2 flex flex-col items-center">
                  <div class="flex h-8 w-8 items-center justify-center rounded-full ${p.color} text-[10px] font-bold">${p.initials}</div>
                  <p class="mt-1 text-[9px] text-slate-300 truncate max-w-full px-1">${p.name.split(' ')[0]}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : `
          <div class="flex-1 p-4 grid grid-cols-2 gap-3 content-center">
            ${participants.map(p => `
              <div class="aspect-[4/5] rounded-2xl bg-slate-800 border border-white/10 flex flex-col items-center justify-center relative">
                <div class="flex h-14 w-14 items-center justify-center rounded-full ${p.color} text-base font-bold shadow-lg">${p.initials}</div>
                <p class="mt-2.5 text-xs font-medium text-slate-200">${p.name}</p>
              </div>
            `).join('')}
          </div>
        `}
        <div class="px-5 py-5 bg-slate-950/70 flex items-center justify-center gap-3">
          <button type="button" id="btn-toggle-mic" class="flex h-11 w-11 items-center justify-center rounded-full transition ${state.micMuted ? 'bg-rose-600 text-white' : 'bg-white/15 text-white hover:bg-white/25'}" aria-label="Toggle microphone">
            <i data-lucide="${state.micMuted ? 'mic-off' : 'mic'}" class="h-5 w-5"></i>
          </button>
          <button type="button" id="btn-toggle-cam" class="flex h-11 w-11 items-center justify-center rounded-full transition ${state.camOff ? 'bg-rose-600 text-white' : 'bg-white/15 text-white hover:bg-white/25'}" aria-label="Toggle camera">
            <i data-lucide="${state.camOff ? 'video-off' : 'video'}" class="h-5 w-5"></i>
          </button>
          <button type="button" id="btn-toggle-screen" class="flex h-11 w-11 items-center justify-center rounded-full transition ${state.screenSharing ? 'bg-emerald-600 text-white' : 'bg-white/15 text-white hover:bg-white/25'}" aria-label="Toggle screen share">
            <i data-lucide="${state.screenSharing ? 'monitor-off' : 'monitor-up'}" class="h-5 w-5"></i>
          </button>
          <button type="button" id="btn-leave-room" class="flex h-11 px-4 items-center justify-center gap-1.5 rounded-full bg-rose-600 text-xs font-bold text-white hover:bg-rose-700 transition">
            <i data-lucide="phone-off" class="h-4 w-4"></i> Leave
          </button>
        </div>
      </div>
    `;
  }

  return `
    ${renderHeader('Video Meetings', '')}${renderOfflineBanner('meet')}
    <div class="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4 space-y-4 animate-fade-in">

      <!-- Host / Schedule Card (TC-07 & FDD 5.1) -->
      <div class="rounded-2xl bg-white p-4 shadow-sm border border-slate-200/80">
        <div class="flex items-center gap-3 mb-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1e3a8a]">
            <i data-lucide="video" class="h-5 w-5"></i>
          </div>
          <div>
            <h2 class="text-sm font-bold text-slate-900">Host a Study Session</h2>
            <p class="text-[11px] text-slate-500">Start immediately or schedule for later</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 mb-3">
          <button type="button" data-host-mode="instant" class="rounded-lg py-1.5 text-xs font-bold transition ${state.hostMode === 'instant' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-500'}">Instant</button>
          <button type="button" data-host-mode="schedule" class="rounded-lg py-1.5 text-xs font-bold transition ${state.hostMode === 'schedule' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-500'}">Schedule</button>
        </div>

        ${state.hostMode === 'instant' ? `
          <button type="button" id="btn-host-meet" class="w-full rounded-xl bg-[#1e3a8a] py-2.5 text-xs font-bold text-white hover:bg-blue-900 transition">
            Host Meeting &amp; Generate Code
          </button>
          ${state.generatedCode ? `
            <div class="mt-3 rounded-xl bg-blue-50 border border-blue-200 p-3 flex items-center justify-between gap-2 animate-fade-in">
              <div>
                <p class="text-[10px] font-semibold uppercase text-blue-700">Your Meeting Code</p>
                <p class="text-base font-extrabold tracking-wider text-[#1e3a8a]">${state.generatedCode}</p>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="copyText('${state.generatedCode}', 'Meeting code')" class="rounded-lg bg-white border border-blue-200 px-2.5 py-1.5 text-[11px] font-semibold text-blue-700 hover:bg-blue-50">
                  Copy
                </button>
                <button type="button" id="btn-enter-hosted" class="rounded-lg bg-[#1e3a8a] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-blue-900">
                  Enter
                </button>
              </div>
            </div>
          ` : ''}
        ` : `
          <form id="schedule-meet-form" class="space-y-2.5" novalidate>
            <div>
              <label class="block text-[11px] font-semibold text-slate-600 mb-1">Meeting Title</label>
              <input id="sched-title" type="text" value="${escapeHtml(state.schedTitle)}" placeholder="e.g. Sprint Review Call" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-slate-600 mb-1">Date &amp; Time</label>
              <input id="sched-datetime" type="datetime-local" value="${escapeHtml(state.schedDateTime)}" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
            </div>
            ${state.schedError ? `<p class="text-[11px] font-medium text-rose-600">${escapeHtml(state.schedError)}</p>` : ''}
            <button type="submit" class="w-full rounded-xl bg-[#1e3a8a] py-2.5 text-xs font-bold text-white hover:bg-blue-900 transition">
              Schedule &amp; Generate Code
            </button>
          </form>
        `}
      </div>

      <!-- Upcoming Scheduled Meetings -->
      ${state.scheduledMeetings.length ? `
        <div class="rounded-2xl bg-white p-4 shadow-sm border border-slate-200/80 space-y-2.5">
          <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Scheduled Meetings (${state.scheduledMeetings.length})</p>
          ${state.scheduledMeetings.map(sm => `
            <div class="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(sm.title)}</p>
                <p class="text-[10px] text-slate-500">${escapeHtml(sm.start.replace('T', ' '))} · <span class="font-bold text-[#1e3a8a]">${escapeHtml(sm.code)}</span></p>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="copyText('${sm.code}', 'Meeting code')" class="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-100">Copy</button>
                <button type="button" data-join-sched="${sm.code}" class="rounded-lg bg-[#1e3a8a] px-2 py-1 text-[10px] font-bold text-white hover:bg-blue-900">Join</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Join Card (TC-08, TC-09) -->
      <div class="rounded-2xl bg-white p-4 shadow-sm border border-slate-200/80">
        <h2 class="text-sm font-bold text-slate-900">Join with Meeting Code</h2>
        <p class="text-[11px] text-slate-500 mt-0.5">Demo valid code: <span class="font-semibold text-slate-700">SEC-2006</span>${state.generatedCode ? ` or <span class="font-semibold text-slate-700">${state.generatedCode}</span>` : ''}</p>
        <form id="join-meet-form" class="mt-3 space-y-2.5" novalidate>
          <input id="join-code-input" type="text" value="${escapeHtml(state.joinCodeInput)}" placeholder="Enter code (e.g. SEC-2006)"
            class="w-full rounded-xl border ${state.joinCodeError ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50'} px-3.5 py-2.5 text-sm font-semibold uppercase tracking-wide outline-none focus:border-blue-600 focus:bg-white" />
          ${state.joinCodeError ? `
            <div class="flex items-center gap-1.5 text-xs text-rose-600 font-medium">
              <i data-lucide="alert-circle" class="h-3.5 w-3.5"></i> ${escapeHtml(state.joinCodeError)}
            </div>
          ` : ''}
          <button type="submit" class="w-full rounded-xl border border-[#1e3a8a] bg-white py-2.5 text-xs font-bold text-[#1e3a8a] hover:bg-blue-50 transition">
            Join Session
          </button>
        </form>
      </div>

      ${state.meetingLogs.length ? `
        <div class="rounded-2xl bg-white p-4 shadow-sm border border-slate-200/80 space-y-2">
          <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Session Log</p>
          ${state.meetingLogs.map(log => `
            <div class="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
              <span class="font-bold text-[#1e3a8a]">${escapeHtml(log.code)}</span>
              <span class="text-slate-500">Joined ${escapeHtml(log.joinedAt)} · Left ${escapeHtml(log.leftAt)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
