const loginForm = document.getElementById('login-form')
if (loginForm) {
	loginForm.addEventListener('submit', function (e) {
		e.preventDefault()
		const email = document.getElementById('login-email').value.trim()
		const password = document.getElementById('login-password').value.trim()
		if (!email || !password) {
			alert('Please enter both email and password')
			return
		}
		const users = JSON.parse(localStorage.getItem('users')) || []
		const validUser = users.find(
			user => user.email === email && user.password === password
		)
		if (validUser) {
			alert('Login Successful!')
			localStorage.setItem('currentUser', JSON.stringify(validUser))
			window.location.href = 'index.html'
		} else {
			alert('Incorrect email or password')
		}
	})
}
