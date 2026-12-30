// Inline SVG icons. Interface glyphs come from Lucide (ISC licence); logos are
// Font Awesome Free brand marks (CC BY 4.0, https://fontawesome.com/license/free).
// Callers still pass the old Font Awesome class names ("fas fa-briefcase"), so
// the content in data.js reads the same. The <i> wrapper keeps every existing
// `... i { }` rule in theme.css working: the SVG is 1em square and uses
// currentColor, so font-size and color still size and tint it.
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Award, Book, BookOpen, Bot, Box, Briefcase,
  Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CircleCheck, CodeXml, Cog, Copy,
  CornerDownLeft, Database, ExternalLink, FolderOpen, Gamepad2, GitBranch, GraduationCap, Hash,
  HeartPulse, History, House, Landmark, Laptop, Layers, LoaderCircle, Lock, Mail, MapPin,
  Moon, Network, Pause, Phone, Play, Plug, Quote, ReceiptText, Rocket, RotateCcw, RotateCw,
  Rows3, Search, Send, Server, ShieldCheck, Signature, Smartphone, Star, Sun, Terminal,
  TestTube, Toolbox, Trash2, VenetianMask, Wand, WandSparkles, Workflow, Wrench, X, Zap,
} from "lucide-react";
import {
  faDocker, faGitAlt, faGithub, faGooglePlay, faInstagram, faLinkedinIn, faReact, faSpotify,
  faWhatsapp, faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

const GLYPHS = {
  "fa-arrow-down": ArrowDown,
  "fa-arrow-left": ArrowLeft,
  "fa-arrow-right": ArrowRight,
  "fa-arrow-turn-down": CornerDownLeft,
  "fa-arrow-up": ArrowUp,
  "fa-arrow-up-right-from-square": ExternalLink,
  "fa-book": Book,
  "fa-book-open": BookOpen,
  "fa-bolt": Zap,
  "fa-briefcase": Briefcase,
  "fa-certificate": Award,
  "fa-check": Check,
  "fa-check-circle": CircleCheck,
  "fa-chevron-down": ChevronDown,
  "fa-chevron-left": ChevronLeft,
  "fa-chevron-right": ChevronRight,
  "fa-chevron-up": ChevronUp,
  "fa-circle-notch": LoaderCircle,
  "fa-clock-rotate-left": History,
  "fa-code": CodeXml,
  "fa-code-branch": GitBranch,
  "fa-cogs": Cog,
  "fa-copy": Copy,
  "fa-cube": Box,
  "fa-database": Database,
  "fa-diagram-project": Workflow,
  "fa-envelope": Mail,
  "fa-file-invoice": ReceiptText,
  "fa-folder-open": FolderOpen,
  "fa-gamepad": Gamepad2,
  "fa-graduation-cap": GraduationCap,
  "fa-hashtag": Hash,
  "fa-heartbeat": HeartPulse,
  "fa-house": House,
  "fa-landmark": Landmark,
  "fa-laptop-code": Laptop,
  "fa-layer-group": Layers,
  "fa-location-dot": MapPin,
  "fa-lock": Lock,
  "fa-magnifying-glass": Search,
  "fa-mobile-alt": Smartphone,
  "fa-moon": Moon,
  "fa-network-wired": Network,
  "fa-paper-plane": Send,
  "fa-pause": Pause,
  "fa-phone": Phone,
  "fa-play": Play,
  "fa-plug": Plug,
  "fa-project-diagram": Workflow,
  "fa-quote-left": Quote,
  "fa-robot": Bot,
  "fa-rocket": Rocket,
  "fa-rotate": RotateCw,
  "fa-rotate-left": RotateCcw,
  "fa-server": Server,
  "fa-shield-alt": ShieldCheck,
  "fa-signature": Signature,
  "fa-star": Star,
  "fa-stream": Rows3,
  "fa-sun": Sun,
  "fa-terminal": Terminal,
  "fa-times": X,
  "fa-toolbox": Toolbox,
  "fa-tools": Wrench,
  "fa-trash-alt": Trash2,
  "fa-user-secret": VenetianMask,
  "fa-vial": TestTube,
  "fa-wand-magic": Wand,
  "fa-wand-magic-sparkles": WandSparkles,
  "fa-xmark": X,
};

export const BRANDS = {
  "fa-docker": faDocker,
  "fa-git-alt": faGitAlt,
  "fa-github": faGithub,
  "fa-google-play": faGooglePlay,
  "fa-instagram": faInstagram,
  "fa-linkedin-in": faLinkedinIn,
  "fa-react": faReact,
  "fa-spotify": faSpotify,
  "fa-whatsapp": faWhatsapp,
  "fa-x-twitter": faXTwitter,
};

const MODIFIERS = new Set(["fa-spin", "fa-fw"]);

export function glyphKey(name) {
  return String(name || "")
    .split(/\s+/)
    .find((c) => c.startsWith("fa-") && !MODIFIERS.has(c));
}

export function brandPath(def) {
  const [w, h, , , path] = def.icon;
  return { w, h, d: Array.isArray(path) ? path.join(" ") : path };
}

export default function Icon({ name, className = "", style }) {
  const key = glyphKey(name);
  const spin = /\bfa-spin\b/.test(name || "");
  const cls = ["ico", spin && "ico-spin", className].filter(Boolean).join(" ");

  const brand = BRANDS[key];
  if (brand) {
    const { w, h, d } = brandPath(brand);
    return (
      <i className={cls} style={style} aria-hidden="true">
        <svg viewBox={`0 0 ${w} ${h}`} width="1em" height="1em" fill="currentColor" focusable="false">
          <path d={d} />
        </svg>
      </i>
    );
  }

  const Glyph = GLYPHS[key];
  if (!Glyph) {
    if (import.meta.env.DEV) console.warn(`Icon: no glyph for "${name}"`);
    return null;
  }
  return (
    <i className={cls} style={style} aria-hidden="true">
      <Glyph size="1em" strokeWidth={2.25} focusable="false" />
    </i>
  );
}
