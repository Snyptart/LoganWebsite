(function () {
  const body = document.body;

  // Gentle reveal for page content.
  requestAnimationFrame(() => body.classList.add('loaded'));

  const category = body.dataset.category;
  const list = document.getElementById('project-list');
  if (!category || !list || !window.PROJECTS) return;

  const projects = window.PROJECTS[category] || [];
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox ? lightbox.querySelector('img') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  let lightboxImages = [];
  let lightboxIndex = 0;

  function openLightbox(images, index, caption) {
    if (!lightbox || !lightboxImage) return;
    lightboxImages = images;
    lightboxIndex = index;
    lightboxImage.src = images[index];
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function moveLightbox(direction) {
    if (!lightboxImages.length || !lightboxImage) return;
    lightboxIndex = (lightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
    lightboxImage.src = lightboxImages[lightboxIndex];
  }

  if (lightbox) {
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => moveLightbox(-1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => moveLightbox(1));
    lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', event => {
      if (!lightbox.classList.contains('open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') moveLightbox(-1);
      if (event.key === 'ArrowRight') moveLightbox(1);
    });
  }

  projects.forEach((project, projectIndex) => {
    const row = document.createElement('article');
    row.className = 'project-row' + (projectIndex % 2 === 1 ? ' reverse' : '');

    const gallery = document.createElement('div');
    gallery.className = 'project-gallery';
    gallery.setAttribute('aria-label', 'Images for ' + project.title);

    const image = document.createElement('img');
    image.className = 'project-image';
    image.src = project.images[0];
    image.alt = project.title;
    image.loading = projectIndex > 0 ? 'lazy' : 'eager';
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', 'Open images for ' + project.title);
    gallery.appendChild(image);

    const controls = document.createElement('div');
    controls.className = 'carousel-controls';

    const previous = document.createElement('button');
    previous.type = 'button';
    previous.className = 'carousel-arrow';
    previous.textContent = '←';
    previous.setAttribute('aria-label', 'Previous image');

    const dots = document.createElement('div');
    dots.className = 'carousel-dots';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'carousel-arrow';
    next.textContent = '→';
    next.setAttribute('aria-label', 'Next image');

    let current = 0;
    const imagePaths = project.images || [];

    function showImage(index) {
      current = (index + imagePaths.length) % imagePaths.length;
      image.classList.add('changing');
      window.setTimeout(() => {
        image.src = imagePaths[current];
        image.classList.remove('changing');
      }, 130);
      Array.from(dots.children).forEach((dot, dotIndex) => {
        dot.classList.toggle('selected', dotIndex === current);
        dot.setAttribute('aria-current', dotIndex === current ? 'true' : 'false');
      });
    }

    imagePaths.forEach((path, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (index === 0 ? ' selected' : '');
      dot.setAttribute('aria-label', 'Show image ' + (index + 1));
      dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => showImage(index));
      dots.appendChild(dot);
    });

    previous.addEventListener('click', () => showImage(current - 1));
    next.addEventListener('click', () => showImage(current + 1));
    image.addEventListener('click', () => openLightbox(imagePaths, current, project.title));
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(imagePaths, current, project.title);
      }
    });

    if (imagePaths.length > 1) {
      controls.append(previous, dots, next);
      gallery.appendChild(controls);
    }

    const details = document.createElement('div');
    details.className = 'project-details';

    const number = document.createElement('p');
    number.className = 'project-number';
    number.textContent = String(projectIndex + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0');

    const title = document.createElement('h2');
    title.textContent = project.title;

    const date = document.createElement('p');
    date.className = 'project-date';
    date.textContent = project.date || '';

    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description || '';

    details.append(number, title, date, description);

    if (project.audio) {
      const audio = document.createElement('audio');
      audio.className = 'project-audio';
      audio.controls = true;
      audio.preload = 'none';
      audio.src = project.audio;
      details.appendChild(audio);
    }

    row.append(gallery, details);
    list.appendChild(row);
  });

  if (!projects.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-note';
    empty.textContent = 'Projects will find their way here.';
    list.appendChild(empty);
  }
})();
