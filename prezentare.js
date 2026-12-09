(() => {
  const link = document.getElementById('prezentare-claude');
  const dialog = document.getElementById('tutorial-claude');
  if (typeof dialog?.showModal !== 'function') return;

  const video = dialog.querySelector('video');
  const chapters = [...dialog.querySelectorAll('button[data-start]')];
  let pendingTime = null;

  function markChapter() {
    const time = pendingTime ?? video.currentTime;
    const active = chapters.filter(button => Number(button.dataset.start) <= time + 0.02).pop();
    chapters.forEach(button => button.setAttribute('aria-current', String(button === active)));
  }

  function playChapter(time) {
    pendingTime = null;
    video.currentTime = time;
    video.play().catch(() => {});
    markChapter();
  }

  function seek(time) {
    if (video.readyState >= 1) playChapter(time);
    else { pendingTime = time; markChapter(); }
  }

  for (const trigger of [link, ...document.querySelectorAll('[data-video-chapter]')]) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      if (!video.hasAttribute('src')) {
        video.poster = video.dataset.poster;
        video.src = link.href;
        video.preload = 'metadata';
        video.querySelector('track').track.mode = 'showing';
      }
      const chapter = chapters[trigger.dataset.videoChapter];
      if (chapter) seek(Number(chapter.dataset.start));
      else markChapter();
    });
  }
  chapters.forEach(button => button.addEventListener('click', () => seek(Number(button.dataset.start))));
  video.addEventListener('loadedmetadata', () => {
    if (pendingTime !== null && dialog.open) playChapter(pendingTime);
  });
  video.addEventListener('timeupdate', markChapter);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    pendingTime = null;
    video.pause();
  });
})();
