// The Silent Treatment: the short film on the home page band and on /film.
// To swap in a new cut, replace the mp4 in public/film (new file name each cut so browsers don't keep the old one) (720p web copy, faststart) and update LENGTH.
// The trailer: plays in the same player, picked with the Trailer / Full film switch
export const TRAILER = { src: '/film/the-silent-treatment-trailer-v11-en.mp4', length: '1:18' };
export const FILM = {
  title: 'The Silent Treatment',
  src: '/film/the-silent-treatment-v10b-en.mp4',
  poster: '/film/the-silent-treatment-poster.jpg',
  og: '/film/the-silent-treatment-og.jpg',
  posterPhone: '/film/the-silent-treatment-poster-phone.jpg',
  length: '4:17',
  page: '/film',
};

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// The film block: the poster is drawn as the piece's glass (data-img / data-img-m); the film plays in place in a 16:9 box.
const tg = (first, TRAILER) => `<div class="pz-tg" role="group" aria-label="Which version to play">${[['trailer', 'Trailer', TRAILER], ['full', 'Full film', FILM]].map(([k, t, f]) => `<button type="button" class="pz-tg__b" data-v="${k}" data-src="${f.src}" data-len="${f.length}" aria-pressed="${k === first}">${t} <span class="pz-tg__len">${f.length}</span></button>`).join('')}</div>`;
// trailer: another trailer for its own share page (defaults to the site's trailer)
export const filmBlock = (area = 'M', first = 'trailer', trailer = TRAILER) => `<div class="pc pz-film" data-c="C" data-jg="${area === 'M' ? 'film' : ''}" data-still="1" data-panes="0" data-img="${FILM.poster}" data-img-m="${FILM.posterPhone}" style="grid-area:${area}" id="film"><div class="pz-film__box" data-film data-loading="Loading the film">
      <video class="pz-film__v" playsinline preload="none" src="${first === 'trailer' ? trailer.src : FILM.src}" aria-label="${esc(FILM.title)}, a short film by Jeremy Hoover"></video>
      <button type="button" class="pz-film__play" aria-label="Play ${esc(FILM.title)}, a short film (${first === 'trailer' ? trailer.length : FILM.length})"><span class="pz-film__big" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>
    </div>${tg(first, trailer)}</div>`;
