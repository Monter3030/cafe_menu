document.querySelectorAll('.sub-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const itemScroll = btn.nextElementSibling;
    const isOpen = itemScroll.classList.contains('open');

    if (isOpen) {
      itemScroll.classList.remove('open');
      btn.classList.remove('active');
    } else {
      itemScroll.classList.add('open');
      btn.classList.add('active');
    }
  });
});
