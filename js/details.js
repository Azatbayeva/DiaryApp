const detailsCard = document.getElementById('detailsCard')
const topDate = document.getElementById('topDate')
const shareTopBtn = document.getElementById('shareTopBtn')
function getDiary() {
	return JSON.parse(localStorage.getItem('diary') || '[]')
}
function setDiary(arr) {
	localStorage.setItem('diary', JSON.stringify(arr))
}

function formatDateTop(dateStr) {
	if (!dateStr) return ''
	const d = new Date(dateStr)
	return d.toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	})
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

function getIdFromUrl() {
	const params = new URLSearchParams(location.search)
	return params.get('id')
}
function findMemory(id) {
	const data = getDiary()
	return data.find(x => String(x.id) === String(id))
}
function render(memory) {
	if (!memory) {
		detailsCard.innerHTML = `<p style="color:#888;font-size:13px;">Memory not found</p>`
		return
	}

	topDate.textContent = formatDateTop(memory.date)
	detailsCard.innerHTML = `
		<div class="memory">
			<div class="memory__top">
				<div class="memory__left">
					<div class="memory__emoji">${memory.emoji || '🙂'}</div>
					<div class="memory__badge" style="background:${memory.emojiColor || '#00c2ff'}">
						<span class="memory__dot"></span>
						${formatDateBadge(memory.date)}
					</div>
				</div>

				<div class="menuWrap">
					<button class="memory__menu" id="menuBtn" aria-label="menu">⋮</button>

					<div class="menu" id="menu">
						<button class="menu__item" id="editBtn">✎ Edit</button>
						<button class="menu__item" id="shareBtn">⤴ Share</button>
						<button class="menu__item menu__danger" id="deleteBtn">🗑 Delete</button>
					</div>
				</div>
			</div>

			<div class="memory__title">${memory.headline}</div>
			<div class="memory__text memory__text--full">${memory.content}</div>
		</div>
	`
	const menuBtn = document.getElementById('menuBtn')
	const menu = document.getElementById('menu')

	menuBtn.addEventListener('click', e => {
		e.stopPropagation()
		menu.classList.toggle('open')
	})

	document.addEventListener('click', () => menu.classList.remove('open'))
	document.getElementById('editBtn').addEventListener('click', () => {
		location.href = `./add-memory.html?mode=edit&id=${memory.id}`
	})
	document.getElementById('deleteBtn').addEventListener('click', () => {
		const ok = confirm('Delete this memory?')
		if (!ok) return
		const data = getDiary().filter(x => String(x.id) !== String(memory.id))
		setDiary(data)
		location.href = './dashboard.html'
	})

	const doShare = async () => {
		const text = `${memory.headline}\n${formatDateTop(memory.date)}\n\n${
			memory.content
		}`
		try {
			if (navigator.share) {
				await navigator.share({ title: memory.headline, text })
			} else if (navigator.clipboard) {
				await navigator.clipboard.writeText(text)
				alert('Copied to clipboard ')
			} else {
				alert(text)
			}
		} catch (err) {}
	}
	document.getElementById('shareBtn').addEventListener('click', doShare)
	shareTopBtn.addEventListener('click', doShare)
}

document.addEventListener('DOMContentLoaded', () => {
	const id = getIdFromUrl()
	const memory = findMemory(id)
	render(memory)
})
