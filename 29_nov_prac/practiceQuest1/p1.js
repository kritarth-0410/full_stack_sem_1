const profile = {
name: "Aarav Mehta",
role: "Frontend Developer",
bio: "Builds clean and accessible web interfaces.",
avatar: "https://example.com/aarav.png",
status: "Available for work"
};


let userName = document.querySelector('#name')
let role = document.querySelector('#role')
let bio = document.querySelector('#bio')
let stat = document.querySelector('#status')
let image = document.querySelector('#avatar')

userName.textContent = profile.name
userName.style.color = '#1D4ED8'
role.textContent = profile.role
role.style.fontWeight = 600
bio.textContent = profile.bio
bio.style.fontSize = '14px'
image.src = profile.avatar
stat.textContent = profile.status
stat.style.backgroundColor = '#DCFCE7'
stat.style.color = '#166534'
stat.style.padding = '5px 9px'
stat.style.borderRadius = '20px'