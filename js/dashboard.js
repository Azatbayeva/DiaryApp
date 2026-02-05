const searchInput = document.getElementById('searchInput')
const monthLabel = document.getElementById('monthLabel')
const calendarGrid = document.getElementById('calendarGrid')
const memoriesList = document.getElementById('memoriesList')

function getDiary() {
	return JSON.parse(localStorage.getItem('diary') || '[]')
}

function formatDateBadge(dateStr) {
	if (!dateStr) return ''
	const d = new Date(dateStr)
	return d.toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: '2-digit',
	})
}

function monthName(d) {
	return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

let state = {
	viewDate: new Date(2020, 6, 1),
	selectedDay: null,
	search: '',
}

function pad(n) {
	return String(n).padStart(2, '0')
}

function toISODate(y, m, day) {
	return `${y}-${pad(m + 1)}-${pad(day)}`
}

function renderCalendar() {
	const y = state.viewDate.getFullYear()
	const m = state.viewDate.getMonth()
	monthLabel.textContent = monthName(state.viewDate)

	const first = new Date(y, m, 1)
	const last = new Date(y, m + 1, 0)
	const daysInMonth = last.getDate()

	const startIdx = first.getDay()

	calendarGrid.innerHTML = ''

	for (let i = 0; i < startIdx; i++) {
		const cell = document.createElement('div')
		cell.className = 'cal__day cal__day--muted'
		cell.textContent = ''
		calendarGrid.appendChild(cell)
	}

	for (let day = 1; day <= daysInMonth; day++) {
		const iso = toISODate(y, m, day)

		const cell = document.createElement('button')
		cell.type = 'button'
		cell.className = 'cal__day'
		cell.textContent = day

		if (state.selectedDay === iso) {
			cell.classList.add('cal__day--active')
		}

		cell.addEventListener('click', () => {
			state.selectedDay = state.selectedDay === iso ? null : iso
			renderCalendar()
			renderMemories()
		})

		calendarGrid.appendChild(cell)
	}
}

function buildCard(item) {
	return `
		<div class="memory">
			<div class="memory__top">
				<div class="memory__left">
					<div class="memory__emoji">${item.emoji || '🙂'}</div>
					<div class="memory__badge">
						<span class="memory__dot"></span>
						${formatDateBadge(item.date)}
					</div>
				</div>

				<button class="memory__menu" aria-label="menu">⋮</button>
			</div>

			<div class="memory__title">${item.headline}</div>
			<div class="memory__text">${item.content}</div>
		</div>
	`
}

function renderMemories() {
	const data = getDiary()

	const q = state.search.trim().toLowerCase()

	let filtered = data

	if (state.selectedDay) {
		filtered = filtered.filter(x => x.date === state.selectedDay)
	}

	if (q) {
		filtered = filtered.filter(x => {
			const h = (x.headline || '').toLowerCase()
			const c = (x.content || '').toLowerCase()
			return h.includes(q) || c.includes(q)
		})
	}

	filtered = [...filtered].sort((a, b) => b.id - a.id)

	if (!filtered.length) {
		memoriesList.innerHTML = `<p style="font-size:12px;color:#8a8a8a;text-align:center;">No results</p>`
		return
	}

	memoriesList.innerHTML = filtered.map(buildCard).join('')
}

document.getElementById('prevMonth').addEventListener('click', () => {
	state.viewDate = new Date(
		state.viewDate.getFullYear(),
		state.viewDate.getMonth() - 1,
		1,
	)
	renderCalendar()
})

document.getElementById('nextMonth').addEventListener('click', () => {
	state.viewDate = new Date(
		state.viewDate.getFullYear(),
		state.viewDate.getMonth() + 1,
		1,
	)
	renderCalendar()
})

searchInput.addEventListener('input', e => {
	state.search = e.target.value
	renderMemories()
})

document.addEventListener('DOMContentLoaded', () => {
	renderCalendar()
	renderMemories()
})
