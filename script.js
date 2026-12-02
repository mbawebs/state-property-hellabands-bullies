const dialog = document.querySelector('.lightbox');
const openPedigree = document.querySelector('.pedigree-image');
const closePedigree = document.querySelector('.lightbox-close');
openPedigree.addEventListener('click', () => dialog.showModal());
closePedigree.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
