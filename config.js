/* ─────────────────────────────────────────────────────────────
   EDIT YOUR WEDDING HERE. Both the website and the invitation
   read everything from this one file.
   ───────────────────────────────────────────────────────────── */
window.WEDDING = {
  sample: true,                       // set to false to hide the "sample details" line

  groom: "Karthik",
  bride: "Jessie",
  families: "Together with their parents, the Mathew and Thomas families",

  date: "2027-02-14T15:30:00",        // ceremony start, local time at the venue
  end:  "2027-02-14T21:00:00",

  church: {
    name: "Church of the Good Shepherd",
    address: "12 Chapel Road",
    map: "https://www.google.com/maps/search/?api=1&query=Church+of+the+Good+Shepherd"
  },
  reception: {
    name: "The Garden Hall",
    address: "40 Orchard Lane, ten minutes from the church",
    map: "https://www.google.com/maps/search/?api=1&query=The+Garden+Hall"
  },

  dress: "Formal, in soft garden colours. We ask that white be left for the bride.",
  gift: "Your presence and your prayers are the only gifts we need.",

  story: [
    { title: "Two choir folders",  text: "One missing hymn sheet, and an offer to share." },
    { title: "A long friendship",  text: "Three years of walking home the slow way." },
    { title: "The question",       text: "In a candlelit chapel, Karthik asked and Jessie said yes." },
    { title: "The covenant",       text: "Now, before God, a promise for life." }
  ],

  programme: [
    { time: "3:00", title: "Bells and seating",  text: "Please be seated by a quarter past" },
    { time: "3:30", title: "Holy matrimony",     text: "Hymns, scripture, vows and blessing" },
    { time: "4:45", title: "Photographs",        text: "On the church steps" },
    { time: "6:00", title: "Reception",          text: "Grace, dinner and toasts" },
    { time: "7:30", title: "Cake and dancing",   text: "Until nine" }
  ],

  // The song that plays. Put another file in assets and name it here to change it (assets/song.mp3 is the first tune).
  song: "assets/our-song.mp3"
};
