const menuBar = document.querySelector('.menubar');
const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');

class State{
   constructor(theme = 'light') {
      this.theme = theme;
   }
}

menuToggle.addEventListener('click', () => {
   const isOpen = menuList.style.display === 'flex';

   menuList.style.display = isOpen ? 'none' : 'flex';
});