import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { companionText } from "../companion-i18n";
import { useConfirmGate } from "../confirmGate";
import type { TranslationKey } from "../i18n";
import { asleep, useNews, useSeen, type News } from "../pet/news";
import { PetCanvas } from "../pet/PetCanvas";
import type { PetMood, PetName } from "../pet/pets";
import type { HomeDeckConfig } from "../types/config";
import type { Room } from "../types/discovery";
import type { HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";

export const PET_NAMES: Record<PetName, string> = { waffle: "Waffle", mochi: "Mochi", pesto: "Pesto", nook: "Nook", deck: "Deck", phon: "Phon" };
const BRIEF_MS = 60_000;
const GLAD_MS = 4500;
/** A suggestion nobody answers leaves the corner, and comes back later. */
const TIP_MS = 3 * 60_000;
const TIP_AGAIN = 60 * 60_000;
const STATUS_MS = 9000;
const SNOOZE = 10 * 60_000;
/** Minutes between one suggestion and the next. */
const PACE = { calm: 60, normal: 20, lively: 1 };
let quietUntil = 0;

/** The virtual assistant. On the clock screen it keeps the time company; over the panel it only comes to a corner
 * when there is something to tell (in the Kids layout it stays). */
export function Companion({ clock, config, hass, language, onDismiss, rooms, t }: { clock: boolean; config: HomeDeckConfig; hass: HomeAssistant; language?: string; onDismiss: () => void; rooms: Room[]; t: (key: TranslationKey) => string }) {
  const { companion } = config;
  const say = companionText(language);
  const { silent, add, learn } = useSeen();
  const { news, status } = useNews(config, hass, rooms, language, t, silent);
  // What can't wait comes first. A suggestion comes when nothing else is going on and keeps its distance from the
  // one before; on the clock, those that are only nice to know come after the ones to act on.
  const tips = news.filter((item) => item.tip);
  const list = [...news.filter((item) => !item.tip), ...(clock ? [...tips].sort((a, b) => Number(Boolean(a.brief)) - Number(Boolean(b.brief))) : tips)];
  const [picked, setPicked] = useState<string | null>(null);
  const first: News | undefined = list[0] && (!list[0].tip || Date.now() >= quietUntil) ? list[0] : undefined;
  const top: News | undefined = first && first.mood !== "danger" ? list.find((item) => item.key === picked) ?? first : first;
  const drop = (item: News, hush?: number) => { add(item.keys ?? [item.key], hush); setPicked(null); if (item.tip) quietUntil = Date.now() + PACE[companion.pace] * 60_000; };
  const place = clock ? (companion.clock ? "clock" : null) : companion.corner ? "corner" : null;

  // What was open got closed, by the button or by somebody: it says so for a moment.
  const last = useRef<News | undefined>(undefined);
  const [glad, setGlad] = useState<News | null>(null);
  const open = top && ["garage", "door", "lock"].includes(top.mood) ? top : undefined;
  useEffect(() => {
    const was = last.current;
    last.current = open;
    if (!was || was.key === open?.key) return;
    const state = hass.states[was.key.split(":")[1]]?.state;
    if (["closed", "locked", "off"].includes(state ?? "")) setGlad({ ...was, title: say(was.mood === "lock" ? "locked" : "closed"), line: was.title });
  }, [open?.key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!glad) return; const timer = window.setTimeout(() => setGlad(null), GLAD_MS); return () => window.clearTimeout(timer); }, [glad]);
  const urgent = top?.mood === "danger";
  const joy = glad && !urgent ? glad : null;

  // News that is only nice to know leaves the corner by itself.
  const brief = place === "corner" && top && (top.brief || top.tip) ? top.key : null;
  useEffect(() => { if (!brief) return; const timer = window.setTimeout(() => { if (top) drop(top, top.brief ? undefined : TIP_AGAIN); }, top?.brief ? BRIEF_MS : TIP_MS); return () => window.clearTimeout(timer); }, [brief]); // eslint-disable-line react-hooks/exhaustive-deps

  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => { if (!busy) return; const timer = window.setTimeout(() => setBusy(null), 30_000); return () => window.clearTimeout(timer); }, [busy]);
  const { pending, gate } = useConfirmGate(Boolean(top?.act?.ask));
  const act = () => {
    const job = top?.act;
    if (!top || !job) return;
    gate(top.key, () => {
      setBusy(top.key);
      const free = () => setBusy((now) => (now === top.key ? null : now));
      void job.run().then(() => {
        if (!job.instant) return; // the device says when
        free(); drop(top); learn(top.subjects ?? [], true);
        setGlad({ ...top, title: say("done"), line: top.title });
      }).catch(free);
    });
  };

  const anchor = useRef<HTMLSpanElement>(null);
  const [shell, setShell] = useState<Element | null>(null);
  useEffect(() => { setShell(anchor.current?.closest(".app-shell") ?? null); }, []);
  const [works, setWorks] = useState(true);
  const [tall, setTall] = useState(() => innerHeight > innerWidth);
  useEffect(() => { const turn = () => setTall(innerHeight > innerWidth); window.addEventListener("resize", turn); return () => window.removeEventListener("resize", turn); }, []);

  // A touch tells how the home is.
  const [asked, setAsked] = useState(false);
  useEffect(() => { if (!asked) return; const timer = window.setTimeout(() => setAsked(false), STATUS_MS); return () => window.clearTimeout(timer); }, [asked]);
  const told: News | undefined = joy ?? top ?? (asked ? { key: "status", mood: "idle", ...status } : undefined);
  const kids = config.view_mode === "kids";
  const shown = place && (told || place === "clock" || kids);
  const night = place === "clock" && !companion.off.includes("night") && asleep(new Date(), companion);
  const mood: PetMood = told?.mood ?? (night ? "night" : "idle");
  const name = companion.name || PET_NAMES[companion.pet];
  const busyNow = Boolean(top && busy === top.key);
  // The balloon comes out of its head, and moves aside to stay on the screen.
  const [head, setHead] = useState<[number, number]>([0.5, 0.2]);
  const balloon = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = balloon.current;
    if (!element) return;
    // Nothing of it goes past the top of the screen either.
    const above = (element.offsetParent?.getBoundingClientRect().top ?? 0) + element.offsetTop;
    element.style.setProperty("--down", `${Math.max(0, Math.round(8 - above))}px`);
    element.style.setProperty("--aside", "0px");
    const width = element.offsetWidth, middle = (element.offsetParent?.getBoundingClientRect().left ?? 0) + element.offsetLeft;
    const aside = Math.max(12 - (middle - width / 2), Math.min(0, innerWidth - 12 - (middle + width / 2)));
    element.style.setProperty("--aside", `${Math.round(Math.max(-width / 2 + 34, Math.min(width / 2 - 34, aside)))}px`);
  });
  const says = told && <div className={`hd-pet__says${urgent ? " hd-pet__says--alarm" : ""}`} key={told.key} ref={balloon} role={urgent ? "alert" : "status"}>
    <div className="hd-pet__text"><strong>{told.title}</strong>{told.line && <span>{told.line}</span>}</div>
    {!joy && top && <div className="hd-pet__do">
      {top.act && <button className="hd-pet__act" disabled={busyNow} onClick={act} type="button">{busyNow ? top.act.busy : pending === top.key ? say("sure") : top.act.label}</button>}
      {top.snooze && <button className="hd-pet__later" onClick={() => drop(top, SNOOZE)} type="button">{say("snooze")}</button>}
      {!top.snooze && <button aria-label={say("gotIt")} className="hd-pet__ok" onClick={() => { drop(top); if (top.subjects) learn(top.subjects, false); }} type="button">{top.act ? <HDIcon name="close" size={16} /> : null}<span>{say("gotIt")}</span></button>}
    </div>}
    {!joy && top && list.length > 1 && !urgent && <button className="hd-pet__more" onClick={() => setPicked(list[(list.indexOf(top) + 1) % list.length].key)} type="button">{say("more", { n: String(list.length - 1) })}<HDIcon name="chevron" size={13} /></button>}
  </div>;
  return <>
    <span hidden ref={anchor} />
    {shown && shell && createPortal(<div className={`hd-pet hd-pet--${place} hd-pet--${companion.side}${told ? " hd-pet--tells" : ""}${kids ? " hd-pet--kids" : ""}`}>
      <div className="hd-pet__body" style={{ "--head-x": `${head[0] * 100}%`, "--head-y": `${head[1] * 100}%` } as CSSProperties}>
        {works && <PetCanvas done={Boolean(joy)} key={place} label={name} mood={mood} onHead={(x, y) => setHead((now) => (Math.abs(now[0] - x) + Math.abs(now[1] - y) < 0.002 ? now : [x, y]))} onMiss={place === "clock" ? onDismiss : undefined} onPet={() => { if (!told) setAsked(true); }} onReady={setWorks} pet={companion.pet} view={place === "clock" ? (tall ? { wide: 4.9 } : { tall: 4.6, wide: 4.8 }) : kids && !told ? { tall: 3.1, wide: 2.8 } : mood === "rain" ? { tall: 4.3 } : undefined} />}
        {says}
      </div>
    </div>, shell)}
  </>;
}
