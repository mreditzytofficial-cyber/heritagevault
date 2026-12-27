// Data for HeritageVault — Digital Preservation of Cultural Heritage

const HERITAGE_ITEMS = [
  {
    id: "item-1",
    title: "Handloom Weaving Traditions",
    category: "Traditional Crafts",
    era: "16th Century – Present",
    location: "Central Highlands",
    image: "assets/images/handloom.svg",
    audio: "assets/audio/handloom-story.mp3",
    summary: "Intricate geometric patterns woven on wooden pit looms using natural plant dyes.",
    description:
      "Passed down through family workshops for centuries, handloom weaving uses locally spun cotton and dyes extracted from bark, indigo, and turmeric. Each motif carries symbolic meaning representing harvests, water, or protection."
  },
  {
    id: "item-2",
    title: "The Whispering Banyan",
    category: "Folklore",
    era: "Oral Tradition",
    location: "Southern Plains",
    image: "assets/images/banyan.svg",
    audio: "assets/audio/banyan-folklore.mp3",
    summary: "A classic village legend about travelers resting beneath an ancient guardian tree.",
    description:
      "Grandparents have long told this story during dusk gatherings to teach respect for nature and kindness to strangers. According to legend, the banyan tree shelters those who share their water and food generously."
  },
  {
    id: "item-3",
    title: "Festival of Lanterns & Harvest",
    category: "Festivals",
    era: "Annual (Spring)",
    location: "Nationwide",
    image: "assets/images/lanterns.svg",
    audio: "assets/audio/festival-drums.mp3",
    summary: "Communities illuminate streets with handmade paper lanterns to celebrate the harvest.",
    description:
      "Families gather to craft bamboo-framed lanterns, prepare sweet rice dishes, and share meals with neighbors. The glowing lanterns symbolize hope, gratitude for the land, and renewed unity across generations."
  },
  {
    id: "item-4",
    title: "Old Stone Citadel",
    category: "Historic Places",
    era: "14th Century",
    location: "Eastern Ridge",
    image: "assets/images/citadel.svg",
    audio: "assets/audio/citadel-guide.mp3",
    summary: "A hilltop fortress featuring ancient rainwater cisterns and hand-carved arches.",
    description:
      "Built to overlook ancient trade routes, the citadel demonstrates advanced stone masonry and sustainable water harvesting. Today, historians and architects study its cooling courtyards and terraced gardens."
  },
  {
    id: "item-5",
    title: "Terracotta Clay Pottery",
    category: "Traditional Crafts",
    era: "Ancient – Present",
    location: "River Valley",
    image: "assets/images/pottery.svg",
    audio: "assets/audio/pottery-wheel.mp3",
    summary: "Hand-thrown earthenware shaped on stone wheels and fired in open wood kilns.",
    description:
      "Potters gather fine clay along the riverbanks after the monsoon rains. The finished vessels naturally keep drinking water cool and impart an earthy aroma to traditional slow-cooked dishes."
  },
  {
    id: "item-6",
    title: "Drums of the Full Moon",
    category: "Festivals",
    era: "Annual (Autumn)",
    location: "Coastal Villages",
    image: "assets/images/drums.svg",
    audio: "assets/audio/fullmoon-rhythm.mp3",
    summary: "Rhythmic drumming circles and folk dances marking the end of the fishing season.",
    description:
      "As the full moon rises over the harbor, drummers perform centuries-old rhythmic patterns passed down orally. The celebration honors safe voyages and brings younger dancers together with village elders."
  }
];

const TIMELINE_ERAS = [
  {
    era: "Pre-1200 CE",
    title: "Early Settlements & Oral Storytelling",
    description:
      "Before widespread written records, communities preserved astronomy, agricultural calendars, and moral lessons through songs, proverbs, and rhythmic chants."
  },
  {
    era: "1200 – 1500 CE",
    title: "Stone Architecture & Waterworks",
    description:
      "Master builders constructed hilltop citadels, stepped wells, and stone reservoirs engineered to sustain towns through dry seasons."
  },
  {
    era: "1500 – 1800 CE",
    title: "Guilds & Artisan Crafts",
    description:
      "Specialized villages emerged for handloom weaving, brass casting, wood carving, and natural-dye textiles traded along regional routes."
  },
  {
    era: "1800 – 1950 CE",
    title: "Print Archives & Early Photography",
    description:
      "Local scholars began transcribing folklore into printed booklets and capturing early black-and-white photographs of disappearing festivals."
  },
  {
    era: "Today",
    title: "Digital Preservation & Open Archives",
    description:
      "Web platforms, audio recordings, and community submissions allow younger generations to explore and safeguard living heritage worldwide."
  }
];

const COMMUNITY_VOICES = [
  {
    quote: "A tree that forgets its roots cannot withstand the storm.",
    author: "Traditional Proverb — Southern Plains"
  },
  {
    quote: "Every thread woven on the loom carries the rhythm of the hands that came before us.",
    author: "Master Weaver Oral History"
  },
  {
    quote: "When we record an elder's song, we keep a doorway open for our grandchildren.",
    author: "Community Archivist Note"
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "Which material is traditionally used for natural dyes in the handloom weaving craft?",
    options: ["Synthetic acrylic", "Plant bark, indigo, and turmeric", "Mineral oil", "Plastic pellets"],
    answer: 1
  },
  {
    question: "What do the glowing lanterns in the Festival of Lanterns & Harvest symbolize?",
    options: ["Hope, gratitude, and unity", "A royal tax collection", "The start of winter storms", "Military victory"],
    answer: 0
  },
  {
    question: "Why do potters gather clay along the riverbanks after monsoon rains?",
    options: ["To make glass windows", "To shape cooling earthenware vessels", "To pave highway roads", "To dye woven fabrics"],
    answer: 1
  },
  {
    question: "What engineering feature is highlighted at the Old Stone Citadel?",
    options: ["Steam engines", "Ancient rainwater cisterns", "Steel suspension bridges", "Wind turbines"],
    answer: 1
  },
  {
    question: "How were agricultural calendars and lessons preserved in the Pre-1200 CE era?",
    options: ["Through digital apps", "Through songs, proverbs, and chants", "Through printed newspapers", "Through radio broadcasts"],
    answer: 1
  }
];
