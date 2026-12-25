const menuBar = document.querySelector('.menubar');
const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');

menuToggle.addEventListener('click', () => {
   const isOpen = menuList.style.display === 'flex';

   menuBar.style.padding = isOpen ? '0' : '0 0.8rem 0.8rem 0.8rem';
   menuList.style.display = isOpen ? 'none' : 'flex';
});