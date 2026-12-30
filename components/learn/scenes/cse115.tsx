import { at, Box, Coin, Dot, during, G, Line, mix, pickAt, r2, T, track, type Scene } from "../draw";
const ink = "#0c1730", veil = "rgb(12 23 48 / .08)";
const base: Record<string, [string, string]> = { A: ["#e4572e", "#fff"], T: ["#ffcb2e", ink], U: ["#7a2e65", "#fff"], G: ["#0f6b48", "#fff"], C: ["#1f5fbf", "#fff"] };
const Tile = ({ l, x, y, w = 78, h = 78, o = 1, size }: { l: string; x: number; y: number; w?: number; h?: number; o?: number; size?: number }) => <G o={o}><Box x={x} y={y} w={w} h={h} r={16} fill={base[l][0]} /><T x={x} y={y} size={size ?? w * 0.62} w={800} fill={base[l][1]}>{l}</T></G>;

/** Five parts of a cell and what they would be in a computer */
export const cell: Scene = ({ t, c, s }) => {
  const S = [6, 13, 20, 27, 33], now = S.filter((a) => t >= a).length - 1, hot = (i: number) => at(t, S[i], 0.5) * (now === i || t > 36.5 ? 1 : 0.0), rows: [[string, string], [string, string], [number, number]][] = [[["Membrane", "মেমব্রেন"], ["firewall", "ফায়ারওয়াল"], [470, 150]], [["Nucleus", "নিউক্লিয়াস"], ["storage", "স্টোরেজ"], [262, 250]], [["Mitochondria", "মাইটোকন্ড্রিয়া"], ["power supply", "পাওয়ার সাপ্লাই"], [382, 372]], [["Ribosomes", "রাইবোজোম"], ["printers", "প্রিন্টার"], [384, 176]], [["Cytoplasm", "সাইটোপ্লাজম"], ["the space inside", "ভেতরের জায়গা"], [150, 380]]];
  const beat = 1 + 0.008 * Math.sin(t * 1.6), mito = (x: number, y: number, a: number) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-52} y={-27} width={104} height={54} rx={27} fill={hot(2) > 0.5 ? c.accent : "#e98a5b"} stroke={ink} strokeWidth={4} /><path d="M-34 -8q9 20 17 0t17 0t17 0t17 0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>;
  return <>
    <g transform={`translate(${r2(290 * (1 - beat))} ${r2(270 * (1 - beat))}) scale(${r2(beat * 1000) / 1000})`}>
      <path d="M284 42C410 34 520 118 528 250C536 388 440 500 300 502C152 506 44 410 42 274C40 140 146 52 284 42Z" fill={hot(4) > 0.5 ? "#ffcb2e" : "#fff"} stroke={hot(0) > 0.5 ? c.accent : ink} strokeWidth={r2(mix(7, 18, hot(0)))} />
      <Dot x={236} y={246} r={98} fill={hot(1) > 0.5 ? c.accent : "#b9d3e8"} stroke={ink} sw={5} /><path d="M182 226q18 -30 36 0t36 0t36 0M182 262q18 -30 36 0t36 0t36 0" fill="none" stroke={hot(1) > 0.5 ? "#fff" : ink} strokeWidth={6} strokeLinecap="round" />
      {mito(402, 366, -18)}{mito(196, 416, 12)}{mito(424, 246, 74)}
      {[[362, 122], [392, 142], [348, 158], [388, 182], [104, 214], [110, 250], [312, 424], [340, 442], [90, 330], [300, 104]].map(([x, y], i) => <Dot key={i} x={x} y={y} r={mix(9, 14, hot(3))} fill={hot(3) > 0.5 ? c.accent : ink} />)}
    </g>
    <T x={736} y={92} size={36} w={750} o={1 - at(t, 5.8, 0.3)}>{s(["An animal cell", "একটা প্রাণী কোষ"])}</T><T x={736} y={142} size={31} w={550} o={1 - at(t, 5.8, 0.3)}>{s(["as a small computer", "ছোট একটা কম্পিউটার"])}</T>
    {rows.map(([a, b], i) => { const y = 74 + i * 98, h = now === i; return <G key={i} o={at(t, S[i], 0.5)}><Box x={750} y={y} w={380} h={86} r={20} fill={h ? c.accent : "#fff"} /><T x={582} y={y - 17} size={29} w={800} a="start" fill={h ? "#fff" : ink}>{s(a)}</T><T x={582} y={y + 19} size={26} w={550} a="start" fill={h ? "#fff" : "#3f463b"}>{s(b)}</T></G>; })}
  </>;
};

/** Pairs of letters, a backup, and two bits for each */
export const dna: Scene = ({ t, c, s }) => {
  const top = "ATGCCGTA".split(""), pair: Record<string, string> = { A: "T", T: "A", C: "G", G: "C" }, code: Record<string, string> = { A: "00", C: "01", G: "10", T: "11" }, X = (i: number) => 480 + (i - 3.5) * 108, p2 = at(t, 22, 0.7), y1 = mix(190, 150, p2), gone = during(t, 16.4, 19, 0.4);
  return <>
    {top.map((l, i) => { const inA = at(t, 0.4 + i * 0.22, 0.4), a = 6.6 + i * 1.05, b = at(t, a, 0.45), back = 19 + i * 0.28, vis = inA * (1 - gone * (t < back ? 1 : 0)), y2 = mix(y1 + 208, y1 + 176, b); return <g key={i}>
      <Line p={[X(i), y1 + 46, X(i), y1 + 130]} k={at(t, a, 0.4)} stroke={ink} sw={5} dash="3 13" o={1 - p2} /><Tile l={l} x={X(i)} y={y1} w={88} h={88} o={vis} /><Tile l={pair[l]} x={X(i)} y={y2} w={88} h={88} o={b * (1 - p2)} />
      <G o={at(t, 24 + i * 0.75, 0.4)}><Box x={X(i)} y={296} w={mix(92, 104, at(t, 32, 0.6))} h={88} r={16} fill="#fff" stroke={ink} /><T x={X(i)} y={296} size={48} w={800} mono>{code[l]}</T></G></g>; })}
    <T x={480} y={72} size={36} w={650} o={during(t, 0.4, 6)}>{s(["Only four letters: A, C, G, T", "মাত্র চারটা অক্ষর: A, C, G, T"])}</T><T x={480} y={72} size={36} w={650} o={during(t, 6.4, 16)}>{s(["A with T, C with G", "A-র সাথে T, C-র সাথে G"])}</T><T x={480} y={72} size={36} w={650} o={during(t, 16.4, 21.7)}>{s(["Lost one strand? Copy it back.", "একটা হারালে অন্যটা দেখে লেখো।"])}</T>
    <G o={at(t, 32, 0.6)}>{[0, 1].map((b) => <g key={b}><Line p={[X(b * 4) - 46, 372, X(b * 4 + 3) + 46, 372]} k={at(t, 32.4 + b, 0.6)} stroke={c.accent} sw={8} /><T x={(X(b * 4) + X(b * 4 + 3)) / 2} y={422} size={42} w={800} fill={c.accent} o={at(t, 32.8 + b, 0.4)}>{s(["1 byte", "১ বাইট"])}</T></g>)}<T x={480} y={492} size={34} w={650} o={at(t, 35)}>{s(["8 letters = 16 bits = 2 bytes", "৮ অক্ষর = ১৬ বিট = ২ বাইট"])}</T></G>
    <T x={480} y={420} size={34} w={650} o={during(t, 22.6, 31.7)}>A 00 · C 01 · G 10 · T 11</T>
  </>;
};

/** Copy, read in threes, and a chain that grows */
export const protein: Scene = ({ t, c, s }) => {
  const d = "ATGGCTTTTTAA".split(""), X = (i: number) => 118 + i * 62 + Math.floor(i / 3) * 14, mid = (k: number) => X(k * 3 + 1), stops = [21, 25, 29, 35], amino: [string, string][] = [["Met", "#0f6b48"], ["Ala", "#e4572e"], ["Phe", "#7a2e65"]], copy = (i: number) => 6.5 + i * 0.62, move = track(t, [[0, mid(0)], [25, mid(1)], [29, mid(2)], [35, mid(3)]], 0.9), free = at(t, 36.6, 1.4), dy = at(t, 15, 0.8);
  const y1 = mix(170, 60, dy), y2 = mix(300, 356, dy);
  return <>
    <T x={62} y={y1 - 66} size={29} w={700} a="start" o={1 - dy}>{s(["DNA, the source code", "ডিএনএ, মূল কোড"])}</T>
    {d.map((l, i) => <Tile key={i} l={l} x={X(i)} y={y1} w={56} h={64} o={at(t, 0.3 + i * 0.1, 0.4) * mix(1, 0.4, dy)} />)}
    <T x={62} y={y2 + 72} size={29} w={700} a="start" o={at(t, 6.4) * (1 - dy)}>{s(["mRNA, the working copy", "এমআরএনএ, কাজের কপি"])}</T>
    <G o={at(t, 15.2)}><Box x={move} y={y2 - 4} w={226} h={140} r={48} fill="#fff" stroke={ink} sw={6} /><Box x={move} y={y2 + 68} w={176} h={52} r={26} fill={ink} /><T x={move} y={y2 + 68} size={26} w={650} fill="#fff">{s(["ribosome", "রাইবোজোম"])}</T></G>
    {d.map((l, i) => { const k = at(t, copy(i), 0.45); return <Tile key={"m" + i} l={l === "T" ? "U" : l} x={X(i)} y={mix(y1 + 20, y2, k)} w={56} h={64} o={k} />; })}
    {amino.map(([n, f], k) => { const a = stops[k] + 1, here = at(t, a, 0.5), shift = pickAt(t, [[0, 0], [25, 1], [29, 2]]); void shift; const x = mix(mid(k), 300 + k * 118, at(t, a + 0.7, 0.7)) + free * 170, y = mix(y2 - 60, 196, at(t, a, 0.7)) - free * 26; return <g key={n}>{k > 0 && <Line p={[x - 118 + 44, y, x - 44, y]} k={at(t, a + 1.2, 0.3)} stroke={ink} sw={8} />}<Coin x={x} y={y} r={46} size={33} fill={f} ink="#fff" o={here}>{n}</Coin></g>; })}
    {["AUG", "GCU", "UUU", "UAA"].map((w, k) => <T key={w} x={mid(k)} y={492} size={30} w={750} fill={k === 3 ? "#c8321f" : ink} o={at(t, stops[k], 0.4)}>{k === 0 ? s(["start", "শুরু"]) : k === 3 ? s(["stop", "থামো"]) : w}</T>)}
    <T x={480} y={270} size={34} w={750} fill={c.accent} o={at(t, 37.6, 0.5)}>{s(["The protein is ready", "প্রোটিন তৈরি"])}</T>
  </>;
};

/** The scale, four things on it, and what one step is worth */
export const ph: Scene = ({ t, c, s }) => {
  const cols = ["#c8321f", "#d9482a", "#e4572e", "#ec7a35", "#f2a13a", "#f5bf45", "#d6cf55", "#7fb35a", "#4e9d6b", "#3a8c86", "#2f77a3", "#2b63ab", "#3b50a5", "#53409a", "#6a3390"], X = (n: number) => 88 + n * 56, y = 330, low = at(t, 20, 0.7), Y = mix(y, 440, low);
  const Mark = ({ n, a, name, h = 104 }: { n: number; a: number; name: string; h?: number }) => { const k = at(t, a, 0.5); return <G o={k * (1 - low)}><Line p={[X(n), Y - 48, X(n), Y - h]} stroke={ink} sw={5} /><T x={X(n)} y={Y - h - 28 - (1 - k) * 20} size={31} w={750}>{name}</T></G>; };
  const dots = [1, 10, 100, 1000];
  return <>
    {cols.map((f, n) => { const on = pickAt(t, [[0, n === 7], [7, n < 7], [14, n > 7], [20, true]]); return <g key={n} opacity={r2(at(t, n * 0.06, 0.4) * (on ? 1 : 0.35))}><Box x={X(n)} y={Y} w={52} h={72} r={12} fill={f} /><T x={X(n)} y={Y} size={31} w={800} fill="#fff">{n}</T></g>; })}
    <T x={X(1)} y={Y + 72} size={31} w={750} o={at(t, 7) * (1 - low)}>{s(["acid", "অম্ল"])}</T><T x={X(13)} y={Y + 72} size={31} w={750} o={at(t, 14) * (1 - low)}>{s(["base", "ক্ষার"])}</T>
    <Mark n={7} a={1} h={166} name={s(["pure water", "বিশুদ্ধ পানি"])} /><Mark n={2} a={8} name={s(["lemon", "লেবু"])} /><Mark n={5} a={10.4} name={s(["coffee", "কফি"])} /><Mark n={10} a={15} name={s(["soapy water", "সাবান পানি"])} />
    <T x={480} y={72} size={42} w={800} o={during(t, 0.4, 19.6)}>pH</T>
    <G o={low}>
      {[3, 2, 1].map((n, i) => { const x1 = X(n + 2), x2 = X(n + 1), k = at(t, i === 0 ? 21 : 28.4 + i * 1.4, 0.5); return <G key={n} o={k}><path d={`M${x1} ${Y - 44}Q${(x1 + x2) / 2} ${Y - 92} ${x2 + 4} ${Y - 46}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /></G>; })}
      {dots.map((d, i) => { const x = 128 + i * 236, k = at(t, i < 2 ? 20.6 + i * 1.4 : 26 + i * 1.4 + 0.2, 0.6), g = d === 1 ? [1, 1] : d === 10 ? [5, 2] : d === 100 ? [10, 10] : [40, 25], cell = Math.min(150 / g[0], 150 / g[1], 26); return <G key={d} o={k}><Box x={x} y={188} w={184} h={184} r={26} fill="#fff" /><path d={Array.from({ length: g[1] }, (_, r) => `M${r2(x - ((g[0] - 1) * cell) / 2)} ${r2(188 + (r - (g[1] - 1) / 2) * cell)}h${r2((g[0] - 1) * cell + 0.01)}`).join("")} stroke={c.accent} strokeWidth={r2(cell * 0.62)} strokeLinecap="round" strokeDasharray={`0.01 ${r2(cell)}`} fill="none" /><T x={x} y={62} size={36} w={800}>pH {5 - i}</T><T x={x} y={314} size={34} w={750} fill={c.accent}>{d === 1 ? "H⁺ × 1" : `× ${d}`}</T></G>; })}
    </G>
      </>;
};
