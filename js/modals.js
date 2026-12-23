// ---------- Modals ----------
function openGroupDetailsModal({ name, subtitle, members, mediaItems }, activeTab = 'members') {
  const iconForType = t => t === 'media' ? 'image' : t === 'doc' ? 'file-text' : 'link-2';
  const labelForType = t => t === 'media' ? 'Media' : t === 'doc' ? 'Document' : 'Link';

  const mediaHtml = mediaItems.length ? mediaItems.map(item => `
    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5 hover:border-blue-300 transition">
      <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#1e3a8a]">
        <i data-lucide="${iconForType(item.type)}" class="h-4 w-4"></i>
      </div>
      <div class="min-w-0 flex-1">
        <p class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(item.title)}</p>
        <p class="text-[10px] text-slate-500">${labelForType(item.type)}</p>
      </div>
      <i data-lucide="external-link" class="h-3.5 w-3.5 shrink-0 text-slate-400"></i>
    </a>
  `).join('') : `<p class="text-center text-xs text-slate-400 py-6">No media, links, or docs shared yet.</p>`;

  const membersHtml = members.map(m => `
    <div class="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2">
      <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e3a8a] text-[10px] font-bold text-white">${escapeHtml(m.initials)}</div>
      <div class="min-w-0 flex-1">
        <p class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(m.name)}</p>
        <p class="text-[11px] text-slate-500 truncate">${escapeHtml(m.matric)}</p>
      </div>
    </div>
  `).join('');

  openModal(`
    <div class="flex items-start justify-between gap-2 mb-3">
      <div class="min-w-0">
        <h3 class="text-base font-bold text-slate-900 truncate">${escapeHtml(name)}</h3>
        <p class="text-[11px] text-slate-500 truncate">${escapeHtml(subtitle)}</p>
      </div>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 shrink-0">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <div class="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 mb-3">
      <button type="button" data-details-tab="members" class="rounded-lg py-1.5 text-xs font-bold transition ${activeTab === 'members' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-500 hover:text-slate-700'}">
        Members (${members.length})
      </button>
      <button type="button" data-details-tab="media" class="rounded-lg py-1.5 text-xs font-bold transition ${activeTab === 'media' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-500 hover:text-slate-700'}">
        Media &amp; Docs (${mediaItems.length})
      </button>
    </div>
    <div class="max-h-64 overflow-y-auto no-scrollbar space-y-2">
      ${activeTab === 'members' ? membersHtml : mediaHtml}
    </div>
  `);

  document.querySelectorAll('[data-details-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      openGroupDetailsModal({ name, subtitle, members, mediaItems }, btn.dataset.detailsTab);
    });
  });
}


// ---------- Profile Modal (TC-11 Logout) ----------
function openProfileModal() {
  openModal(`
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-base font-bold text-slate-900">Student Profile</h3>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <div class="flex items-center gap-3 rounded-xl bg-slate-50 p-3 border border-slate-100 mb-4">
      <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1e3a8a] text-sm font-bold text-white">${STUDENT.initials}</div>
      <div class="min-w-0">
        <p class="text-sm font-bold text-slate-900 truncate">${escapeHtml(STUDENT.name)}</p>
        <p class="text-xs text-slate-500">Computer System &amp; Networking</p>
        <p class="text-[11px] text-blue-700 truncate">${escapeHtml(STUDENT.email)}</p>
      </div>
    </div>
    <div class="space-y-2 text-xs mb-5">
      <div class="flex items-center justify-between rounded-xl bg-white border border-slate-200 px-3 py-2.5">
        <span class="text-slate-600">Offline Timetable Cache</span>
        <span class="font-semibold text-emerald-600 inline-flex items-center gap-1"><i data-lucide="check-circle-2" class="h-3.5 w-3.5"></i> Saved</span>
      </div>
      <div class="flex items-center justify-between rounded-xl bg-white border border-slate-200 px-3 py-2.5">
        <span class="text-slate-600">UM MAYA Sync Status</span>
        <span class="font-semibold ${state.offlineMode ? 'text-amber-600' : 'text-blue-700'}">${state.offlineMode ? 'Offline Mode' : 'Up to date'}</span>
      </div>
    </div>
    <button type="button" onclick="handleLogout()" class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 transition">
      <i data-lucide="log-out" class="h-4 w-4"></i> Log Out
    </button>
  `);
}

function handleLogout() {
  closeModal();
  hideReminder();
  state.isLoggedIn = false;
  state.activeTab = 'timetable';
  state.selectedSubjectId = null;
  state.selectedGroupId = null;
  state.inRoom = false;
  state.screenSharing = false;
  state.loginPassword = '';
  state.loginError = '';
  try { localStorage.removeItem('sec_saved_user'); } catch (e) {}
  render();
  showToast('Logged out safely');
}


function openClassDetail(classId) {
  let found = null;
  Object.values(TIMETABLE_DATA).forEach(list => list.forEach(c => { if (c.id === classId) found = c; }));
  if (!found) return;
  openModal(`
    <div class="flex items-start justify-between gap-2 mb-3">
      <div>
        <span class="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#1e3a8a]">${found.code} · ${found.occ} · ${found.type}</span>
        <h3 class="mt-1.5 text-base font-bold text-slate-900 leading-snug">${escapeHtml(found.name)}</h3>
      </div>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <div class="space-y-2.5 text-xs">
      <div class="rounded-xl bg-slate-50 p-3 border border-slate-100 space-y-1.5">
        <p class="flex items-center gap-2 text-slate-700"><i data-lucide="clock" class="h-3.5 w-3.5 text-blue-700"></i> <strong>Time:</strong> ${escapeHtml(found.time)}</p>
        <p class="flex items-center gap-2 text-slate-700"><i data-lucide="map-pin" class="h-3.5 w-3.5 text-blue-700"></i> <strong>Venue:</strong> ${escapeHtml(found.venue)}</p>
        <p class="flex items-center gap-2 text-slate-700"><i data-lucide="radio" class="h-3.5 w-3.5 text-blue-700"></i> <strong>Mode:</strong> ${escapeHtml(found.mode)}</p>
      </div>
      <div class="rounded-xl bg-blue-50/70 p-3 border border-blue-100">
        <p class="text-[11px] font-semibold uppercase tracking-wide text-blue-700 mb-1">Lecturer</p>
        <p class="text-sm font-bold text-slate-900">${escapeHtml(found.lecturer)}</p>
        <div class="mt-1.5 flex items-center justify-between gap-2">
          <span class="text-xs text-blue-800 truncate">${escapeHtml(found.email)}</span>
          <button type="button" onclick="copyText('${found.email}', 'Lecturer email')" class="shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700 border border-blue-200 hover:bg-blue-50">
            Copy
          </button>
        </div>
      </div>
    </div>
    <div class="mt-4 flex flex-col gap-2">
      ${(() => {
        const match = state.subjects.find(s => s.code === found.code && s.occ === found.occ);
        return match ? `<button type="button" id="btn-open-class-subject" class="w-full rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-xs font-bold text-[#1e3a8a] hover:bg-blue-100 transition inline-flex items-center justify-center gap-1.5"><i data-lucide="messages-square" class="h-3.5 w-3.5"></i> Open Subject Community</button>` : '';
      })()}
      <button type="button" onclick="closeModal()" class="w-full rounded-xl bg-[#1e3a8a] py-2.5 text-xs font-bold text-white hover:bg-blue-900">
        Back to Timetable
      </button>
    </div>
  `);
  const goSubBtn = document.getElementById('btn-open-class-subject');
  if (goSubBtn) {
    goSubBtn.addEventListener('click', () => {
      const match = state.subjects.find(s => s.code === found.code && s.occ === found.occ);
      if (!match) return;
      if (match.status === 'Joined' && match.posts) {
        match.posts.forEach(p => { if (!p.self) p.unread = false; });
      }
      closeModal();
      state.activeTab = 'subject';
      state.selectedSubjectId = match.id;
      render();
    });
  }
}


function openNewGroupModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-base font-bold text-slate-900">Create Project Group</h3>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <form id="new-group-form" class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Group Name</label>
        <input id="new-group-name" type="text" placeholder="e.g. WIA2006 Presentation Team" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" required />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Course</label>
        <select id="new-group-tag" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white">
          <option value="WIA2006">WIA2006</option>
          <option value="WIA2008">WIA2008</option>
          <option value="WIA2003">WIA2003</option>
          <option value="WIX2002">WIX2002</option>
          <option value="WIA2009">WIA2009</option>
          <option value="WIA2001">WIA2001</option>
          <option value="GIG1013">GIG1013</option>
          <option value="General Project">General Project</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">First Task / Notice (optional)</label>
        <input id="new-group-task" type="text" placeholder="e.g. First draft due Friday" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1.5">Add People (FCSIT Classmates)</label>
        <div class="max-h-36 overflow-y-auto no-scrollbar space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2">
          ${CLASSMATES.map(c => `
            <label class="flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-2 border border-slate-100 cursor-pointer hover:border-blue-300 transition">
              <input type="checkbox" name="group-member" value="${c.matric}" class="h-3.5 w-3.5 rounded accent-[#1e3a8a]" />
              <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-[#1e3a8a]">${c.initials}</div>
              <div class="min-w-0 flex-1">
                <p class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(c.name)}</p>
                <p class="text-[10px] text-slate-500 truncate">${escapeHtml(c.matric)}</p>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="flex gap-2 pt-1">
        <button type="button" onclick="closeModal()" class="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="submit" class="flex-1 rounded-xl bg-[#1e3a8a] py-2.5 text-xs font-bold text-white hover:bg-blue-900">Create Group</button>
      </div>
    </form>
  `);
}

function openGroupMembersModal(groupId) {
  const grp = state.groups.find(g => g.id === groupId);
  if (!grp) return;
  if (!grp.memberTasks) grp.memberTasks = {};
  const memberIds = grp.members || [STUDENT.matric];
  const available = CLASSMATES.filter(c => !memberIds.includes(c.matric));
  const statusBadge = st => st === 'Done'
    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
    : st === 'In Progress'
    ? 'bg-amber-100 text-amber-800 border-amber-200'
    : 'bg-slate-100 text-slate-600 border-slate-200';
  const nextStatus = st => st === 'To Do' ? 'In Progress' : st === 'In Progress' ? 'Done' : 'To Do';

  const currentList = memberIds.map(id => {
    const meta = grp.memberTasks[id] || {
      role: id === STUDENT.matric ? 'Group Creator' : ((CLASSMATES.find(c => c.matric === id) || {}).role || 'Member'),
      task: 'No task assigned yet',
      status: 'To Do'
    };
    if (id === STUDENT.matric) return { initials: STUDENT.initials, name: `${STUDENT.shortName} (You)`, matric: id, ...meta };
    const found = CLASSMATES.find(c => c.matric === id);
    return { initials: found ? found.initials : 'FS', name: found ? found.short : id, matric: id, ...meta };
  });

  openModal(`
    <div class="flex items-center justify-between mb-3">
      <div>
        <h3 class="text-base font-bold text-slate-900">Members &amp; Tasks (${currentList.length})</h3>
        <p class="text-[11px] text-slate-500 truncate">Tap any status badge to update task progress</p>
      </div>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <div class="space-y-2 mb-3">
      ${currentList.map(m => `
        <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 space-y-1.5">
          <div class="flex items-center gap-2.5">
            <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1e3a8a] text-[10px] font-bold text-white">${m.initials}</div>
            <div class="min-w-0 flex-1">
              <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(m.name)}</p>
              <p class="text-[10px] text-slate-500 truncate">${escapeHtml(m.role)}</p>
            </div>
            <button type="button" data-cycle-task="${m.matric}" class="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold transition ${statusBadge(m.status)}">
              ${escapeHtml(m.status)}
            </button>
          </div>
          <div class="flex items-center gap-1.5">
            <input type="text" data-task-input="${m.matric}" value="${escapeHtml(m.task === 'No task assigned yet' ? '' : m.task)}" placeholder="Assign task..." class="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] outline-none focus:border-blue-600" />
            <button type="button" data-save-task="${m.matric}" class="rounded-lg bg-[#1e3a8a] px-2 py-1 text-[10px] font-bold text-white hover:bg-blue-900">Save</button>
          </div>
        </div>
      `).join('')}
    </div>
    ${available.length ? `
      <p class="text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1.5">Add More Classmates</p>
      <div class="space-y-1.5">
        ${available.map(c => `
          <div class="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 px-3 py-2">
            <div class="min-w-0">
              <p class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(c.name)}</p>
              <p class="text-[10px] text-slate-500 truncate">${escapeHtml(c.role)}</p>
            </div>
            <button type="button" data-add-member="${c.matric}" class="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#1e3a8a] hover:bg-blue-100">+ Add</button>
          </div>
        `).join('')}
      </div>
    ` : `<p class="text-center text-[11px] text-slate-400">All classmates are already in this group.</p>`}
  `);

  document.querySelectorAll('[data-cycle-task]').forEach(btn => {
    btn.addEventListener('click', () => {
      const matric = btn.dataset.cycleTask;
      if (!grp.memberTasks[matric]) grp.memberTasks[matric] = { role: 'Member', task: 'Assigned task', status: 'To Do' };
      const updated = nextStatus(grp.memberTasks[matric].status);
      grp.memberTasks[matric].status = updated;
      const who = matric === STUDENT.matric ? STUDENT.shortName : ((CLASSMATES.find(c => c.matric === matric) || {}).short || matric);
      grp.messages.push({ id: 'm' + Date.now(), sender: 'Task Update', time: 'Just now', text: `${who}'s task "${grp.memberTasks[matric].task}" marked as ${updated}.`, self: false });
      openGroupMembersModal(groupId);
      render();
      showToast(`Task marked ${updated}`);
    });
  });

  document.querySelectorAll('[data-save-task]').forEach(btn => {
    btn.addEventListener('click', () => {
      const matric = btn.dataset.saveTask;
      const inp = document.querySelector(`[data-task-input="${matric}"]`);
      const val = inp ? inp.value.trim() : '';
      if (!val) return;
      if (!grp.memberTasks[matric]) {
        const cm = CLASSMATES.find(c => c.matric === matric);
        grp.memberTasks[matric] = { role: matric === STUDENT.matric ? 'Group Creator' : (cm ? cm.role : 'Member'), task: val, status: 'To Do' };
      } else {
        grp.memberTasks[matric].task = val;
      }
      const who = matric === STUDENT.matric ? STUDENT.shortName : ((CLASSMATES.find(c => c.matric === matric) || {}).short || matric);
      grp.messages.push({ id: 'm' + Date.now(), sender: 'Task Update', time: 'Just now', text: `Assigned "${val}" to ${who}.`, self: false });
      openGroupMembersModal(groupId);
      render();
      showToast('Task saved');
    });
  });

  document.querySelectorAll('[data-add-member]').forEach(btn => {
    btn.addEventListener('click', () => {
      const matric = btn.dataset.addMember;
      if (!grp.members) grp.members = [STUDENT.matric];
      if (!grp.members.includes(matric)) {
        grp.members.push(matric);
        const cm = CLASSMATES.find(c => c.matric === matric);
        grp.memberTasks[matric] = { role: cm ? cm.role : 'Member', task: 'No task assigned yet', status: 'To Do' };
        grp.messages.push({ id: 'm' + Date.now(), sender: 'System', time: 'Just now', text: `${cm ? cm.short : matric} was added to the group.`, self: false });
        openGroupMembersModal(groupId);
        render();
        showToast(`${cm ? cm.short : 'Member'} added to group`);
      }
    });
  });
}

function openEditMessageModal(currentText, onSave) {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-base font-bold text-slate-900">Edit Message</h3>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <form id="edit-msg-form" class="space-y-3">
      <textarea id="edit-msg-input" rows="3" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white resize-none" required>${escapeHtml(currentText)}</textarea>
      <div class="flex gap-2">
        <button type="button" onclick="closeModal()" class="flex-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="submit" class="flex-1 rounded-xl bg-[#1e3a8a] py-2 text-xs font-bold text-white hover:bg-blue-900">Save</button>
      </div>
    </form>
  `);
  const form = document.getElementById('edit-msg-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const val = document.getElementById('edit-msg-input').value.trim();
      if (!val) return;
      closeModal();
      onSave(val);
    });
  }
}

function openAttachModal(targetId, targetType = 'group') {
  const target = targetType === 'subject'
    ? state.subjects.find(s => s.id === targetId)
    : state.groups.find(g => g.id === targetId);
  if (!target) return;
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-base font-bold text-slate-900">Upload File or Share Link</h3>
      <button type="button" onclick="closeModal()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
        <i data-lucide="x" class="h-4 w-4"></i>
      </button>
    </div>
    <form id="attach-form" class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Upload File (PDF, Doc, Image, Slides)</label>
        <input id="attach-file" type="file" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1e3a8a] file:px-2.5 file:py-1 file:text-[11px] file:font-semibold file:text-white" />
      </div>
      <div class="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
        <span class="h-px flex-1 bg-slate-200"></span>
        <span>OR SHARE A LINK</span>
        <span class="h-px flex-1 bg-slate-200"></span>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Title (optional for file)</label>
        <input id="attach-label" type="text" placeholder="e.g. Lab_Notes_Week9.pdf" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">URL (Google Drive / Figma / Docs)</label>
        <input id="attach-url" type="url" placeholder="https://drive.google.com/..." class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-600 focus:bg-white" />
      </div>
      <p id="attach-error" class="hidden text-[11px] font-medium text-rose-600"></p>
      <div class="flex gap-2 pt-1">
        <button type="button" onclick="closeModal()" class="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="submit" class="flex-1 rounded-xl bg-[#1e3a8a] py-2.5 text-xs font-bold text-white hover:bg-blue-900">Share</button>
      </div>
    </form>
  `);
  const fileInp = document.getElementById('attach-file');
  const labelInp = document.getElementById('attach-label');
  if (fileInp && labelInp) {
    fileInp.addEventListener('change', () => {
      if (fileInp.files && fileInp.files[0] && !labelInp.value.trim()) {
        labelInp.value = fileInp.files[0].name;
      }
    });
  }
  const form = document.getElementById('attach-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const file = fileInp && fileInp.files ? fileInp.files[0] : null;
      const label = labelInp.value.trim();
      const url = document.getElementById('attach-url').value.trim();
      const errEl = document.getElementById('attach-error');
      if (!file && (!label || !url)) {
        if (errEl) {
          errEl.textContent = 'Please select a file or enter both a title and URL.';
          errEl.classList.remove('hidden');
        }
        return;
      }
      const finalLabel = label || (file ? file.name : 'Shared item');
      const finalUrl = file ? URL.createObjectURL(file) : url;
      const msgText = file ? 'Shared a file:' : 'Shared a link:';
      if (targetType === 'subject') {
        target.posts.push({
          id: 'p' + Date.now(), author: STUDENT.shortName, time: 'Just now',
          text: msgText, attachment: { label: finalLabel, url: finalUrl },
          self: true, pinned: false, unread: false, failed: state.offlineMode
        });
      } else {
        target.messages.push({
          id: 'm' + Date.now(), sender: STUDENT.shortName, time: 'Just now',
          text: msgText, attachment: { label: finalLabel, url: finalUrl },
          self: true, pinned: false, unread: false, failed: state.offlineMode
        });
      }
      closeModal();
      render();
      const sc = document.getElementById(targetType === 'subject' ? 'subject-chat-scroll' : 'group-chat-scroll');
      if (sc) sc.scrollTop = sc.scrollHeight;
      showToast(file ? 'File uploaded' : 'Attachment shared');
    });
  }
}
