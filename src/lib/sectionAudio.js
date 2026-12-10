import homeAudio from '../../audio/home.mp3';
import aboutUsAudio from '../../audio/about-us.mp3';
import tocAudio from '../../audio/table-of-content.mp3';
import paintAudio from '../../audio/paint-containers.mp3';
import agroAudio from '../../audio/agro-containers.mp3';
import foodAudio from '../../audio/food-containers.mp3';
import lubeAudio from '../../audio/lube-containers.mp3';
import contactAudio from '../../audio/contact-us.mp3';

const SECTION_AUDIO_BY_PAGE = {
  0: homeAudio,
  1: aboutUsAudio,
  2: tocAudio,
  3: paintAudio,
  7: agroAudio,
  9: foodAudio,
  11: lubeAudio,
  13: contactAudio,
};

let activeAudio = null;

/**
 * Stop any currently playing Table of Contents section audio clip.
 */
export function stopSectionAudio() {
  if (!activeAudio) return;
  activeAudio.pause();
  activeAudio.currentTime = 0;
  activeAudio = null;
}

/**
 * Play the audio narration clip mapped to a Table of Contents target page.
 */
export function playSectionAudio(pageIndex) {
  const src = SECTION_AUDIO_BY_PAGE[pageIndex];
  if (!src) return;
  stopSectionAudio();
  const audio = new Audio(src);
  activeAudio = audio;
  audio.addEventListener('ended', () => {
    if (activeAudio === audio) activeAudio = null;
  });
  audio.play().catch(() => {});
}

