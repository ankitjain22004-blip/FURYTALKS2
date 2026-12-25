/* MEDIA — Watch FuryTalks.
   VIDEOS: url accepts any YouTube link (watch, youtu.be, shorts) or the 11-character ID.
     category: 'Talk' | 'Highlight' | 'Clip' (label only). thumbnail optional (defaults to the YouTube thumbnail).
     { title: 'Talk title', url: 'https://youtu.be/VIDEO_ID', category: 'Talk', thumbnail: '' },
   PHOTOS: put image files in images/gallery/ and add one line each:
     { src: 'images/gallery/photo-1.jpg', alt: 'Describe the photo', caption: 'Optional caption' },
   COVERAGE (media coverage links): { title: 'Headline', source: 'Publication', url: 'https://...' },
   Videos with category 'Highlight' appear under Event Highlights, all others under Videos.
   Empty lists show a "Coming Soon" message. */
window.FURYTALKS_MEDIA = {
  videos: [],
  photos: [
    { src: 'images/gallery/fury-speaker.jpg', alt: 'Speaker addressing an audience at a live event', caption: 'Stories worth sharing' },
    { src: 'images/sections/community-crowd.jpg', alt: 'Audience applauding during a live talk', caption: 'People who inspire' },
    { src: 'images/gallery/fury-networking.jpg', alt: 'Professionals networking and exchanging ideas', caption: 'Connections that matter' },
    { src: 'images/gallery/fury-panel.jpg', alt: 'Two speakers in an on-stage conversation', caption: 'Conversations that open new perspectives' },
    { src: 'images/gallery/fury-microphone.jpg', alt: 'Close-up of a microphone on a speaker stage', caption: 'Every meaningful story deserves a voice' }
  ],
  coverage: [],
};
