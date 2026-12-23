// ---------- Helpers ----------
function similarityScore(query, fields) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  let best = 0;
  for (const raw of fields) {
    const t = String(raw || '').toLowerCase();
    if (!t) continue;
    if (t === q) { best = Math.max(best, 1000); continue; }
    if (t.startsWith(q)) { best = Math.max(best, 800 - (t.length - q.length)); continue; }
    const words = t.split(/\s+/);
    if (words.some(w => w.startsWith(q))) { best = Math.max(best, 650 - t.indexOf(q)); continue; }
    const idx = t.indexOf(q);
    if (idx !== -1) { best = Math.max(best, 500 - idx); continue; }
    // Subsequence / fuzzy fallback
    let qi = 0, streak = 0, bonus = 0;
    for (let i = 0; i < t.length && qi < q.length; i++) {
      if (t[i] === q[qi]) { qi++; streak++; bonus += streak * 5; } else { streak = 0; }
    }
    if (qi === q.length) {
      best = Math.max(best, 200 + bonus - (t.length - q.length));
    } else {
      // Simple character-overlap ratio so even slight typos surface at top
      const qSet = new Set(q);
      let hits = 0;
      qSet.forEach(ch => { if (t.includes(ch)) hits++; });
      const ratio = hits / qSet.size;
      if (ratio >= 0.6) best = Math.max(best, Math.round(ratio * 100));
    }
  }
  return best;
}

function rankByQuery(items, query, getFields) {
  const q = query.trim();
  if (!q) return items;
  return items
    .map((item, idx) => ({ item, idx, score: similarityScore(q, getFields(item)) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .map(x => x.item);
}

function getUnreadCount(items) {
  return (items || []).filter(m => !m.self && m.unread === true).length;
}

function subjectMemberCount(sub) {
  return getMemberListForSubject(sub).length;
}

function getMemberListForSubject(sub) {
  const ids = sub.memberIds || [STUDENT.matric, '24001353', '24002104', '24002318'];
  return ids.map(id => {
    if (id === STUDENT.matric) return { initials: STUDENT.initials, name: `${STUDENT.name} (You)`, matric: id };
    const found = CLASSMATES.find(c => c.matric === id);
    return { initials: found ? found.initials : 'FS', name: found ? found.name : id, matric: id };
  });
}

function getMemberListForGroup(grp) {
  const ids = grp.members || [STUDENT.matric];
  return ids.map(id => {
    if (id === STUDENT.matric) return { initials: STUDENT.initials, name: `${STUDENT.name} (You)`, matric: id };
    const found = CLASSMATES.find(c => c.matric === id);
    return { initials: found ? found.initials : 'FS', name: found ? found.name : id, matric: id };
  });
}

function collectSharedMedia(baseItems, messages) {
  const items = [...(baseItems || [])];
  (messages || []).forEach(m => {
    if (m.attachment) {
      const label = m.attachment.label || 'Shared item';
      const lower = label.toLowerCase();
      const type = /\.(png|jpe?g|gif|webp|mp4|mov)$/.test(lower) ? 'media'
        : /\.(pdf|docx?|pptx?|xlsx?|csv|txt)$/.test(lower) ? 'doc'
        : 'link';
      items.push({ type, title: label, url: m.attachment.url || '#' });
    }
  });
  return items;
}


function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`${label} copied`)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(`${label} copied`); } catch (e) { showToast(`Code: ${text}`); }
  document.body.removeChild(ta);
}

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  const content = document.getElementById('modal-content');
  content.innerHTML = html;
  backdrop.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

function showReminder() {
  document.getElementById('reminder-banner').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function hideReminder() {
  document.getElementById('reminder-banner').classList.add('hidden');
}

function updateStatusBar() {
  const pill = document.getElementById('status-network-pill');
  if (state.offlineMode) {
    pill.className = 'inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-2 py-0.5 text-[10px] text-amber-200';
    pill.innerHTML = '<i data-lucide="wifi-off" class="h-3 w-3"></i> Offline';
  } else {
    pill.className = 'inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-white/95';
    pill.innerHTML = '<i data-lucide="wifi" class="h-3 w-3"></i> Online';
  }
}
