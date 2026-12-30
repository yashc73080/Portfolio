import { useId } from "react";

/*
 * A made-up city drawn as SVG. Street and building positions come from a
 * seeded generator, so the server and the browser always draw the same map.
 */
const WIDTH = 1600;
const HEIGHT = 900;

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function district(seed: number, degrees: number, originX: number, originY: number) {
  const random = seeded(seed);
  const angle = (degrees * Math.PI) / 180;
  const at = (u: number, v: number) => {
    const x = originX + u * Math.cos(angle) - v * Math.sin(angle);
    const y = originY + u * Math.sin(angle) + v * Math.cos(angle);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  const lines = (step: number) => {
    const out = [-900];
    while (out[out.length - 1] < 900) {
      out.push(out[out.length - 1] + step * (0.7 + random() * 0.75));
    }
    return out;
  };
  const columns = lines(104);
  const rows = lines(72);

  const streets = [
    ...columns.map((u) => `M${at(u, -900)}L${at(u, 900)}`),
    ...rows.map((v) => `M${at(-900, v)}L${at(900, v)}`),
  ].join("");

  let buildings = "";
  for (let c = 0; c < columns.length - 1; c++) {
    for (let r = 0; r < rows.length - 1; r++) {
      if (random() > 0.42) continue;
      const [left, right] = [columns[c] + 12, columns[c + 1] - 12];
      const [top, bottom] = [rows[r] + 12, rows[r + 1] - 12];
      const split = left + (right - left) * (0.35 + random() * 0.4);
      const depth = top + (bottom - top) * (0.5 + random() * 0.5);
      buildings += `M${at(left, top)}L${at(split - 4, top)}L${at(split - 4, depth)}L${at(left, depth)}Z`;
      if (random() > 0.4) {
        buildings += `M${at(split + 4, top)}L${at(right, top)}L${at(right, bottom)}L${at(split + 4, bottom)}Z`;
      }
    }
  }
  return { streets, buildings };
}

const WEST = district(41, -13, 620, 450);
const EAST = district(97, 21, 1360, 450);

const RIVER =
  "M1000 -60C1010 90 1130 170 1128 320S965 520 985 680S1150 850 1160 980";
const FOREST =
  "M1204 372C1215 322 1290 312 1345 330S1408 402 1372 440S1262 470 1226 446S1196 408 1204 372Z";
const LAKE =
  "M902 350C920 318 985 314 1018 332S1048 388 1012 402S925 412 904 392S892 368 902 350Z";
const GREEN =
  "M1210 120L1335 160L1300 262L1178 222Z M560 90L690 60L712 150L582 182Z M280 560L440 520L470 640L310 684Z";

const HIGHWAY = "M-20 260C240 300 520 330 780 250S1190 60 1640 130";

const TREES = (() => {
  const random = seeded(7);
  let path = "";
  for (let i = 0; i < 34; i++) {
    const turn = random() * Math.PI * 2;
    const reach = Math.sqrt(random());
    const x = 1296 + Math.cos(turn) * reach * 78;
    const y = 388 + Math.sin(turn) * reach * 58;
    if (Math.abs(y - 387) < 20 && Math.abs(x - 1293) < 74) continue;
    const r = 4 + random() * 5;
    path += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
  }
  return path;
})();

export function MapBackdrop({
  viewBox = `0 0 ${WIDTH} ${HEIGHT}`,
  labels = true,
}: {
  viewBox?: string;
  labels?: boolean;
}) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      <defs>
        <clipPath id={`${id}west`}>
          <path d="M-100 -100H1000C1010 90 1130 170 1128 320S965 520 985 680S1150 850 1160 1000H-100Z" />
        </clipPath>
        <clipPath id={`${id}east`}>
          <path d="M1700 -100H1000C1010 90 1130 170 1128 320S965 520 985 680S1150 850 1160 1000H1700Z" />
        </clipPath>
        <path id={`${id}flow`} d={RIVER} />
        <path id={`${id}highway`} d={HIGHWAY} />
      </defs>

      <rect x="-400" y="-400" width="2400" height="1700" className="fill-land" />
      {[
        { side: "west", ...WEST },
        { side: "east", ...EAST },
      ].map(({ side, streets, buildings }) => (
        <g key={side} clipPath={`url(#${id}${side})`}>
          <path d={buildings} className="fill-building" />
          <path d={streets} className="stroke-road" strokeWidth="7" fill="none" />
        </g>
      ))}

      <path d={GREEN} className="fill-park" strokeLinejoin="round" />
      <path d={FOREST} className="fill-park" />
      <path d={TREES} className="fill-park-tree" />
      <path d={LAKE} className="fill-water" />
      <use href={`#${id}flow`} className="stroke-water" strokeWidth="92" fill="none" />

      <g fill="none" strokeLinecap="round">
        <path
          d="M-20 700C260 640 420 480 700 480S1080 520 1240 526S1500 440 1640 390"
          className="stroke-road"
          strokeWidth="15"
        />
        <path
          d="M840 -20C850 150 900 330 890 480S960 800 940 930"
          className="stroke-road"
          strokeWidth="13"
        />
        <use
          href={`#${id}highway`}
          className="stroke-highway-edge"
          strokeWidth="20"
        />
        <use href={`#${id}highway`} className="stroke-highway" strokeWidth="14" />
      </g>

      {/* Small screens scale the map down too far for these to be readable. */}
      <g className={labels ? "hidden xl:block" : "hidden"}>
        <g className="fill-water-label font-semibold italic">
          <text className="text-[21px]" dy="7" letterSpacing="2.5">
            <textPath href={`#${id}flow`} startOffset="68%">
              Gradient Descent
            </textPath>
          </text>
          <text x="969" y="368" textAnchor="middle" className="text-[16px]">
            Local Minimum
          </text>
        </g>
        <text
          x="1293"
          y="393"
          textAnchor="middle"
          className="fill-park-label text-[17px] font-bold"
        >
          Random Forest
        </text>
      </g>
    </svg>
  );
}
