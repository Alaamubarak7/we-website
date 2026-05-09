// ====== DARK MODE ======
const darkModeBtn = document.getElementById('darkModeBtn');
const body = document.body;

darkModeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        darkModeBtn.classList.remove('fa-moon');
        darkModeBtn.classList.add('fa-sun');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        darkModeBtn.classList.remove('fa-sun');
        darkModeBtn.classList.add('fa-moon');
        localStorage.setItem('darkMode', 'disabled');
    }
});

if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeBtn.classList.remove('fa-moon');
    darkModeBtn.classList.add('fa-sun');
}

const searchIcon = document.getElementById('searchIcon');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
searchIcon.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) searchInput.focus();
});

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));

const favBtns = document.querySelectorAll('.card-fav');
favBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        btn.style.color = btn.classList.contains('active') ? '#e74c3c' : 'white';
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(0,0,0,0.2)' : '0 4px 20px rgba(0,0,0,0.1)';
});

const searchBtn = document.querySelector('.search-bar button');
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query === '') return;
    localStorage.setItem('searchQuery', query);
    window.location.href = 'recipes.html';
});
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.toLowerCase().trim();
        if (query === '') return;
        localStorage.setItem('searchQuery', query);
        window.location.href = 'recipes.html';
    }
});