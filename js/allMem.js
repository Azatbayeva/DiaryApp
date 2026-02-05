const list = document.getElementById('memoriesList')
const searchInput = document.getElementById('searchInput')

let memories = JSON.parse(localStorage.getItem('diary')) || []

function renderMemories(filter = '') {
	list.innerHTML = ''

	const filtered = memories.filter(
		m =>
			m.headline.toLowerCase().includes(filter.toLowerCase()) ||
			m.content.toLowerCase().includes(filter.toLowerCase())
	)

	if (filtered.length === 0) {
		list.innerHTML = `<p>No memories found.</p>`
		return
	}

	filtered.forEach(m => {
		list.innerHTML += `
		<div class="memory-card">
			<div class="card-header">
				<div class="left">
					<div class="emoji" style="background:${m.emojiColor}">${m.emoji}</div>
					<span class="date">${m.date}</span>
				</div>
				<img src="./assests/more.svg" class="more-btn">
			</div>

			<h4 class="headline">${m.headline}</h4>
			<p class="content">${m.content.substring(0, 90)}...</p>
		</div>
		`
	})
}

renderMemories()

searchInput.addEventListener('input', e => {
	renderMemories(e.target.value)
})
