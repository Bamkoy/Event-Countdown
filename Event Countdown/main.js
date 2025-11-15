 // Create stars
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = Math.random() * 3 + 'px';
    star.style.height = star.style.width;
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);  
}

let targetDate = new Date('2026-01-01T00:00:00').getTime();

function updateCountdown(){
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('countdown').style.display = 'none';
        document.getElementById('message').textContent = 'The Event Has Arrived!';
        return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60 )) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) /1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function openModal() {
    document.getElementById('modal').style.display = 'block';
    document.getElementById('titleInput').value = document.getElementById('eventTitle').textContent;
    const date = new Date(targetDate);
    const dateString = date.toISOString().slice(0, 16);
    document.getElementById('dateInput').value = dateString;
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function saveEvent() {
    const title = document.getElementById('titleInput').value;
    const dateInput = document.getElementById('dateInput').value;

    if (title && dateInput) {
        document.getElementById('eventTitle').textContent = title;
        targetDate = new Date(dateInput).getTime();

        const options = {year: 'numeric', month: 'long', day: 'numeric'};
        document.getElementById('eventDate').textContent = new Date(targetDate).toLocaleDateString('en-US', options);

        document.getElementById('countdown').style.display = 'flex';
        document.getElementById('message').textContent = '';

        updateCountdown();
        closeModal();
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);