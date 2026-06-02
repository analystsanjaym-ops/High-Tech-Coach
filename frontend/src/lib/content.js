export const WHATSAPP_NUMBER = "919363099707";
export const WHATSAPP_DEFAULT_MSG = "Hi Coach! I just registered for the 5-Day WhatsApp Class on Modern Cricket Coaching. Please add me to the group.";

export const buildWhatsAppLink = (msg) => {
  const text = encodeURIComponent(msg || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};

export const FIVE_DAYS = [
  {
    day: "Day 1",
    title: "The Modern Coach Mindset",
    desc: "Why traditional coaching alone is no longer enough. The 4 pillars every modern cricket coach must master.",
    icon: "Compass",
  },
  {
    day: "Day 2",
    title: "Biomechanics for Coaches",
    desc: "Understand body angles, force transfer & kinetic chains. Spot technical flaws the camera misses.",
    icon: "Activity",
  },
  {
    day: "Day 3",
    title: "Video Analysis Made Simple",
    desc: "Free tools, slow-motion drills, and frame-by-frame feedback your players will actually use.",
    icon: "Video",
  },
  {
    day: "Day 4",
    title: "Cricket Psychology in the Modern Era",
    desc: "Pressure routines, focus cues, and the mental game that decides match-day performance.",
    icon: "Brain",
  },
  {
    day: "Day 5",
    title: "Building a Coaching Business",
    desc: "From session planning to academy growth — how modern coaches build trust, retention & revenue.",
    icon: "TrendingUp",
  },
];

export const AUDIENCE = [
  {
    title: "Aspiring Coaches",
    desc: "Start your coaching journey with structured, modern fundamentals.",
    icon: "GraduationCap",
  },
  {
    title: "Retired Players",
    desc: "Translate your playing experience into a high-impact coaching career.",
    icon: "Trophy",
  },
  {
    title: "Academy Owners",
    desc: "Upgrade your academy with biomechanics, video & psychology tools.",
    icon: "Building2",
  },
  {
    title: "Parents of Players",
    desc: "Understand what world-class coaching looks like for your child.",
    icon: "Users",
  },
];

export const LEARNINGS = [
  { title: "Biomechanics fundamentals", icon: "Activity" },
  { title: "Video analysis workflow", icon: "MonitorPlay" },
  { title: "Sports psychology basics", icon: "Brain" },
  { title: "Session planning frameworks", icon: "ClipboardList" },
  { title: "Player assessment models", icon: "Target" },
  { title: "Modern drills & tech tools", icon: "Cpu" },
];
