/* SPEAKERS — exactly 10 profiles (placeholders until confirmed). Only entries with a name are shown.
   Cards (photo + name + designation) stay hidden until a visitor clicks "Meet Our Speakers";
   each card then has a "View Profile" button that opens the complete details.
     name:        'Full Name'
     designation: 'Designation or profession'
     photo:       'images/speakers/speaker-N.jpg'  <- replace the file with the same name (portrait, about 800x1000), or change the path
     topic:       'Talk topic' (optional)
     shortBio:    one or two sentences for the card (optional)
     fullBio:     full biography shown in the View Profile window (optional; falls back to shortBio). Blank line = new paragraph.
     instagram / linkedin: full https:// links (optional, leave '' to hide)
   Use real, confirmed information only. Every speaker has its own image path — do not reuse one photo for two speakers. */
window.FURYTALKS_SPEAKERS = [
  { name: 'Speaker Name 1', designation: 'Designation / Profession', photo: 'images/speakers/speaker-1.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 2', designation: 'Designation / Profession', photo: 'images/speakers/speaker-2.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 3', designation: 'Designation / Profession', photo: 'images/speakers/speaker-3.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 4', designation: 'Designation / Profession', photo: 'images/speakers/speaker-4.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 5', designation: 'Designation / Profession', photo: 'images/speakers/speaker-5.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 6', designation: 'Designation / Profession', photo: 'images/speakers/speaker-6.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 7', designation: 'Designation / Profession', photo: 'images/speakers/speaker-7.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 8', designation: 'Designation / Profession', photo: 'images/speakers/speaker-8.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 9', designation: 'Designation / Profession', photo: 'images/speakers/speaker-9.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' },
  { name: 'Speaker Name 10', designation: 'Designation / Profession', photo: 'images/speakers/speaker-10.jpg', topic: '', instagram: '', linkedin: '', shortBio: 'Short bio to be added.', fullBio: '' }
];
