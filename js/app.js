const emojis = [
	{ icon: '😞', color: '#ffb3b3' },
	{ icon: '😕', color: '#ffe680' },
	{ icon: '😐', color: '#ffff66' },
	{ icon: '😊', color: '#99ffff' },
	{ icon: '😁', color: '#66ff99' },
]
let selectedEmoji = null
const row = document.getElementById('emojiRow')
emojis.forEach(e => {
	const div = document.createElement('div')
	div.className = 'emoji'
	div.style.background = e.color
	div.textContent = e.icon
	div.onclick = () => {
		document
			.querySelectorAll('.emoji')
			.forEach(i => i.classList.remove('active'))
		div.classList.add('active')
		selectedEmoji = e
	}
	row.appendChild(div)
})

function saveMemory() {
	const date = document.getElementById('memoryDate').value
	const headline = document.getElementById('headline').value
	const description = document.getElementById('description').value

	if (!date || !headline || !description || !selectedEmoji) {
		alert('Please fill in all fields!')
		return
	}
	const data = JSON.parse(localStorage.getItem('diary') || '[]')
	data.push({
		id: Date.now(),
		date,
		headline,
		content: description,
		emoji: selectedEmoji.icon,
		emojiColor: selectedEmoji.color,
	})
	localStorage.setItem('diary', JSON.stringify(data))
	alert('Saved!')
	document.getElementById('headline').value = ''
	document.getElementById('description').value = ''
	document.getElementById('memoryDate').value = ''
	selectedEmoji = null
	document.querySelectorAll('.emoji').forEach(i => i.classList.remove('active'))
}
