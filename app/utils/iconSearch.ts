export interface ParsedIcon {
  name: string;
  base: string;
  words: string[];
  stems: string[];
  pack: string;
  viewBox: string;
  body: string;
}

const PACK_SUFFIX_RE = /(Lu|Ta|Fe|Ic|Hi|My)$/;

// Words where stripping trailing "s" or suffixes would corrupt the meaning.
const STEM_EXCEPTIONS = new Set([
  "plus",
  "minus",
  "bus",
  "gas",
  "yes",
  "rss",
  "css",
  "ios",
  "sms",
  "gps",
  "ops",
  "dns",
  "aws",
  "news",
  "lens",
  "glass",
  "class",
  "pass",
  "boss",
  "loss",
  "cross",
  "chess",
  "dress",
  "press",
  "focus",
  "bonus",
  "virus",
  "compass",
  "canvas",
  "status",
  "radius",
  "versus",
  "address",
  "express",
  "process",
  "success",
  "access",
  "progress",
  "fitness",
  "business",
  "analysis",
  "analytics",
  "stats",
  "settings",
  "stairs",
  "scissors",
  "sparkles",
  "headphones",
  "clothes",
  "glasses",
  "binoculars",
  "pants",
  "shoes",
  "shorts",
  "socks",
  "savings",
  "earnings",
  "series",
  "species",
  "axes",
  "axis",
  "basis",
  "crisis",
  "thesis",
]);

// UK/US spelling normalization & common variants mapped to canonical tokens.
const SPELLING_MAP: Record<string, string> = {
  analyse: "analyze",
  analysed: "analyzed",
  analysing: "analyzing",
  analyser: "analyzer",
  colour: "color",
  colours: "colors",
  coloured: "colored",
  colourful: "colorful",
  favourite: "favorite",
  favourites: "favorites",
  centre: "center",
  centred: "centered",
  catalogue: "catalog",
  dialogue: "dialog",
  licence: "license",
  licences: "licenses",
  behaviour: "behavior",
  organisation: "organization",
  organisations: "organizations",
  organise: "organize",
  organised: "organized",
  customize: "customize",
  customise: "customize",
  customised: "customized",
  visualise: "visualize",
  visualised: "visualize",
  visualisation: "visualization",
  visualization: "visualization",
  optimise: "optimize",
  optimised: "optimize",
  summarise: "summarize",
  summarised: "summarize",
  synchronise: "sync",
  synchronised: "sync",
  synchronize: "sync",
  synchronized: "sync",
  authorise: "authorize",
  authorised: "authorize",
  grey: "gray",
  cancelled: "canceled",
  cancelling: "canceling",
  labelled: "labeled",
  travelling: "traveling",
  travelled: "traveled",
  programme: "program",
  cheque: "check",
  plough: "plow",
  tyre: "tire",
  aluminium: "aluminum",
  defence: "defense",
  offence: "offense",
  practise: "practice",
  enquire: "inquire",
  enquiry: "inquiry",
  signin: "login",
  signout: "logout",
  logon: "login",
  logoff: "logout",
  signup: "register",
  ecommerce: "commerce",
  email: "mail",
  emails: "mail",
  calender: "calendar",
  wi: "wifi",
  maths: "math",
  favour: "favor",
  honour: "honor",
  labour: "labor",
  neighbour: "neighbor",
  rumour: "rumor",
  humour: "humor",
  metre: "meter",
  litre: "liter",
  theatre: "theater",
  fibre: "fiber",
  aeroplane: "airplane",
  mobilephone: "phone",
  cellphone: "phone",
  webpage: "web",
  website: "web",
  logout: "logout",
  login: "login",
  unfold: "expand",
  prefs: "settings",
  cfg: "settings",
  mgmt: "manage",
  stats: "stats",
  stat: "stats",
  txn: "transaction",
  txns: "transaction",
  qty: "quantity",
  amt: "amount",
  msg: "message",
  msgs: "message",
  notif: "notification",
  notifs: "notification",
  pic: "picture",
  pics: "picture",
  img: "image",
  imgs: "image",
  doc: "document",
  docs: "document",
  dir: "folder",
  dirs: "folder",
  nav: "navigation",
  btn: "button",
  btns: "button",
  fav: "favorite",
  favs: "favorite",
  info: "info",
  faq: "help",
  dev: "code",
  repo: "git",
  db: "database",
  auth: "security",
  perm: "permission",
  perms: "permission",
  admin: "shield",
  usd: "dollar",
  eur: "euro",
  gbp: "pound",
  jpy: "yen",
  inr: "rupee",
  btc: "bitcoin",
  usd$: "dollar",
  pct: "percent",
  hr: "hour",
  hrs: "hour",
  min: "minute",
  mins: "minute",
  sec: "second",
  secs: "second",
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "of",
  "for",
  "to",
  "in",
  "on",
  "with",
  "icon",
  "icons",
  "symbol",
  "glyph",
  "button",
  "my",
  "me",
  "i",
  "want",
  "need",
  "show",
  "find",
  "get",
  "and",
  "or",
]);

export function normalizeWord(raw: string): string {
  const lower = raw.toLowerCase();
  return SPELLING_MAP[lower] ?? lower;
}

export function stemWord(raw: string): string {
  const w = normalizeWord(raw);
  if (w.length <= 3 || STEM_EXCEPTIONS.has(w)) return w;

  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("ied") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("sses")) return w.slice(0, -2);
  if (w.endsWith("ches") || w.endsWith("shes") || w.endsWith("xes") || w.endsWith("zes")) {
    return w.slice(0, -2);
  }
  if (w.endsWith("ing") && w.length > 5) {
    let base = w.slice(0, -3);
    if (/(.)\1$/.test(base) && !/[lsz]$/.test(base)) base = base.slice(0, -1);
    return base;
  }
  if (w.endsWith("ed") && w.length > 4) {
    let base = w.slice(0, -2);
    if (/(.)\1$/.test(base) && !/[lsz]$/.test(base)) base = base.slice(0, -1);
    return base;
  }
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) {
    return w.slice(0, -1);
  }
  return w;
}

export function splitPascalWords(name: string): {
  base: string;
  words: string[];
  stems: string[];
  pack: string;
} {
  const packMatch = name.match(PACK_SUFFIX_RE);
  const pack = packMatch ? packMatch[1] : "";
  const base = pack ? name.slice(0, -pack.length) : name;
  const words = base
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-zA-Z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([a-zA-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const stems = words.map(stemWord);
  return { base: base.toLowerCase(), words, stems, pack };
}

// High-precision multi-word icon suggestions for common product/UI intents.
// Ordered from strongest match to broader alternatives.
const INTENT_PHRASES: Record<string, string[]> = {
  // Analytics & Data
  analytics: ["analytics", "chart bar", "chart line", "chart pie", "graph", "trending up", "report", "stats", "gauge"],
  analysis: ["analyze", "analytics", "chart bar", "chart line", "chart pie", "graph", "trending up", "report", "stats", "search"],
  analyze: ["analyze", "analytics", "chart bar", "chart line", "chart pie", "graph", "report", "stats", "search"],
  analyse: ["analyze", "analytics", "chart bar", "chart line", "chart pie", "graph", "report", "stats", "search"],
  insight: ["lightbulb", "sparkles", "analytics", "chart line", "trending up", "eye"],
  insights: ["lightbulb", "sparkles", "analytics", "chart line", "trending up", "eye"],
  stats: ["stats", "chart bar", "chart line", "analytics", "graph", "trending up", "gauge", "activity"],
  statistics: ["stats", "chart bar", "chart line", "chart pie", "analytics", "graph", "trending up", "report"],
  metric: ["gauge", "chart bar", "chart line", "activity", "analytics", "stats", "target", "trending up"],
  metrics: ["gauge", "chart bar", "chart line", "activity", "analytics", "stats", "target", "trending up"],
  kpi: ["target", "gauge", "trending up", "chart bar", "chart line", "analytics", "stats", "trophy"],
  report: ["report", "reports", "file chart", "clipboard", "chart bar", "presentation", "analytics", "document"],
  reports: ["report", "reports", "file chart", "clipboard", "chart bar", "presentation", "analytics"],
  dashboard: ["dashboard", "layout dashboard", "gauge", "chart bar", "grid", "analytics"],
  overview: ["dashboard", "layout", "eye", "chart pie", "grid", "analytics"],
  forecast: ["trending up", "chart line", "chart area", "crystal", "target", "calendar", "analytics"],
  trend: ["trending up", "trending down", "chart line", "activity", "graph"],
  trending: ["trending up", "trending down", "flame", "chart line", "activity"],
  growth: ["growth", "trending up", "chart line", "chart bar", "arrow up right", "sprout", "rocket"],
  grow: ["growth", "trending up", "sprout", "chart line", "arrow up right", "rocket"],
  increase: ["trending up", "arrow up", "arrow up right", "chart line", "plus"],
  decrease: ["trending down", "arrow down", "arrow down right", "chart line", "minus"],
  decline: ["trending down", "arrow down right", "x", "chart line"],
  performance: ["gauge", "speed", "zap", "activity", "trending up", "chart line", "rocket"],
  conversion: ["funnel", "filter", "trending up", "target", "percentage", "refresh"],
  funnel: ["funnel", "filter", "chart bar", "target"],
  cohort: ["users", "grid", "table", "chart bar", "layers"],
  retention: ["repeat", "refresh", "users", "trending up", "heart", "shield"],
  summary: ["clipboard", "file text", "list", "report", "chart pie"],
  audit: ["clipboard check", "shield check", "search", "file check", "history"],
  diagram: ["diagram", "chart", "workflow", "git branch", "network", "layers"],

  // Sales, Revenue, Finance & Commerce
  sales: ["sale", "trending up", "chart bar", "chart line", "receipt", "tag", "percentage", "dollar", "shopping bag", "cash"],
  sale: ["sale", "tag", "discount", "percentage", "receipt", "shopping bag", "trending up", "dollar"],
  revenue: ["trending up", "dollar", "banknote", "wallet", "moneybag", "coins", "chart line", "chart bar", "receipt", "cash"],
  income: ["income", "trending up", "dollar", "banknote", "wallet", "moneybag", "coins", "arrow down left", "cash"],
  profit: ["trending up", "moneybag", "dollar", "coins", "banknote", "chart line", "piggy", "wallet", "cash"],
  margin: ["percentage", "percent", "chart bar", "trending up", "scale", "dollar"],
  roi: ["trending up", "percentage", "dollar", "target", "chart line", "coins"],
  turnover: ["refresh", "trending up", "coins", "dollar", "chart bar", "receipt"],
  earning: ["coins", "dollar", "banknote", "wallet", "moneybag", "trending up", "cash"],
  earnings: ["coins", "dollar", "banknote", "wallet", "moneybag", "trending up", "cash"],
  earn: ["coins", "dollar", "banknote", "wallet", "moneybag", "trending up", "gift"],
  expense: ["receipt", "credit card", "wallet", "trending down", "arrow up right", "banknote", "dollar", "minus"],
  expenses: ["receipt", "credit card", "wallet", "trending down", "banknote", "dollar", "invoice"],
  cost: ["dollar", "receipt", "tag", "coins", "calculator", "banknote", "price"],
  costs: ["dollar", "receipt", "tag", "coins", "calculator", "banknote"],
  loss: ["trending down", "arrow down right", "chart line", "dollar", "alert triangle"],
  budget: ["wallet", "calculator", "piggy", "coins", "chart pie", "dollar", "banknote", "scale"],
  finance: ["banknote", "dollar", "wallet", "coins", "chart line", "bank", "calculator", "credit card", "cash", "currency"],
  financial: ["banknote", "dollar", "wallet", "coins", "chart line", "bank", "calculator", "credit card", "cash"],
  accounting: ["calculator", "receipt", "invoice", "banknote", "scale", "book", "table", "dollar"],
  economy: ["globe", "bank", "trending up", "chart line", "coins", "currency", "scale"],
  economic: ["globe", "bank", "trending up", "chart line", "coins", "currency"],
  market: ["store", "storefront", "shopping bag", "trending up", "chart line", "globe", "tag"],
  marketplace: ["store", "storefront", "shopping bag", "shopping cart", "globe"],
  stock: ["trending up", "candlestick", "chart line", "chart bar", "activity", "dollar"],
  stocks: ["trending up", "candlestick", "chart line", "chart bar", "activity", "dollar"],
  invest: ["trending up", "piggy", "coins", "dollar", "chart line", "seedling", "sprout", "moneybag"],
  investment: ["trending up", "piggy", "coins", "dollar", "chart line", "moneybag", "briefcase"],
  trade: ["arrow left right", "repeat", "trending up", "candlestick", "coins", "currency"],
  trading: ["candlestick", "trending up", "trending down", "chart line", "arrow left right", "activity"],
  billing: ["receipt", "invoice", "credit card", "wallet", "dollar", "banknote", "cash"],
  bill: ["receipt", "invoice", "banknote", "credit card", "dollar", "file text"],
  payment: ["credit card", "wallet", "banknote", "dollar", "cash", "coins", "receipt"],
  payments: ["credit card", "wallet", "banknote", "dollar", "cash", "coins", "receipt"],
  pay: ["credit card", "wallet", "banknote", "dollar", "cash", "receipt"],
  checkout: ["shopping cart", "shopping bag", "credit card", "wallet", "receipt", "check"],
  refund: ["rotate ccw", "undo", "receipt", "credit card", "dollar", "arrow left"],
  salary: ["banknote", "wallet", "dollar", "moneybag", "coins", "briefcase", "calendar"],
  payroll: ["banknote", "wallet", "users", "calendar", "receipt", "dollar"],
  pricing: ["tag", "tags", "dollar", "percentage", "receipt", "coins", "credit card"],
  price: ["tag", "tags", "dollar", "percentage", "receipt", "coins"],
  offer: ["tag", "discount", "percentage", "gift", "badge percent", "ticket"],
  offers: ["tag", "tags", "discount", "percentage", "gift", "ticket"],
  coupon: ["ticket", "discount", "tag", "percentage", "gift", "scissors"],
  promo: ["ticket", "megaphone", "discount", "percentage", "tag", "gift", "sparkles"],
  deal: ["handshake", "tag", "discount", "percentage", "gift", "ticket"],
  deals: ["handshake", "tag", "discount", "percentage", "gift", "ticket"],
  business: ["business", "briefcase", "building", "handshake", "presentation", "trending up", "chart bar"],
  enterprise: ["building", "buildings", "briefcase", "globe", "shield", "users"],
  company: ["building", "briefcase", "users", "globe", "home"],
  corporate: ["building", "briefcase", "tie", "presentation", "handshake"],
  crm: ["users", "contact", "handshake", "funnel", "message", "briefcase"],
  lead: ["user plus", "target", "funnel", "magnet", "star", "sparkles"],
  leads: ["users", "user plus", "target", "funnel", "magnet"],
  customer: ["user", "users", "shopping bag", "heart", "smile", "contact"],
  customers: ["users", "user", "shopping bag", "heart", "contact"],
  client: ["user", "briefcase", "handshake", "contact", "building"],
  clients: ["users", "briefcase", "handshake", "contact", "building"],
  subscription: ["repeat", "calendar", "credit card", "bell", "refresh", "star", "crown"],
  crypto: ["bitcoin", "coins", "currency", "wallet", "shield", "cpu"],
  order: ["package", "shopping bag", "shopping cart", "receipt", "clipboard", "box"],
  orders: ["package", "shopping bag", "shopping cart", "receipt", "clipboard", "boxes"],

  // Navigation & Actions
  back: ["arrow left", "arrow back", "chevron left", "undo", "corner up left", "skip back"],
  previous: ["chevron left", "arrow left", "skip back", "rewind", "step back"],
  prev: ["chevron left", "arrow left", "skip back", "rewind"],
  next: ["chevron right", "arrow right", "skip forward", "fast forward", "step forward"],
  forward: ["arrow right", "arrow forward", "chevron right", "redo", "skip forward"],
  clear: ["x", "eraser", "trash", "backspace", "delete", "clean", "broom"],
  remove: ["x", "trash", "minus", "eraser", "delete", "ban"],
  delete: ["trash", "eraser", "backspace", "x", "bin"],
  close: ["x", "cancel", "cross", "circle x"],
  cancel: ["x", "ban", "slash", "close", "circle x"],
  reset: ["rotate ccw", "refresh", "undo", "history", "restart"],
  refresh: ["refresh", "rotate cw", "sync", "repeat", "reload"],
  reload: ["refresh", "rotate cw", "sync", "repeat"],
  loading: ["loader", "refresh", "hourglass", "clock", "circle dashed"],
  spinner: ["loader", "refresh", "circle dashed"],
  dark: ["moon", "moon stars", "contrast", "eclipse"],
  "dark mode": ["moon", "moon stars", "contrast", "eclipse"],
  light: ["sun", "brightness", "lightbulb", "bulb"],
  "light mode": ["sun", "brightness", "lightbulb", "bulb"],
  night: ["moon", "moon stars", "stars"],
  day: ["sun", "sunrise", "sunset"],
  login: ["login", "log in", "sign in", "key", "door", "arrow right to line"],
  logout: ["logout", "log out", "sign out", "door", "exit", "arrow left from line"],
  register: ["user plus", "clipboard", "edit", "key", "login"],
  exit: ["logout", "log out", "door", "x", "arrow right from line"],
  settings: ["settings", "cog", "gear", "sliders", "adjustments", "wrench"],
  config: ["settings", "sliders", "wrench", "cog", "tool"],
  manage: ["settings", "sliders", "wrench", "kanban", "users", "briefcase"],
  profile: ["user", "user circle", "contact", "badge", "id"],
  account: ["user", "user circle", "wallet", "badge", "key"],
  notification: ["bell", "bell ring", "mail", "message", "alert circle"],
  notifications: ["bell", "bell ring", "mail", "message"],
  ai: ["sparkles", "brain", "bot", "wand", "cpu", "stars"],
  magic: ["sparkles", "wand", "stars", "zap"],
  automation: ["bot", "workflow", "cpu", "zap", "settings", "repeat"],
  automate: ["bot", "workflow", "cpu", "zap", "settings", "repeat"],
  security: ["shield", "shield check", "lock", "key", "fingerprint"],
  privacy: ["lock", "shield", "eye off", "incognito", "key"],
  error: ["alert circle", "alert triangle", "x circle", "bug", "ban"],
  warning: ["alert triangle", "alert circle", "exclamation", "bell", "shield alert"],
  success: ["check circle", "check", "badge check", "shield check", "verified"],
  done: ["check", "check circle", "check square", "badge check"],
  help: ["help circle", "question", "lifebuoy", "info", "message"],
  support: ["lifebuoy", "headset", "headphones", "message", "help circle", "phone"],
  feedback: ["message", "comment", "star", "thumbs up", "heart", "megaphone"],
  share: ["share", "send", "external link", "link", "upload"],
  export: ["download", "upload", "share", "external link", "file export"],
  import: ["upload", "download", "file import", "folder input"],
  save: ["save", "floppy", "disk", "bookmark", "download"],
  copy: ["copy", "clipboard", "files", "clone"],
  paste: ["clipboard", "clipboard paste", "file"],
  edit: ["pencil", "edit", "pen", "square pen", "write"],
  write: ["pencil", "pen", "feather", "edit", "file pen"],
  add: ["plus", "plus circle", "plus square", "file plus", "folder plus"],
  create: ["plus", "plus circle", "sparkles", "file plus", "wand"],
  search: ["search", "magnifying", "scan", "telescope", "binocular"],
  find: ["search", "magnifying", "compass", "map pin", "scan"],
  filter: ["filter", "funnel", "sliders", "list filter"],
  sort: ["arrow up down", "sort", "list", "sliders"],
  menu: ["menu", "bars", "list", "layout grid", "grip"],
  home: ["home", "house", "building"],
  money: ["dollar", "banknote", "wallet", "coins", "coin", "moneybag", "cash", "currency"],
  fast: ["zap", "rocket", "gauge", "bolt", "flame", "wind"],
  speed: ["gauge", "zap", "rocket", "timer", "activity"],
  slow: ["turtle", "snail", "hourglass", "clock", "timer"],
  team: ["users", "user", "handshake", "building", "messages"],
  goal: ["goal", "target", "trophy", "flag", "mountain", "award"],
  target: ["target", "crosshair", "goal", "focus", "bullseye"],
  launch: ["rocket", "plane", "send", "sparkles", "zap"],
  deploy: ["rocket", "cloud upload", "server", "upload", "package"],
  schedule: ["calendar", "calendar clock", "clock", "alarm", "timer"],
  deadline: ["calendar", "alarm", "hourglass", "clock", "alert circle"],
  shipping: ["truck", "package", "box", "ship", "plane", "map pin"],
  delivery: ["truck", "package", "box", "bike", "map pin", "check"],
  location: ["map pin", "pin", "map", "compass", "navigation", "globe"],
  contact: ["phone", "mail", "message", "contact", "address book", "user"],
  favorite: ["star", "heart", "bookmark", "award"],
  like: ["thumbs up", "heart", "star", "smile"],
  love: ["heart", "sparkles", "smile"],
  dislike: ["thumbs down", "frown", "x"],
  rating: ["star", "stars", "award", "trophy", "thumbs up"],
  review: ["star", "message", "clipboard check", "thumbs up", "eye"],
  hide: ["eye off", "eye", "lock", "ghost", "moon"],
  show: ["eye", "sun", "lightbulb", "maximize"],
  view: ["eye", "maximize", "layout", "monitor", "image"],
  photo: ["image", "camera", "picture", "gallery"],
  picture: ["image", "camera", "photo", "frame"],
  video: ["video", "film", "movie", "play", "clapperboard"],
  music: ["music", "headphones", "audio", "disc", "radio", "volume"],
  audio: ["volume", "speaker", "headphones", "mic", "music", "waveform"],
  voice: ["mic", "microphone", "waveform", "audio", "volume"],
  call: ["phone", "phone call", "video", "headset"],
  meeting: ["video", "users", "calendar", "presentation", "message"],
  chat: ["message circle", "message square", "messages", "chat", "send"],
  comment: ["message", "comment", "chat", "quote"],
  email: ["mail", "inbox", "send", "at sign", "envelope"],
  mail: ["mail", "inbox", "send", "at sign", "envelope"],
  code: ["code", "terminal", "braces", "brackets", "file code", "git branch"],
  bug: ["bug", "alert triangle", "wrench", "shield alert"],
  database: ["database", "server", "hard drive", "layers", "table"],
  storage: ["hard drive", "database", "cloud", "folder", "archive", "save"],
  cloud: ["cloud", "upload", "download", "server", "database"],
  network: ["network", "wifi", "globe", "router", "share", "signal"],
  web: ["globe", "browser", "link", "compass", "wifi", "monitor"],
  mobile: ["smartphone", "phone", "tablet", "device"],
  laptop: ["laptop", "monitor", "computer", "device"],
  desktop: ["monitor", "laptop", "computer", "tv"],
  time: ["clock", "timer", "hourglass", "watch", "history", "calendar"],
  date: ["calendar", "clock", "event"],
  health: ["heart pulse", "activity", "stethoscope", "hospital", "pill", "shield plus"],
  fitness: ["dumbbell", "activity", "heart pulse", "trophy", "flame", "bike"],
  education: ["graduation", "book", "school", "backpack", "pencil", "award"],
  learn: ["book", "graduation", "lightbulb", "brain", "school"],
  food: ["utensils", "coffee", "pizza", "apple", "cookie", "cake", "chef"],
  travel: ["plane", "compass", "map", "luggage", "globe", "car", "hotel"],
  weather: ["cloud", "sun", "rain", "snow", "wind", "storm", "thermometer", "umbrella"],
  eco: ["leaf", "sprout", "recycle", "tree", "sun", "wind", "globe"],
  nature: ["leaf", "tree", "flower", "sprout", "mountain", "sun", "bird"],
  legal: ["scale", "gavel", "file text", "shield", "scroll", "briefcase"],
  contract: ["file signature", "file text", "handshake", "pen", "scroll", "stamp"],
  game: ["gamepad", "joystick", "dice", "trophy", "sword", "puzzle"],
  gaming: ["gamepad", "joystick", "headset", "trophy", "sword", "flame"],
  design: ["palette", "brush", "pen tool", "layers", "figma", "layout", "swatch"],
  color: ["palette", "droplet", "pipette", "swatch", "brush", "contrast"],
  font: ["type", "text", "heading", "italic", "bold", "underline"],
  typography: ["type", "text", "heading", "align left", "italic", "bold"],
  layout: ["layout", "grid", "columns", "rows", "sidebar", "panel"],
  task: ["check square", "list todo", "clipboard check", "circle check", "kanban"],
  tasks: ["list todo", "check square", "clipboard check", "kanban", "list checks"],
  todo: ["list todo", "check square", "clipboard check", "circle", "check"],
  project: ["folder", "kanban", "briefcase", "layers", "rocket", "layout"],
  workflow: ["workflow", "git branch", "git merge", "network", "layers", "repeat"],
  pipeline: ["workflow", "funnel", "git branch", "layers", "arrow right"],
  print: ["printer", "file", "paper"],
  scan: ["scan", "qr", "barcode", "camera", "search"],
  qr: ["qr", "scan", "grid", "barcode"],
  download: ["download", "arrow down to line", "cloud download", "hard drive"],
  upload: ["upload", "arrow up to line", "cloud upload", "share"],
  archive: ["archive", "box", "folder", "inbox", "zip"],
  pin: ["pin", "map pin", "thumbtack", "bookmark"],
  bookmark: ["bookmark", "star", "flag", "heart", "tag"],
  link: ["link", "external link", "chain", "globe", "anchor"],
  attach: ["paperclip", "link", "file", "plus"],
  attachment: ["paperclip", "link", "file"],
  lock: ["lock", "shield", "key", "vault"],
  unlock: ["unlock", "lock open", "key", "open"],
  key: ["key", "lock", "fingerprint", "shield", "password"],
  password: ["key", "lock", "asterisk", "eye off", "shield"],
  verify: ["badge check", "shield check", "check circle", "verified", "check"],
  verified: ["badge check", "shield check", "check circle", "verified", "check"],
  approve: ["check circle", "thumbs up", "badge check", "shield check", "check"],
  reject: ["x circle", "thumbs down", "ban", "slash", "x"],
  compare: ["git compare", "scale", "arrow left right", "columns", "split"],
  merge: ["git merge", "combine", "layers", "arrow right"],
  split: ["split", "scissors", "columns", "rows", "git branch"],
  expand: ["maximize", "expand", "unfold", "zoom in", "arrow up right", "chevron down"],
  collapse: ["minimize", "shrink", "fold", "zoom out", "chevron up"],
  fullscreen: ["maximize", "expand", "monitor", "frame"],
  zoom: ["zoom in", "zoom out", "search", "maximize"],
  move: ["move", "grip", "arrows", "drag", "hand"],
  drag: ["grip", "move", "hand"],
  crop: ["crop", "scissors", "frame", "maximize"],
  rotate: ["rotate cw", "rotate ccw", "refresh", "repeat"],
  sync: ["refresh", "repeat", "cloud", "arrow left right", "rotate cw"],
  connect: ["plug", "link", "wifi", "bluetooth", "cable", "network"],
  disconnect: ["unplug", "unlink", "wifi off", "plug", "link"],
  plugin: ["puzzle", "plug", "blocks", "box", "package", "component"],
  extension: ["puzzle", "plug", "blocks", "component", "plus"],
  integration: ["puzzle", "plug", "workflow", "webhook", "link", "blocks"],
  power: ["power", "zap", "bolt", "battery", "plug"],
  energy: ["zap", "flame", "battery", "sun", "bolt", "wind"],
  alert: ["bell", "alert triangle", "alert circle", "exclamation", "siren"],
  alarm: ["alarm", "bell", "clock", "siren", "timer"],
  announce: ["megaphone", "bell", "radio", "volume", "speaker"],
  announcement: ["megaphone", "bell", "radio", "sparkles"],
  newsletter: ["newspaper", "mail", "send", "file text", "inbox"],
  blog: ["newspaper", "file text", "book", "pen", "rss"],
  article: ["newspaper", "file text", "book", "align left"],
  document: ["file text", "file", "clipboard", "book", "scroll"],
  folder: ["folder", "folder open", "archive", "directory"],
  chart: ["chart", "chart bar", "chart line", "chart pie", "graph", "analytics", "trending up"],
  graph: ["graph", "chart", "chart line", "chart bar", "trending up", "analytics"],
  yuno: ["yuno", "yuno logo", "logo"],
};

// Simple 1-word synonym map for additional coverage.
const INTENT_SYNONYMS: Record<string, string[]> = {
  clear: ["x", "eraser", "trash", "backspace", "clean", "broom", "delete"],
  close: ["x", "cancel", "cross"],
  cancel: ["x", "ban", "slash", "close"],
  remove: ["x", "trash", "minus", "delete", "eraser"],
  delete: ["trash", "eraser", "backspace", "x", "bin"],
  reset: ["refresh", "rotate", "undo", "history", "restart"],
  add: ["plus", "new", "create"],
  create: ["plus", "add", "sparkles", "file"],
  new: ["plus", "sparkles", "file"],
  edit: ["pencil", "pen", "edit", "write"],
  write: ["pencil", "pen", "feather", "edit"],
  copy: ["copy", "clipboard", "duplicate"],
  paste: ["clipboard"],
  save: ["save", "disk", "floppy", "bookmark"],
  share: ["share", "send", "external"],
  send: ["send", "mail", "paper"],
  buy: ["cart", "shopping", "bag", "store"],
  cart: ["cart", "shopping", "basket", "bag"],
  shop: ["store", "shopping", "bag", "cart"],
  store: ["store", "storefront", "shopping", "shop"],
  talk: ["message", "phone", "mic"],
  percent: ["percent", "percentage"],
  percentage: ["percentage", "percent"],
  discount: ["discount", "tag", "percent", "percentage", "ticket"],
  tax: ["tax", "receipt", "percent", "banknote"],
  invoice: ["invoice", "receipt", "file", "dollar"],
  receipt: ["receipt", "invoice", "bill"],
  currency: ["currency", "dollar", "euro", "pound", "yen", "rupee", "coins"],
  cash: ["cash", "banknote", "dollar", "coins", "wallet"],
  bank: ["bank", "banknote", "building", "landmark"],
  wallet: ["wallet", "credit", "cash", "moneybag"],
  coin: ["coin", "coins", "dollar", "currency"],
  coins: ["coins", "coin", "dollar", "currency"],
  bar: ["bar", "bars", "chart", "histogram"],
  pie: ["pie", "chart", "donut"],
  line: ["line", "chart", "graph", "wave"],
  area: ["area", "chart", "graph"],
  candle: ["candlestick", "candle", "chart"],
  histogram: ["histogram", "chart", "bar"],
  scatter: ["scatter", "chart", "dots"],
  radar: ["radar", "chart", "target"],
  donut: ["donut", "pie", "chart"],
  gauge: ["gauge", "meter", "speed", "dashboard"],
  meter: ["meter", "gauge", "speed"],
  chart: ["chart", "graph", "analytics", "stats", "trending"],
  graph: ["graph", "chart", "analytics", "stats", "trending"],
  analyze: ["analyze", "analytics", "chart", "graph", "stats", "report"],
  analytics: ["analytics", "analyze", "chart", "graph", "stats", "report"],
  sales: ["sale", "trending", "receipt", "tag", "percentage", "dollar", "chart"],
  sale: ["sale", "discount", "tag", "percentage", "receipt", "shopping"],
  revenue: ["trending", "dollar", "banknote", "wallet", "moneybag", "coins", "chart"],
  profit: ["trending", "moneybag", "dollar", "coins", "chart", "piggy"],
  income: ["income", "trending", "dollar", "banknote", "wallet", "moneybag"],
  expense: ["receipt", "wallet", "credit", "banknote", "dollar"],
  budget: ["wallet", "calculator", "piggy", "coins", "chart"],
  finance: ["banknote", "dollar", "wallet", "coins", "bank", "calculator", "chart"],
  growth: ["growth", "trending", "chart", "sprout", "rocket"],
  trend: ["trending", "chart", "graph", "activity"],
  report: ["report", "reports", "chart", "clipboard", "analytics"],
  metric: ["gauge", "chart", "activity", "analytics", "stats"],
  kpi: ["target", "gauge", "trending", "chart", "analytics"],
  stats: ["stats", "chart", "analytics", "graph", "trending"],
  statistics: ["stats", "chart", "analytics", "graph", "trending"],
  map: ["map", "globe", "compass", "pin"],
  home: ["home", "house"],
  table: ["table", "grid", "spreadsheet", "rows", "columns"],
  grid: ["grid", "layout", "table", "dashboard"],
  list: ["list", "menu", "bars", "checklist"],
  check: ["check", "verify", "verified", "done"],
  star: ["star", "favorite", "award", "sparkles"],
  heart: ["heart", "love", "like"],
  bell: ["bell", "notification", "alarm"],
  eye: ["eye", "view", "show", "preview"],
  user: ["user", "person", "profile", "account"],
  users: ["users", "user", "team", "people", "group"],
  gift: ["gift", "present", "box", "award", "offer"],
  trophy: ["trophy", "award", "medal", "crown"],
  award: ["award", "trophy", "medal", "star", "badge"],
  crown: ["crown", "vip", "premium", "award"],
  tag: ["tag", "tags", "label", "price", "discount"],
  ticket: ["ticket", "coupon", "discount", "offer"],
  flag: ["flag", "bookmark", "report", "goal"],
  pin: ["pin", "map", "marker", "location"],
  fire: ["flame", "fire", "hot", "trending"],
  flame: ["flame", "fire", "hot", "trending"],
  rocket: ["rocket", "launch", "fast", "growth", "speed"],
  bolt: ["zap", "bolt", "lightning", "power", "fast"],
  zap: ["zap", "bolt", "lightning", "power", "fast"],
  trash: ["trash", "bin", "delete", "eraser"],
  bin: ["trash", "bin", "delete"],
  broom: ["broom", "clean", "clear", "brush"],
  clean: ["broom", "sparkles", "eraser", "clear"],
  cog: ["settings", "cog", "gear"],
  gear: ["settings", "gear", "cog"],
  wrench: ["wrench", "tool", "settings", "repair"],
  hammer: ["hammer", "tool", "build", "repair"],
  shield: ["shield", "security", "protect", "safe"],
  lock: ["lock", "security", "private", "safe"],
  globe: ["globe", "world", "earth", "web", "global"],
  world: ["globe", "world", "earth", "map"],
  global: ["globe", "world", "earth"],
  clock: ["clock", "time", "timer", "watch"],
  calendar: ["calendar", "date", "event", "schedule"],
  phone: ["phone", "call", "smartphone", "mobile"],
  camera: ["camera", "photo", "image", "video"],
  mic: ["mic", "microphone", "voice", "audio"],
  speaker: ["speaker", "volume", "audio", "sound"],
  volume: ["volume", "speaker", "audio", "sound"],
  briefcase: ["briefcase", "business", "work", "job"],
  work: ["briefcase", "building", "laptop", "business"],
  job: ["briefcase", "user", "building"],
  hire: ["user", "briefcase", "handshake"],
  handshake: ["handshake", "deal", "partner", "agreement"],
  partner: ["handshake", "users", "building"],
  storefront: ["storefront", "store", "shop"],
  piggy: ["piggy", "savings", "budget", "coins"],
  savings: ["piggy", "wallet", "coins", "vault", "bank"],
  calculator: ["calculator", "math", "accounting", "budget"],
  scale: ["scale", "balance", "legal", "compare"],
  balance: ["scale", "balanced", "wallet"],
  arrow: ["arrow", "chevron", "move"],
  chevron: ["chevron", "arrow"],
  plus: ["plus", "add", "create"],
  minus: ["minus", "remove", "subtract"],
  sun: ["sun", "light", "day", "brightness"],
  moon: ["moon", "dark", "night"],
  leaf: ["leaf", "eco", "nature", "green", "sprout"],
  sprout: ["sprout", "growth", "leaf", "plant"],
  plant: ["plant", "sprout", "leaf", "flower", "tree"],
  book: ["book", "library", "read", "education"],
  newspaper: ["newspaper", "news", "article", "blog"],
  presentation: ["presentation", "slides", "chart", "screen"],
  slides: ["presentation", "slides", "layers"],
  kanban: ["kanban", "board", "columns", "task"],
  checklist: ["checklist", "todo", "list", "check"],
  hourglass: ["hourglass", "timer", "loading", "wait"],
  lifebuoy: ["lifebuoy", "support", "help"],
  puzzle: ["puzzle", "plugin", "extension", "integration"],
  blocks: ["blocks", "puzzle", "component", "grid"],
  layers: ["layers", "stack", "design"],
  stack: ["stack", "layers", "database"],
  inbox: ["inbox", "mail", "tray", "message"],
  envelope: ["mail", "envelope", "inbox"],
  megaphone: ["megaphone", "announce", "promo", "marketing"],
  marketing: ["megaphone", "target", "trending", "chart", "funnel", "tag"],
  seo: ["search", "trending", "globe", "chart", "target", "gauge"],
  ads: ["megaphone", "target", "presentation", "tag", "dollar"],
  ad: ["megaphone", "target", "tag"],
  campaign: ["megaphone", "target", "flag", "rocket", "chart"],
  branding: ["palette", "sparkles", "brush", "award", "star"],
  brand: ["palette", "badge", "sparkles", "star", "award"],
  social: ["share", "users", "heart", "message", "globe"],
  community: ["users", "message", "globe", "heart", "handshake"],
  event: ["calendar", "ticket", "party", "bell", "clock"],
  party: ["confetti", "gift", "cake", "sparkles", "balloon"],
  celebrate: ["confetti", "party", "trophy", "sparkles", "award"],
  sleep: ["moon", "bed", "zzz"],
  coffee: ["coffee", "cup", "cafe", "mug"],
  pizza: ["pizza", "utensils", "food"],
  drink: ["cup", "glass", "coffee", "wine", "beer"],
  car: ["car", "drive", "vehicle", "taxi"],
  plane: ["plane", "flight", "travel", "send"],
  ship: ["ship", "boat", "anchor"],
  truck: ["truck", "delivery", "shipping", "cargo"],
  box: ["box", "package", "cube", "archive"],
  package: ["package", "box", "cube", "parcel", "delivery"],
  parcel: ["package", "box", "delivery"],
  tool: ["wrench", "hammer", "tool", "settings"],
  tools: ["wrench", "hammer", "tool", "settings"],
  fix: ["wrench", "tool", "bug", "check"],
  repair: ["wrench", "hammer", "tool"],
  cut: ["scissors", "crop", "cut"],
  scissors: ["scissors", "cut", "crop"],
  brush: ["brush", "paint", "palette"],
  paint: ["paint", "brush", "palette", "droplet"],
  pen: ["pen", "pencil", "edit", "write"],
  pencil: ["pencil", "pen", "edit", "write"],
  eraser: ["eraser", "clear", "delete"],
  paperclip: ["paperclip", "attach", "link"],
  usb: ["usb", "plug", "cable"],
  battery: ["battery", "power", "energy", "charge"],
  charge: ["zap", "battery", "plug", "bolt"],
  wifi: ["wifi", "signal", "internet", "network"],
  signal: ["signal", "wifi", "antenna", "bars"],
  cpu: ["cpu", "chip", "processor", "hardware"],
  chip: ["cpu", "chip", "hardware"],
  server: ["server", "database", "cloud", "rack"],
  terminal: ["terminal", "console", "code", "command"],
  console: ["terminal", "console", "code"],
  git: ["git", "branch", "merge", "commit"],
  branch: ["branch", "git", "fork"],
  webhook: ["webhook", "link", "plug", "api"],
  api: ["api", "code", "webhook", "plug", "brackets"],
  json: ["braces", "code", "file"],
  html: ["code", "file", "globe"],
  css: ["code", "palette", "file"],
  robot: ["bot", "robot", "ai"],
  bot: ["bot", "robot", "ai"],
  brain: ["brain", "ai", "smart", "learn"],
  smart: ["sparkles", "brain", "cpu", "lightbulb"],
  lightbulb: ["lightbulb", "bulb", "idea", "insight"],
  idea: ["lightbulb", "sparkles", "brain", "insight"],
  tip: ["lightbulb", "info", "sparkles"],
  note: ["note", "notebook", "sticky", "file", "edit"],
  notes: ["notes", "note", "notebook", "file", "list"],
  memo: ["note", "file", "clipboard"],
  draft: ["file", "edit", "pencil", "note"],
  archive: ["archive", "box", "folder", "zip"],
  zip: ["zip", "archive", "file", "folder"],
  pdf: ["pdf", "file", "document"],
  excel: ["spreadsheet", "table", "file", "grid"],
  csv: ["table", "spreadsheet", "file"],
  sheet: ["spreadsheet", "table", "file", "grid"],
  spreadsheet: ["spreadsheet", "table", "grid", "file"],
  form: ["form", "clipboard", "input", "file", "list"],
  survey: ["clipboard", "poll", "list", "chart"],
  poll: ["chart", "bar", "list", "vote", "clipboard"],
  vote: ["vote", "thumbs", "check", "poll"],
  quiz: ["help", "question", "clipboard", "check"],
  certificate: ["certificate", "award", "badge", "scroll", "medal"],
  license: ["license", "certificate", "key", "file", "shield"],
  scroll: ["scroll", "file", "certificate", "document"],
  id: ["id", "badge", "card", "user"],
  badge: ["badge", "award", "id", "verified"],
  fingerprint: ["fingerprint", "security", "biometric", "lock"],
  key: ["key", "lock", "password", "auth"],
  compass: ["compass", "navigation", "map", "explore", "discover"],
  explore: ["compass", "globe", "search", "telescope", "rocket"],
  discover: ["compass", "sparkles", "search", "telescope"],
  telescope: ["telescope", "search", "explore", "stars"],
  binoculars: ["binoculars", "search", "find", "explore"],
  anchor: ["anchor", "link", "ship"],
  magnet: ["magnet", "lead", "attract"],
  infinity: ["infinity", "loop", "repeat"],
  loop: ["repeat", "refresh", "infinity"],
  repeat: ["repeat", "refresh", "loop"],
  shuffle: ["shuffle", "random", "arrows"],
  random: ["shuffle", "dice", "sparkles"],
  dice: ["dice", "random", "game"],
  gem: ["gem", "diamond", "premium", "pro"],
  diamond: ["diamond", "gem", "premium", "pro"],
  vip: ["crown", "gem", "star", "award"],
  premium: ["crown", "gem", "sparkles", "star"],
  pro: ["crown", "zap", "star", "sparkles"],
  stopwatch: ["stopwatch", "timer", "clock"],
  timer: ["timer", "stopwatch", "clock", "hourglass"],
  countdown: ["hourglass", "timer", "clock"],
  history: ["history", "clock", "undo", "rotate"],
  recent: ["history", "clock"],
  activity: ["activity", "pulse", "heart", "waveform", "trending"],
  pulse: ["pulse", "activity", "heart", "waveform"],
  waveform: ["waveform", "audio", "activity", "pulse"],
  wave: ["wave", "waves", "activity"],
  smile: ["smile", "happy", "emoji", "mood"],
  happy: ["smile", "happy", "emoji"],
  sad: ["frown", "sad", "emoji"],
  angry: ["angry", "emoji"],
  emoji: ["smile", "emoji", "heart", "star"],
  thumb: ["thumbs", "like", "dislike"],
  thumbs: ["thumbs", "like", "dislike"],
  hand: ["hand", "drag", "wave", "stop"],
  stop: ["stop", "square", "ban", "hand"],
  pause: ["pause", "wait"],
  play: ["play", "video", "music", "start"],
  skip: ["skip", "next", "prev", "forward", "back"],
  rewind: ["rewind", "back", "previous"],
  eject: ["eject", "upload"],
  record: ["record", "circle", "mic", "video"],
  stream: ["radio", "broadcast", "signal", "video", "wifi"],
  live: ["radio", "signal", "broadcast", "activity", "video"],
  broadcast: ["radio", "megaphone", "signal", "wifi"],
  podcast: ["podcast", "mic", "headphones", "radio"],
  radio: ["radio", "broadcast", "podcast", "signal"],
  movie: ["film", "movie", "video", "clapperboard"],
  film: ["film", "movie", "video", "clapperboard"],
  tv: ["tv", "monitor", "screen", "video"],
  screen: ["monitor", "tv", "screen", "display"],
  display: ["monitor", "screen", "tv"],
  tablet: ["tablet", "ipad", "device"],
  smartphone: ["smartphone", "phone", "mobile"],
  watch: ["watch", "clock", "time", "smartwatch"],
  headphones: ["headphones", "headset", "audio", "music", "support"],
  headset: ["headset", "headphones", "support", "call"],
  keyboard: ["keyboard", "type", "input"],
  mouse: ["mouse", "pointer", "cursor", "click"],
  cursor: ["cursor", "pointer", "mouse", "click"],
  click: ["pointer", "cursor", "mouse", "hand"],
  pointer: ["pointer", "cursor", "mouse", "arrow"],
  touch: ["touch", "hand", "fingerprint", "pointer"],
  swipe: ["hand", "move", "arrow"],
  wheelchair: ["wheelchair", "accessibility"],
  accessibility: ["accessibility", "wheelchair", "eye"],
  language: ["language", "translate", "globe", "world"],
  translate: ["translate", "language", "globe"],
  translation: ["translate", "language", "globe"],
  umbrella: ["umbrella", "rain", "weather", "protect"],
  rain: ["rain", "cloud", "umbrella", "droplet"],
  snow: ["snow", "snowflake", "winter", "cold"],
  storm: ["storm", "cloud", "lightning", "zap", "thunder"],
  thunder: ["lightning", "zap", "storm", "cloud"],
  lightning: ["zap", "bolt", "lightning", "power"],
  wind: ["wind", "air", "weather", "breeze"],
  temperature: ["thermometer", "temperature", "hot", "cold"],
  hot: ["flame", "sun", "thermometer"],
  cold: ["snowflake", "snow", "thermometer"],
  water: ["droplet", "droplets", "water", "waves"],
  drop: ["droplet", "water", "arrow down"],
  droplet: ["droplet", "water", "drop", "rain"],
  tree: ["tree", "forest", "nature", "leaf"],
  flower: ["flower", "nature", "plant", "leaf"],
  mountain: ["mountain", "peak", "goal", "nature"],
  recycle: ["recycle", "eco", "green", "repeat"],
  dog: ["dog", "paw", "pet"],
  cat: ["cat", "paw", "pet"],
  pet: ["paw", "dog", "cat", "bone"],
  bird: ["bird", "feather", "nature"],
  fish: ["fish", "ocean", "water"],
  bone: ["bone", "dog", "pet"],
  hospital: ["hospital", "medical", "plus", "health"],
  medical: ["medical", "stethoscope", "pill", "hospital", "health"],
  doctor: ["stethoscope", "medical", "user", "health"],
  medicine: ["pill", "pills", "medical", "flask"],
  pill: ["pill", "medicine", "medical"],
  flask: ["flask", "science", "lab", "experiment", "test"],
  lab: ["flask", "microscope", "test", "science"],
  experiment: ["flask", "beaker", "test", "science", "sparkles"],
  science: ["atom", "flask", "microscope", "dna"],
  school: ["school", "graduation", "book", "education"],
  graduation: ["graduation", "cap", "education", "award"],
  student: ["graduation", "user", "book", "school"],
  teacher: ["presentation", "user", "book", "school"],
  course: ["book", "play", "graduation", "video"],
  study: ["book", "notebook", "pencil", "graduation"],
  library: ["library", "books", "book", "folder"],
  hotel: ["hotel", "bed", "building", "travel"],
  bed: ["bed", "sleep", "hotel", "moon"],
  house: ["home", "house", "building"],
  building: ["building", "buildings", "office", "company", "bank"],
  office: ["building", "briefcase", "desk", "office"],
  room: ["door", "home", "bed"],
  door: ["door", "exit", "logout", "login", "enter"],
  enter: ["door", "login", "arrow right", "corner down left"],
  return: ["corner down left", "undo", "arrow left", "enter"],
  backspace: ["backspace", "delete", "eraser", "x"],
  tab: ["arrow right to line", "indent", "tab"],
  space: ["space", "minus", "box"],
  align: ["align", "text", "layout"],
  bold: ["bold", "type", "text"],
  italic: ["italic", "type", "text"],
  underline: ["underline", "type", "text"],
  heading: ["heading", "title", "type"],
  title: ["heading", "title", "type"],
  quote: ["quote", "message", "text"],
  paragraph: ["pilcrow", "text", "align"],
  indent: ["indent", "align", "list"],
  outdent: ["outdent", "align", "list"],
  bullet: ["list", "circle", "dot"],
  number: ["hash", "list", "numbers"],
  hash: ["hash", "tag", "number"],
  mention: ["at", "user", "mail"],
  asterisk: ["asterisk", "star", "password"],
  ellipsis: ["ellipsis", "dots", "more"],
  dots: ["dots", "ellipsis", "more", "grip"],
  more: ["more", "ellipsis", "dots", "menu"],
  options: ["sliders", "settings", "more", "dots", "ellipsis"],
  sliders: ["sliders", "settings", "filter", "adjustments"],
  adjust: ["sliders", "adjustments", "settings"],
  adjustments: ["adjustments", "sliders", "settings"],
  toggle: ["toggle", "switch", "sliders"],
  switch: ["toggle", "switch", "swap", "arrows"],
  swap: ["arrows", "repeat", "switch", "transfer"],
  transfer: ["arrows", "send", "swap", "repeat"],
  flip: ["flip", "mirror", "swap"],
  mirror: ["flip", "mirror"],
  resize: ["maximize", "minimize", "move", "expand", "scale"],
  maximize: ["maximize", "expand", "fullscreen"],
  minimize: ["minimize", "shrink", "collapse"],
  shrink: ["minimize", "shrink", "collapse"],
  fold: ["fold", "collapse", "chevron"],
  unfold: ["unfold", "expand", "chevron"],
  plusminus: ["plus", "minus"],
  math: ["calculator", "plus", "minus", "divide", "percent", "sigma", "pi"],
  divide: ["divide", "slash", "percent"],
  multiply: ["x", "plus", "asterisk"],
  equal: ["equal", "minus"],
  infinite: ["infinity", "loop"],
  wait: ["hourglass", "clock", "loader", "pause"],
  pending: ["clock", "hourglass", "loader", "circle"],
  complete: ["check", "verified", "badge", "done"],
  finish: ["flag", "check", "trophy", "done"],
  start: ["play", "rocket", "flag", "power"],
  begin: ["play", "flag", "rocket"],
  run: ["play", "zap", "terminal", "activity"],
  execute: ["play", "terminal", "zap"],
  build: ["hammer", "wrench", "blocks", "package", "layers"],
  test: ["flask", "check", "bug", "beaker"],
  debug: ["bug", "terminal", "wrench", "search"],
  log: ["file", "terminal", "list", "scroll", "history"],
  logs: ["file", "terminal", "list", "scroll", "history"],
  trace: ["activity", "route", "git", "search"],
  monitor: ["monitor", "activity", "gauge", "eye", "screen"],
  monitoring: ["activity", "gauge", "eye", "chart", "monitor"],
  alerting: ["bell", "alert", "siren"],
  siren: ["siren", "alert", "alarm", "warning"],
  danger: ["alert", "warning", "skull", "flame", "ban"],
  caution: ["alert", "warning", "triangle"],
  critical: ["alert", "siren", "flame", "octagon"],
  issue: ["alert", "bug", "circle", "warning"],
  problem: ["alert", "bug", "warning", "help"],
  fail: ["x", "alert", "ban", "thumbs"],
  failed: ["x", "alert", "ban", "thumbs"],
  reject: ["x", "ban", "thumbs", "slash"],
  decline: ["x", "ban", "trending", "thumbs"],
  accept: ["check", "thumbs", "handshake"],
  confirm: ["check", "badge", "shield"],
  allow: ["check", "shield", "unlock"],
  block: ["ban", "slash", "shield", "lock"],
  ban: ["ban", "slash", "block", "stop"],
  mute: ["volume", "mic", "bell", "slash"],
  unmute: ["volume", "mic", "bell"],
  silence: ["volume", "bell", "moon"],
  quiet: ["volume", "moon", "bell"],
  loud: ["volume", "megaphone", "speaker"],
  sound: ["volume", "speaker", "audio", "music"],
  photo: ["image", "camera", "picture"],
  gallery: ["image", "images", "album", "layout"],
  album: ["image", "disc", "music", "book"],
  screenshot: ["camera", "crop", "scan", "monitor"],
  capture: ["camera", "scan", "crop", "target"],
  clip: ["video", "film", "scissors", "paperclip"],
  palette: ["palette", "color", "swatch", "brush"],
  swatch: ["swatch", "palette", "color"],
  theme: ["palette", "sun", "moon", "contrast"],
  contrast: ["contrast", "sun", "moon", "circle"],
  blur: ["blur", "droplet", "eye", "sparkles"],
  opacity: ["contrast", "droplet", "circle", "grid"],
  shadow: ["layers", "square", "sun"],
  border: ["square", "frame", "layout"],
  frame: ["frame", "crop", "square", "image"],
  vector: ["pen", "bezier", "curve", "spline"],
  shape: ["shapes", "square", "circle", "triangle"],
  circle: ["circle", "dot", "round"],
  square: ["square", "box", "rect"],
  triangle: ["triangle", "alert", "pyramid"],
  hexagon: ["hexagon", "polygon"],
  octagon: ["octagon", "stop", "alert"],
  polygon: ["polygon", "hexagon", "pentagon", "shapes"],
  sparkle: ["sparkles", "sparkle", "stars"],
  sparkles: ["sparkles", "sparkle", "stars", "magic"],
  dot: ["dot", "circle", "point"],
  up: ["up", "arrow", "chevron"],
  down: ["down", "arrow", "chevron"],
  left: ["left", "arrow", "chevron"],
  right: ["right", "arrow", "chevron"],
  north: ["compass", "up", "arrow"],
  south: ["compass", "down", "arrow"],
  east: ["compass", "right", "arrow"],
  west: ["compass", "left", "arrow"],
  route: ["route", "map", "navigation", "path"],
  path: ["route", "path", "git", "map"],
  gps: ["navigation", "compass", "pin", "target"],
  address: ["map", "pin", "home", "building", "contact"],
  city: ["building", "buildings", "city"],
  country: ["globe", "flag", "map"],
  earth: ["globe", "earth", "world"],
  sunrise: ["sunrise", "sun", "horizon"],
  sunset: ["sunset", "sun", "horizon"],
  stars: ["stars", "sparkles", "night", "rating"],
  cloud: ["cloud", "storage", "weather"],
  green: ["leaf", "sprout", "recycle", "eco"],
  eco: ["leaf", "recycle", "sprout", "tree"],
  moneybag: ["moneybag", "wallet", "dollar", "coins"],
  banknote: ["banknote", "cash", "dollar", "bill"],
  dollar: ["dollar", "banknote", "coins", "currency"],
  euro: ["euro", "currency", "banknote"],
  pound: ["pound", "currency", "banknote"],
  yen: ["yen", "currency", "banknote"],
  rupee: ["rupee", "currency", "banknote"],
  bitcoin: ["bitcoin", "crypto", "coins", "currency"],
  credit: ["credit", "card", "wallet", "payment"],
  debit: ["card", "credit", "wallet"],
  card: ["card", "credit", "id", "badge"],
  basket: ["basket", "cart", "shopping", "bag"],
  bag: ["bag", "shopping", "store"],
  shopping: ["shopping", "cart", "bag", "store", "tag"],
  ecommerce: ["shopping", "cart", "store", "bag", "credit", "tag"],
  purchase: ["shopping", "cart", "bag", "credit", "receipt"],
  order: ["package", "receipt", "cart", "bag"],
  refund: ["undo", "rotate", "receipt", "dollar", "credit"],
  salary: ["banknote", "wallet", "dollar", "moneybag", "briefcase"],
  payroll: ["banknote", "wallet", "users", "receipt"],
  cost: ["dollar", "receipt", "tag", "coins", "calculator"],
  price: ["tag", "dollar", "percent", "receipt"],
  pricing: ["tag", "dollar", "percent", "receipt"],
  coupon: ["ticket", "discount", "tag", "percent"],
  voucher: ["ticket", "gift", "discount", "tag"],
  promo: ["megaphone", "ticket", "discount", "tag", "percent"],
  deal: ["handshake", "tag", "discount", "gift"],
  loan: ["bank", "banknote", "handshake", "percent"],
  debt: ["receipt", "trending", "banknote", "alert"],
  invest: ["trending", "coins", "piggy", "dollar", "chart"],
  investment: ["trending", "coins", "piggy", "moneybag", "chart"],
  stock: ["trending", "candlestick", "chart", "activity"],
  stocks: ["trending", "candlestick", "chart", "activity"],
  portfolio: ["briefcase", "chart", "pie", "wallet", "folder"],
  equity: ["pie", "chart", "scale", "percent"],
  dividend: ["coins", "dollar", "percent", "calendar"],
  asset: ["coins", "gem", "briefcase", "wallet", "building"],
  assets: ["coins", "gem", "briefcase", "wallet", "building"],
  liability: ["receipt", "scale", "alert", "banknote"],
  ledger: ["book", "table", "receipt", "calculator"],
  estimate: ["calculator", "receipt", "file", "scale"],
  proposal: ["file", "presentation", "handshake", "briefcase"],
  pitch: ["presentation", "megaphone", "rocket", "target"],
  charting: ["chart", "graph", "analytics"],
  dashboarding: ["dashboard", "chart", "analytics"],
  visualize: ["chart", "graph", "eye", "analytics"],
  visualization: ["chart", "graph", "eye", "analytics"],
  graphing: ["graph", "chart", "analytics"],
  statistical: ["stats", "chart", "analytics"],
  analytical: ["analytics", "analyze", "chart", "graph"],
  analyzer: ["analyze", "analytics", "search", "chart"],
  forecasting: ["trending", "chart", "target", "calendar"],
  projection: ["trending", "chart", "presentation", "target"],
  benchmark: ["gauge", "target", "chart", "scale", "flag"],
  funnel: ["funnel", "filter", "chart", "target"],
  cohort: ["users", "grid", "table", "chart"],
  churn: ["trending", "user", "minus", "refresh"],
  retention: ["repeat", "users", "heart", "trending"],
  engagement: ["heart", "message", "activity", "trending", "users"],
  traffic: ["activity", "trending", "users", "globe", "car"],
  impressions: ["eye", "trending", "chart", "users"],
  reach: ["globe", "megaphone", "radio", "users", "trending"],
  clicks: ["pointer", "cursor", "mouse", "trending"],
  ctr: ["pointer", "percent", "target", "trending"],
  bounce: ["arrow", "undo", "trending", "activity"],
  session: ["clock", "timer", "user", "activity"],
  realtime: ["activity", "zap", "radio", "pulse", "clock"],
  overview: ["dashboard", "layout", "eye", "grid", "chart"],
  summary: ["clipboard", "file", "list", "report"],
  insight: ["lightbulb", "sparkles", "analytics", "eye"],
  insights: ["lightbulb", "sparkles", "analytics", "eye"],
  audit: ["clipboard", "shield", "search", "history"],
  compliance: ["shield", "check", "scale", "file"],
  gdpr: ["shield", "lock", "globe", "check"],
  policy: ["shield", "file", "scale", "scroll"],
  terms: ["file", "scroll", "scale", "check"],
  legal: ["scale", "gavel", "shield", "file"],
  taxes: ["tax", "receipt", "percent", "banknote"],
  vat: ["tax", "percent", "receipt"],
  gst: ["tax", "percent", "receipt"],
  loss: ["trending", "chart"],
  gain: ["trending", "plus", "chart"],
  margin: ["percent", "percentage", "chart", "scale"],
  roi: ["trending", "percent", "dollar", "target"],
  mrr: ["repeat", "dollar", "trending", "chart", "calendar"],
  arr: ["calendar", "dollar", "trending", "chart", "repeat"],
  ltv: ["users", "dollar", "trending", "heart", "clock"],
  cac: ["user", "dollar", "target", "funnel"],
  nps: ["smile", "gauge", "star", "thumbs", "chart"],
  csat: ["smile", "star", "heart", "thumbs"],
  sla: ["shield", "clock", "check", "gauge"],
  okr: ["target", "goal", "flag", "chart"],
  roadmap: ["route", "map", "flag", "calendar", "kanban"],
  milestone: ["flag", "trophy", "target", "star"],
  sprint: ["zap", "rocket", "timer", "kanban"],
  backlog: ["list", "layers", "inbox", "archive"],
  epic: ["flag", "layers", "rocket", "crown"],
  story: ["book", "file", "message", "star"],
  bug: ["bug", "alert", "wrench"],
  feature: ["sparkles", "puzzle", "star", "rocket"],
  release: ["rocket", "tag", "package", "flag"],
  changelog: ["history", "file", "list", "sparkles"],
  docs: ["book", "file", "library"],
  documentation: ["book", "file", "library"],
  guide: ["book", "compass", "map", "help"],
  tutorial: ["book", "play", "graduation", "video"],
  faq: ["help", "question", "message", "book"],
  support: ["lifebuoy", "headphones", "headset", "message", "help"],
  feedback: ["message", "comment", "star", "thumbs", "megaphone"],
  onboarding: ["rocket", "compass", "user", "flag", "sparkles"],
  welcome: ["sparkles", "hand", "heart", "smile"],
  profile: ["user", "contact", "badge", "id"],
  account: ["user", "wallet", "badge", "settings"],
  member: ["user", "users", "badge"],
  members: ["users", "user", "team"],
  role: ["shield", "badge", "key", "user"],
  roles: ["shield", "badge", "key", "users"],
  permission: ["key", "lock", "shield", "check"],
  permissions: ["key", "lock", "shield", "check"],
  admin: ["shield", "crown", "settings", "user"],
  owner: ["crown", "user", "shield", "key"],
  guest: ["user", "door", "ticket"],
  staff: ["users", "briefcase", "badge"],
  employee: ["user", "briefcase", "badge", "id"],
  invite: ["user", "mail", "send", "plus"],
  avatar: ["user", "circle", "image", "smile"],
  identity: ["id", "badge", "fingerprint", "user"],
  auth: ["lock", "shield", "key", "fingerprint"],
  authentication: ["lock", "shield", "key", "fingerprint"],
  login: ["login", "key", "door"],
  logout: ["logout", "door", "exit"],
  signin: ["login", "key", "door"],
  signout: ["logout", "door", "exit"],
  signup: ["user", "plus", "key"],
  register: ["user", "plus", "clipboard", "key"],
  security: ["shield", "lock", "key", "fingerprint"],
  safe: ["shield", "lock", "vault"],
  vault: ["vault", "lock", "shield", "safe"],
  privacy: ["lock", "shield", "eye", "incognito"],
  private: ["lock", "shield", "eye"],
  public: ["globe", "eye", "users", "unlock"],
  encrypt: ["lock", "key", "shield", "hash"],
  decrypt: ["unlock", "key", "shield"],
  ssl: ["lock", "shield", "certificate"],
  otp: ["key", "lock", "shield", "hash", "smartphone"],
  mfa: ["shield", "key", "fingerprint", "smartphone"],
  "2fa": ["shield", "key", "fingerprint", "smartphone"],
  passkey: ["key", "fingerprint", "shield", "lock"],
  biometric: ["fingerprint", "scan", "eye", "shield"],
  faceid: ["scan", "smile", "user", "shield"],
  dark: ["moon", "night", "contrast"],
  light: ["sun", "brightness", "lightbulb", "bulb"],
  night: ["moon", "stars"],
  day: ["sun"],
  speed: ["gauge", "zap", "rocket", "fast"],
  fast: ["zap", "bolt", "rocket", "gauge", "flash"],
  performance: ["gauge", "zap", "activity", "rocket", "trending"],
  optimize: ["zap", "sliders", "sparkles", "gauge", "wrench"],
  cache: ["zap", "database", "hard", "layers"],
  backup: ["cloud", "save", "archive", "history", "database"],
  restore: ["history", "rotate", "undo", "cloud", "refresh"],
  export: ["upload", "download", "share", "external"],
  import: ["download", "upload", "folder"],
  download: ["download", "arrow", "cloud"],
  upload: ["upload", "arrow", "cloud"],
  attachment: ["paperclip", "link", "file"],
  notification: ["bell", "notification"],
  notifications: ["bell", "notification"],
  message: ["message", "comment", "chat", "mail"],
  messages: ["messages", "message", "comment", "chat"],
  chat: ["message", "comment", "chat", "send"],
  comment: ["message", "comment", "chat"],
  email: ["mail", "envelope", "inbox", "at"],
  call: ["phone", "call"],
  date: ["calendar", "clock"],
  time: ["clock", "timer", "watch", "history"],
  location: ["pin", "map", "marker", "location", "compass"],
  view: ["eye", "preview", "monitor"],
  show: ["eye", "view", "visible"],
  hide: ["eye", "off", "hidden"],
  find: ["search", "magnifying", "scan"],
  search: ["search", "magnifying", "find", "scan"],
  menu: ["menu", "bars", "hamburger", "list"],
  filter: ["filter", "funnel", "sliders"],
  sort: ["sort", "arrow", "list"],
  settings: ["settings", "cog", "gear", "sliders", "wrench", "adjustments"],
  config: ["settings", "sliders", "wrench", "cog"],
  ai: ["sparkles", "brain", "bot", "wand", "cpu"],
  llm: ["sparkles", "brain", "bot", "message", "cpu"],
  gpt: ["sparkles", "brain", "bot", "message"],
  agent: ["bot", "sparkles", "brain", "user"],
  assistant: ["sparkles", "bot", "message", "headphones"],
  prompt: ["terminal", "sparkles", "message", "command"],
  magic: ["sparkles", "wand", "stars"],
  automate: ["bot", "workflow", "zap", "repeat"],
  automation: ["bot", "workflow", "zap", "repeat"],
  workflow: ["workflow", "git", "network", "layers"],
  loading: ["loader", "spinner", "refresh", "hourglass"],
  sync: ["refresh", "sync", "repeat", "rotate"],
  refresh: ["refresh", "rotate", "sync", "repeat"],
  print: ["printer", "print"],
  dashboard: ["dashboard", "layout", "grid", "gauge"],
  code: ["code", "terminal", "brackets", "braces"],
  database: ["database", "server", "table", "layers"],
  storage: ["database", "cloud", "folder", "archive", "save"],
  next: ["right", "chevron", "arrow"],
  previous: ["left", "chevron", "arrow"],
  forward: ["right", "chevron", "arrow", "redo"],
  back: ["left", "arrow", "chevron", "undo"],
  exit: ["logout", "door", "leave", "x"],
  done: ["check", "done", "verified"],
  success: ["check", "verify", "verified", "badge"],
  error: ["alert", "warning", "bug", "x"],
  warn: ["alert", "warning", "triangle"],
  warning: ["alert", "warning", "triangle"],
  info: ["info", "information", "circle"],
  help: ["help", "question", "lifebuoy"],
  money: ["dollar", "wallet", "coins", "coin", "banknote", "currency", "cash", "credit"],
  pay: ["credit", "wallet", "dollar", "receipt", "banknote"],
  payment: ["credit", "wallet", "dollar", "receipt", "banknote"],
  checkout: ["cart", "shopping", "credit", "bag"],
  like: ["heart", "thumbs", "star"],
  love: ["heart", "sparkles"],
  favorite: ["star", "heart", "bookmark"],
};

const PACK_PRIORITY: Record<string, number> = {
  Lu: 6,
  Ta: 5,
  Hi: 4,
  Ic: 3,
  Fe: 2,
  My: 1,
};

function damerauLevenshtein(a: string, b: string, maxDist = 2): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const al = a.length;
  const bl = b.length;
  const dp: number[][] = Array.from({ length: al + 1 }, () =>
    new Array<number>(bl + 1).fill(0)
  );
  for (let i = 0; i <= al; i++) dp[i][0] = i;
  for (let j = 0; j <= bl; j++) dp[0][j] = j;
  for (let i = 1; i <= al; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[al][bl];
}

function getKnownVocabulary(list: ParsedIcon[]): string[] {
  const set = new Set<string>();
  for (const icon of list) {
    for (const w of icon.words) {
      if (w.length >= 3) set.add(w);
    }
  }
  for (const k of Object.keys(INTENT_PHRASES)) {
    if (k.length >= 3) set.add(k);
  }
  for (const k of Object.keys(INTENT_SYNONYMS)) {
    if (k.length >= 3) set.add(k);
  }
  return Array.from(set);
}

let cachedVocab: string[] | null = null;

function resolveFuzzyToken(tok: string, list: ParsedIcon[]): string | null {
  if (tok.length < 4) return null;
  if (!cachedVocab) cachedVocab = getKnownVocabulary(list);
  const maxDist = tok.length >= 7 ? 2 : 1;
  let best: string | null = null;
  let bestDist = maxDist + 1;
  for (const cand of cachedVocab) {
    if (Math.abs(cand.length - tok.length) > maxDist) continue;
    const d = damerauLevenshtein(tok, cand, maxDist);
    if (d < bestDist) {
      bestDist = d;
      best = cand;
      if (d === 1) break;
    }
  }
  return best;
}

function matchesPhrase(icon: ParsedIcon, phrase: string): number {
  const pWords = phrase.split(" ");
  const { words, stems } = icon;
  if (pWords.length === 1) {
    const pw = pWords[0];
    const ps = stemWord(pw);
    if (words.length === 1 && (words[0] === pw || stems[0] === ps)) return 2.2;
    if (words[0] === pw || stems[0] === ps) return 1.5;
    if (words.includes(pw) || stems.includes(ps)) return 1.15;
    return 0;
  }
  // Multi-word phrase: all phrase words must appear in icon words/stems.
  let exactHits = 0;
  for (const pw of pWords) {
    const ps = stemWord(pw);
    if (words.includes(pw) || stems.includes(ps)) {
      exactHits++;
    } else {
      return 0;
    }
  }
  // Exact same word count (e.g., "chart bar" matching ChartBarLu) gets highest boost.
  return exactHits === words.length ? 2.0 : 1.4;
}

function scoreSingleToken(icon: ParsedIcon, rawTok: string): number {
  const tok = normalizeWord(rawTok);
  const stem = stemWord(rawTok);
  const { words, stems, base } = icon;

  let best = 0;

  // 1. Exact full icon name match (e.g. "chart", "charts" -> Chart, "sale" -> Sale)
  if (base === tok || base === stem) best = Math.max(best, 420);

  // 2. Exact word/stem icon match (always outranks synonym/concept expansions)
  if (words.length === 1 && (words[0] === tok || stems[0] === stem)) {
    best = Math.max(best, 400);
  } else if (words[0] === tok || stems[0] === stem) {
    best = Math.max(best, 350);
  } else if (words.includes(tok) || stems.includes(stem)) {
    best = Math.max(best, 325);
  }

  // 3. Curated phrase-level intent matches (handles sales, revenue, analytics, back, etc.)
  const phrases = INTENT_PHRASES[rawTok] ?? INTENT_PHRASES[tok] ?? INTENT_PHRASES[stem];
  if (phrases) {
    for (let idx = 0; idx < phrases.length; idx++) {
      const m = matchesPhrase(icon, phrases[idx]);
      if (m > 0) {
        const baseScore = 310 - idx * 14;
        best = Math.max(best, Math.round(baseScore * (m >= 2 ? 1.08 : m >= 1.4 ? 0.92 : 0.72)));
      }
    }
  }

  // 4. Synonym word matches (real word/stem boundaries only — never substrings!)
  const syns = INTENT_SYNONYMS[rawTok] ?? INTENT_SYNONYMS[tok] ?? INTENT_SYNONYMS[stem];
  if (syns) {
    for (let idx = 0; idx < syns.length; idx++) {
      const s = syns[idx];
      const ss = stemWord(s);
      if (words.length === 1 && (words[0] === s || stems[0] === ss)) {
        best = Math.max(best, 300 - idx * 10);
      } else if (words[0] === s || stems[0] === ss) {
        best = Math.max(best, 205 - idx * 8);
      } else if (words.includes(s) || stems.includes(ss)) {
        best = Math.max(best, 150 - idx * 6);
      }
    }
  }

  // 5. Prefix match on real word boundaries (only for tokens >= 3 chars to avoid noise)
  if (tok.length >= 3) {
    if (words[0]?.startsWith(tok) || stems[0]?.startsWith(stem)) {
      best = Math.max(best, 120);
    } else if (words.some((w) => w.startsWith(tok)) || stems.some((w) => w.startsWith(stem))) {
      best = Math.max(best, 85);
    }
  }

  return best;
}

function finalizeScore(icon: ParsedIcon, rawScore: number): number {
  if (rawScore <= 0) return 0;
  return (
    rawScore +
    Math.max(0, 60 - icon.words.length * 14) +
    Math.max(0, 20 - icon.base.length * 0.5) +
    (PACK_PRIORITY[icon.pack] ?? 0)
  );
}

function runQuery(list: ParsedIcon[], tokens: string[]): { name: string; score: number }[] {
  const joined = tokens.map(stemWord).join("");
  const fullPhrase = tokens.join(" ");
  const exactPhraseHints = INTENT_PHRASES[fullPhrase];

  const andMatches: { name: string; score: number }[] = [];
  const orMatches: { name: string; score: number }[] = [];

  for (const icon of list) {
    let total = 0;
    let matchedCount = 0;
    let exactTokenCount = 0;

    if (icon.base === joined || icon.base === tokens.join("")) {
      total += 420;
    }

    if (exactPhraseHints) {
      for (let idx = 0; idx < exactPhraseHints.length; idx++) {
        const m = matchesPhrase(icon, exactPhraseHints[idx]);
        if (m > 0) {
          total = Math.max(total, Math.round((360 - idx * 16) * (m >= 2 ? 1.05 : 0.9)));
          matchedCount = tokens.length;
        }
      }
    }

    for (const tok of tokens) {
      const s = scoreSingleToken(icon, tok);
      if (s > 0) {
        total += s;
        matchedCount++;
        const norm = normalizeWord(tok);
        const st = stemWord(tok);
        if (
          icon.words.includes(tok) ||
          icon.words.includes(norm) ||
          icon.stems.includes(st)
        ) {
          exactTokenCount++;
        }
      }
    }

    if (matchedCount === 0) continue;

    // Strongly favor icons that literally contain all exact query words (e.g. "line chart" -> ChartLineLu).
    if (!exactPhraseHints) {
      if (tokens.length > 1 && exactTokenCount === tokens.length) {
        total += 220;
      } else if (tokens.length > 1 && exactTokenCount > 0) {
        total += exactTokenCount * 60;
      }
    }

    if (matchedCount >= tokens.length) {
      andMatches.push({ name: icon.name, score: finalizeScore(icon, total) });
    } else if (tokens.length > 1) {
      // Partial match for multi-word queries (e.g. "revenue dashboard")
      orMatches.push({
        name: icon.name,
        score: finalizeScore(icon, total * (matchedCount / tokens.length) * 0.7),
      });
    }
  }

  const results = andMatches.length > 0 ? andMatches : orMatches;
  results.sort((a, b) => b.score - a.score);
  return results;
}

export function searchParsedIcons(
  list: ParsedIcon[],
  rawQuery: string,
  limit = 300
): { icons: string[]; total: number } {
  const lower = rawQuery.trim().toLowerCase();
  if (!lower) return { icons: [], total: 0 };

  const allTokens = lower.split(/[\s\-_/]+/).filter(Boolean);
  const meaningful = allTokens.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningful.length > 0 ? meaningful : allTokens;

  let scored = runQuery(list, tokens);

  // Fuzzy typo fallback (only if exact/stem/intent returned nothing)
  if (scored.length === 0) {
    const corrected = tokens.map((tok) => {
      if (list.some((icon) => scoreSingleToken(icon, tok) > 0)) return tok;
      return resolveFuzzyToken(tok, list) ?? tok;
    });
    const changed = corrected.some((t, i) => t !== tokens[i]);
    if (changed) {
      scored = runQuery(list, corrected);
    }
  }

  return {
    icons: scored.slice(0, limit).map((item) => item.name),
    total: scored.length,
  };
}
