(() => {
  const area = document.querySelector('.content-scroll');
  const controls = document.querySelector('.scroll-controls');
  const safeUrl = value => /^(https?:|mailto:)/i.test(value || '') ? value : '';
  const escape = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich = text => escape(text).replace(/\*\*(.+?)\*\*/g, '<span class="accent">$1</span>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const icons = new Set(['email','linkedin','github','scholar','orcid']);
  function updateScroll() {
    controls.hidden = area.scrollHeight <= area.clientHeight + 2;
    controls.querySelector('[data-scroll="up"]').disabled = area.scrollTop < 2;
    controls.querySelector('[data-scroll="down"]').disabled = area.scrollTop + area.clientHeight >= area.scrollHeight - 2;
  }
  function render(data) {
    document.querySelector('.nameplate').textContent = data.name;
    document.title = data.name;
    const photo = document.querySelector('.portrait');
    photo.src = data.photo || 'assets/images/Profile.jpg';
    photo.alt = data.photoAlt || data.name;
    document.querySelector('.profile-title').textContent = data.title;
    document.querySelector('.discipline').textContent = data.discipline;
    document.querySelector('.social-links').innerHTML = `<li><span class="social-icon location" aria-hidden="true"></span><span>${escape(data.location)}</span></li>` + (data.links || []).map(link => {
      const url = safeUrl(link.url), icon = icons.has(link.icon) ? link.icon : 'email';
      return `<li><span class="social-icon ${icon}" aria-hidden="true">${icon === 'email' ? '✉' : ''}</span>${url ? `<a href="${escape(url)}">${escape(link.label)}</a>` : `<span>${escape(link.label)}</span>`}</li>`;
    }).join('');
    document.querySelectorAll('.about p').forEach(p => p.remove());
    (data.about || []).forEach(text => { const p = document.createElement('p'); p.innerHTML = rich(text); document.querySelector('.about').append(p); });
    document.querySelector('.timeline').innerHTML = (data.updates || []).map(item => `<li><div class="update-meta"><time datetime="${escape(item.date)}">${escape(item.label)}</time><span class="tag">${escape(item.tag)}</span></div><p>${rich(item.text)}</p></li>`).join('');
    requestAnimationFrame(updateScroll);
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-scroll]');
    if (button) area.scrollBy({top: area.clientHeight * .7 * (button.dataset.scroll === 'up' ? -1 : 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
  area.addEventListener('scroll', updateScroll, {passive:true});
  new ResizeObserver(updateScroll).observe(area);
  if (window.homepageContent) render(window.homepageContent);
  // Only the parent editor can supply preview content; this never writes to the site.
  if (location.hash === '#editor-preview') window.addEventListener('message', event => {
    if (event.source === window.parent && event.data?.type === 'homepage-preview') render(event.data.content);
  });
})();

