// The Silent Treatment: the short film on the home page band and on /film.
// To swap in a new cut, replace public/film/the-silent-treatment.mp4 (720p web copy, faststart) and update LENGTH.
export const FILM = {
  title: 'The Silent Treatment',
  src: '/film/the-silent-treatment.mp4',
  poster: '/film/the-silent-treatment-poster.jpg',
  og: '/film/the-silent-treatment-og.jpg',
  posterPhone: '/film/the-silent-treatment-poster-phone.jpg',
  length: '5:48',
  page: '/film',
};

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// The film block: the poster is drawn as the piece's glass (data-img / data-img-m); the film plays in place in a 16:9 box.
export const filmBlock = (area = 'M') => `<div class="pc pz-film" data-c="C" data-jg="${area === 'M' ? 'film' : ''}" data-still="1" data-panes="0" data-img="${FILM.poster}" data-img-m="${FILM.posterPhone}" style="grid-area:${area}" id="film"><div class="pz-film__box" data-film>
      <video class="pz-film__v" playsinline preload="none" src="${FILM.src}" aria-label="${esc(FILM.title)}, a short film by Jeremy Hoover"></video>
      <button type="button" class="pz-film__play" aria-label="Play ${esc(FILM.title)}, a short film (${FILM.length})"><span class="pz-film__big" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="pz-film__len" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>${FILM.length}</span></button>
      <button type="button" class="pz-film__fs" aria-label="Full screen" hidden><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/></svg><span>Full screen</span></button>
    </div></div>`;
