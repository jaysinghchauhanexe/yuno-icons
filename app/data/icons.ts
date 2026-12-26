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
    /(?:^|[:_-])(arrow|arrows|chevron|chevrons|caret|corner|move|swap|refresh|rotate|repeat|shuffle|undo|redo|expand|collapse|minimize|maximize|external|logout|login|upload|download)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Arrows";
  }
  if (
    /(?:^|[:_-])(brand|github|gitlab|twitter|facebook|instagram|youtube|linkedin|discord|slack|figma|apple|android|google|chrome|safari|firefox|windows|linux|reddit|tiktok|twitch|spotify|telegram|whatsapp|stripe|paypal|amazon|meta|notion|vercel|docker|react|vue|angular|node|python|typescript|javascript)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Brand & Social";
  }
  if (
    /(?:^|[:_-])(shop|shopping|cart|bag|basket|credit|card|dollar|euro|pound|yen|currency|coin|coins|wallet|receipt|percent|gift|truck|store|tag|tags|barcode|package|box|award|trophy|briefcase|building|crown|chart|graph|trending|bank|money|invoice|discount|sale|ticket)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Commerce";
  }
  if (
    /(?:^|[:_-])(mail|email|message|messages|chat|bell|notification|phone|call|send|inbox|megaphone|at|book|share|comment|comments|reply|forward|rss|voicemail|newsletter)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Communication";
  }
  if (
    /(?:^|[:_-])(camera|video|music|audio|play|pause|stop|volume|mute|mic|microphone|headphone|headphones|image|photo|gallery|film|movie|aperture|airplay|gamepad|radio|speaker|disc|podcast|record|subtitle|tv|cast)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Media";
  }
  if (
    /(?:^|[:_-])(file|files|folder|folders|document|archive|clipboard|copy|paste|note|notes|notebook|pdf|zip|page|pages|paper|trash|delete|save|bookmark|paperclip)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Files & Folders";
  }
  if (
    /(?:^|[:_-])(code|coding|git|branch|commit|merge|terminal|console|command|database|server|cpu|chip|bug|cloud|api|webhook|binary|brackets|braces|regex|syntax|sdk|package|npm|layers|link|plug|script|wrench|tool|hammer)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Development";
  }
  if (
    /(?:^|[:_-])(lock|unlock|shield|key|keys|eye|fingerprint|password|auth|security|safe|verify|verified|scan|qr|firewall|incognito|privacy|badge)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Security";
  }
  if (
    /(?:^|[:_-])(user|users|person|people|account|profile|avatar|contact|team|group|member|guest|smile|frown|hand|heart|accessibility|id)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Users";
  }
  if (
    /(?:^|[:_-])(device|devices|phone|mobile|smartphone|tablet|laptop|desktop|monitor|screen|keyboard|mouse|printer|watch|usb|bluetooth|wifi|signal|battery|router|harddrive|drive|memory|ssd|webcam|gamepad)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Devices";
  }
  if (
    /(?:^|[:_-])(sun|moon|star|stars|cloud|rain|snow|wind|storm|lightning|bolt|zap|flame|fire|leaf|tree|flower|plant|water|droplet|wave|mountain|thermometer|umbrella|rainbow|snowflake|sparkles)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Weather & Nature";
  }
  if (
    /(?:^|[:_-])(map|pin|location|marker|compass|navigation|globe|world|earth|route|road|car|bus|train|plane|flight|ship|bike|bicycle|rocket|anchor|flag|hotel|home|compass|radar|target)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Maps & Travel";
  }
  if (
    /(?:^|[:_-])(circle|square|triangle|rectangle|hexagon|pentagon|octagon|diamond|polygon|shape|dot|line|grid|plus|minus|x|check|hash|asterisk|infinity|ring)(?:$|[:_-])/.test(
      n
    )
  ) {
    return "Shapes";
  }
  return "Interface";
}
