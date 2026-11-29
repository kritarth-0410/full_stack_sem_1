const notice = {
 title: "Today's reminders",
 items: ["Submit the lab record", "Revise DOM selectors", "Attend the 4 PM meeting"],
 footer: "3 tasks pending"
};

// console.log('hello')
let title = document.querySelector('#notice-title')
let item = document.querySelector('#notice-content')
let footer = document.querySelector('#notice-footer')
item.innerHTML = `<ul><li>${notice.items[0]}</li><li>${notice.items[1]}</li><li>${notice.items[2]}</li></ul>`
title.textContent = notice.title
title.style.color = '#0F172A'
footer.style.color = '#64748B'
footer.style.fontSize = '12px'
footer.textContent = notice.footer