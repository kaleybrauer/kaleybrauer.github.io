// Photo pop-up: any link inside an element marked data-lightbox opens its
// image in an overlay on the same page instead of navigating away.
(function () {
  var groups = document.querySelectorAll('[data-lightbox]');
  if (!groups.length) return;

  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Photo viewer');
  overlay.hidden = true;
  overlay.innerHTML =
    '<button class="lightbox-btn lightbox-close" aria-label="Close">&times;</button>' +
    '<button class="lightbox-btn lightbox-prev" aria-label="Previous photo">&#8249;</button>' +
    '<img alt="" />' +
    '<button class="lightbox-btn lightbox-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector('img');
  var closeBtn = overlay.querySelector('.lightbox-close');
  var links = [];
  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + links.length) % links.length;
    var thumb = links[index].querySelector('img');
    img.src = links[index].href;
    img.alt = thumb ? thumb.alt : '';
  }

  function open(group, link) {
    links = Array.prototype.slice.call(group.querySelectorAll('a'));
    opener = link;
    show(links.indexOf(link));
    overlay.hidden = false;
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  }

  function close() {
    overlay.hidden = true;
    document.body.classList.remove('lightbox-open');
    img.removeAttribute('src');
    if (opener) opener.focus();
  }

  Array.prototype.forEach.call(groups, function (group) {
    group.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (!link || !group.contains(link)) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; // let "open in new tab" work
      e.preventDefault();
      open(group, link);
    });
  });

  overlay.addEventListener('click', function (e) {
    if (e.target.closest('.lightbox-prev')) show(index - 1);
    else if (e.target.closest('.lightbox-next')) show(index + 1);
    else if (e.target !== img) close();
  });

  document.addEventListener('keydown', function (e) {
    if (overlay.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });
})();
