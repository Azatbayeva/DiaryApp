const registerForm = document.getElementById('register-form')
if (registerForm) {
	registerForm.addEventListener('submit', function (e) {
		e.preventDefault()
		const email = document.getElementById('reg-email').value
		const password = document.getElementById('reg-password').value

		if (password.length < 6) {
			alert('Password must be at least 6 characters')
			return
		}

		const users = JSON.parse(localStorage.getItem('users')) || []

		const existingUser = users.find(user => user.email === email)
		if (existingUser) {
			alert('This email is already registered!')
			return
		}

		users.push({ email, password })
		localStorage.setItem('users', JSON.stringify(users))

		alert('Registration successful! You can now login.')
		window.location.href = 'index.html'
	})
}
