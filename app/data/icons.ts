export type IconCategory =
  | "Interface"
  | "Arrows"
  | "Commerce"
  | "Communication"
  | "Media"
  | "Files & Folders"
  | "Development"
  | "Security"
  | "Users"
  | "Devices"
  | "Weather & Nature"
  | "Maps & Travel"
  | "Shapes"
  | "Brand & Social";

export const ICON_CATEGORIES: ("All" | IconCategory)[] = [
  "All",
  "Interface",
  "Arrows",
  "Commerce",
  "Communication",
  "Media",
  "Files & Folders",
  "Development",
  "Security",
  "Users",
  "Devices",
  "Weather & Nature",
  "Maps & Travel",
  "Shapes",
  "Brand & Social",
];

export function inferCategory(name: string): IconCategory {
  const n = name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
  if (
    /(?:^|[:_-])(brand|github|gitlab|twitter|facebook|instagram|youtube|linkedin|discord|slack|figma|apple|android|google|chrome|safari|firefox|windows|linux|reddit|tiktok|twitch|spotify|telegram|whatsapp|stripe|paypal|amazon|meta|notion|vercel|docker|react|vue|angular|node|python|typescript|javascript|openai|anthropic|framer|tailwind|nodejs|vscode|behance|dribbble|medium|bluesky|threads|snapchat|pinterest)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Brand & Social";
  }
  if (
    /(?:^|[:_-])(arrow|arrows|chevron|chevrons|caret|carets|corner|move|swap|refresh|rotate|repeat|shuffle|undo|redo|expand|collapse|minimize|maximize|external|logout|login|upload|download|iteration|waypoints)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Arrows";
  }
  if (
    /(?:^|[:_-])(shop|shopping|cart|bag|basket|credit|card|dollar|euro|pound|yen|ruble|lira|rupee|franc|currency|coin|coins|wallet|receipt|percent|gift|truck|store|tag|tags|barcode|package|box|award|trophy|briefcase|building|crown|chart|graph|trending|bank|money|invoice|discount|sale|ticket|tickets|gem|badge|utensils|coffee|beer|wine|cupcake|candy|beef|cookie|cake|pizza|soup|salad|bottle|milk|chef|bakery|restaurant|hamburger|sandwich|donut|croissant|popsicle|lollipop|popcorn)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Commerce";
  }
  if (
    /(?:^|[:_-])(mail|email|message|messages|chat|bell|notification|phone|call|send|inbox|megaphone|at|book|share|comment|comments|reply|forward|rss|voicemail|newsletter|quote|speech|translate|languages)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Communication";
  }
  if (
    /(?:^|[:_-])(camera|video|music|audio|play|pause|stop|volume|mute|mic|microphone|headphone|headphones|image|photo|gallery|film|movie|aperture|airplay|gamepad|radio|speaker|disc|podcast|record|subtitle|tv|cast|clef|drum|guitar|piano|projector|clapperboard|album|cassette|turntable|videotape|picture|paint|paintbrush|palette|brush|wand|sparkles|party|confetti|balloon)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Media";
  }
  if (
    /(?:^|[:_-])(file|files|folder|folders|document|archive|clipboard|copy|paste|note|notes|notebook|pdf|zip|page|pages|paper|trash|delete|save|bookmark|paperclip|calendar|list|table|scroll|newspaper|presentation|kanban|timeline|sticky|sticker|stamp|pen|pencil|eraser|highlighter)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Files & Folders";
  }
  if (
    /(?:^|[:_-])(code|coding|git|branch|commit|merge|terminal|console|command|database|server|cpu|chip|bug|api|webhook|binary|brackets|braces|regex|syntax|sdk|package|npm|layers|link|plug|unplug|script|wrench|tool|hammer|screwdriver|trowel|ruler|cog|bot|flask|microscope|atom|dna|circuit|workflow|diagram|variable|test|tube|toolbox|shovel|axe|pickaxe|drill|anvil)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Development";
  }
  if (
    /(?:^|[:_-])(lock|unlock|shield|key|keys|eye|fingerprint|password|auth|security|safe|verify|verified|scan|qr|firewall|incognito|privacy|vault|siren|cctv|sensor)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Security";
  }
  if (
    /(?:^|[:_-])(user|users|person|people|account|profile|avatar|contact|team|group|member|guest|smile|frown|hand|heart|accessibility|id|face|brain|baby|wheelchair|handshake|footprints|venus|mars|transgender|skull|ghost|stethoscope|syringe|pill|bandage|hospital)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Users";
  }
  if (
    /(?:^|[:_-])(device|devices|phone|mobile|smartphone|tablet|laptop|desktop|monitor|screen|keyboard|mouse|printer|watch|usb|bluetooth|wifi|signal|battery|router|harddrive|drive|memory|ssd|webcam|gamepad|clock|alarm|timer|stopwatch|port|lamp|fan|power|touchpad|joystick|calculator|flashlight|nfc|battery|charger|plug|radio)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Devices";
  }
  if (
    /(?:^|[:_-])(sun|moon|star|stars|cloud|rain|snow|wind|storm|lightning|bolt|zap|flame|fire|leaf|tree|trees|flower|plant|water|droplet|wave|waves|mountain|thermometer|umbrella|rainbow|snowflake|zodiac|fish|bird|cat|dog|rabbit|turtle|worm|feather|paw|bone|egg|wheat|carrot|cherry|citrus|grape|banana|mushroom|sprout|clover|palm|pine|volcano|tornado|sunrise|sunset|air|squirrel|snail|shell|shrimp|rat|panda|owl|lobster)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Weather & Nature";
  }
  if (
    /(?:^|[:_-])(map|pin|location|locate|marker|compass|navigation|globe|world|earth|route|road|car|bus|train|tram|plane|flight|ship|bike|bicycle|rocket|anchor|flag|hotel|home|house|radar|target|church|castle|tower|tent|bridge|parking|fuel|traffic|telescope|binoculars|luggage|passport|taxi|tractor|scooter|trailer|ambulance|helicopter|sailboat|submarine|university|warehouse|factory|school)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Maps & Travel";
  }
  if (
    /(?:^|[:_-])(circle|square|squares|triangle|rectangle|hexagon|pentagon|octagon|diamond|polygon|shape|dot|line|grid|plus|minus|x|check|hash|asterisk|infinity|ring|oval|torus|cone|cylinder|cube|pyramid|dashed|letter|pilcrow|equal|ball|chess|dice|spade|club|trophy|medal)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Shapes";
  }
  return "Interface";
}
