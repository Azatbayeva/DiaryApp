const wrap = document.getElementById('recentMemoryCard')
function getDiary() {
	return JSON.parse(localStorage.getItem('diary') || '[]')
}

function formatDate(dateStr) {
	if (!dateStr) return ''
	const d = new Date(dateStr)
	return d.toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: '2-digit',
	})
}

function renderRecent() {
	const data = getDiary()
	if (!data.length) {
		wrap.innerHTML = `<p class="empty">No memories yet</p>`
		return
	}
	const latest = [...data].sort((a, b) => b.id - a.id)[0]
	wrap.innerHTML = `
    <div class="recent-card">
      <div class="recent-card__top">
        <div class="recent-card__emoji">${latest.emoji || '🙂'}</div>
        <button class="recent-card__menu">⋮</button>
      </div>
      <div class="recent-card__date">
        <span class="dot"></span>
        ${formatDate(latest.date)}
      </div>
      <h4 class="recent-card__title">${latest.headline}</h4>
      <p class="recent-card__text">${latest.content}</p>
    </div>
  `
}

document.addEventListener('DOMContentLoaded', renderRecent)
