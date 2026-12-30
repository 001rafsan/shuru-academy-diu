import { at, Box, clamp, Coin, Dot, during, G, Line, mix, pickAt, r2, T, track, type Scene } from "../draw";
const veil = "rgb(12 23 48 / .09)", faint = "rgb(12 23 48 / .22)", ink = "#0c1730";
type Map2 = { ox: number; oy: number; u: number; v?: number };
const X = (m: Map2, x: number) => m.ox + x * m.u, Y = (m: Map2, y: number) => m.oy - y * (m.v ?? m.u);
/** Squared paper with two axes */
const Grid = ({ m, x, y, o = 1 }: { m: Map2; x: [number, number]; y: [number, number]; o?: number }) => <G o={o}>
  {Array.from({ length: Math.floor(x[1]) - Math.ceil(x[0]) + 1 }, (_, i) => Math.ceil(x[0]) + i).map((n) => <g key={"x" + n}><Line p={[X(m, n), Y(m, y[0]), X(m, n), Y(m, y[1])]} stroke={faint} sw={2} />{n > 0 && <T x={X(m, n)} y={Y(m, 0) + 26} size={26} w={600}>{n}</T>}</g>)}
  {Array.from({ length: Math.floor(y[1]) - Math.ceil(y[0]) + 1 }, (_, i) => Math.ceil(y[0]) + i).map((n) => <g key={"y" + n}><Line p={[X(m, x[0]), Y(m, n), X(m, x[1]), Y(m, n)]} stroke={faint} sw={2} />{n > 0 && <T x={X(m, 0) - 22} y={Y(m, n)} size={26} w={600}>{n}</T>}</g>)}
  <Line p={[X(m, x[0]), Y(m, 0), X(m, x[1]), Y(m, 0)]} sw={5} stroke={ink} /><Line p={[X(m, 0), Y(m, y[0]), X(m, 0), Y(m, y[1])]} sw={5} stroke={ink} /></G>;
const curve = (m: Map2, f: (x: number) => number, a: number, b: number, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return `${i ? "L" : "M"}${r2(X(m, x))} ${r2(Y(m, f(x)))}`; }).join("");

/** A machine that doubles and adds one, and the line its pairs draw */
export const functions: Scene = ({ t, c, s }) => {
  const m = { ox: 150, oy: 462, u: 92, v: 52 }, ins = [0, 1, 2, 3], starts = [5.4, 8, 10.6, 13.2], g = at(t, 16, 0.6), sweep = clamp((t - 29.6) / 7), vx = mix(0.2, 3.4, sweep);
  return <>
    <G o={1 - g}>
      <Box x={330} y={262} w={270} h={210} r={34} fill={c.accent} /><T x={330} y={224} size={78} w={800} fill="#fff" o={1 - at(t, 4.8, 0.3)}>f</T><T x={330} y={236} size={62} w={800} fill="#fff" o={at(t, 5, 0.3)}>× 2 + 1</T><T x={330} y={316} size={29} w={600} fill="#fff" o={0.85}>{s(["the machine", "মেশিন"])}</T>
      <path d="M152 218L196 236V288L152 306Z" fill={c.accent} /><path d="M508 218L464 236V288L508 306Z" fill={c.accent} />
      <Coin x={track(t, [[0, 76], [1, 330]], 1.2)} y={262} r={36} fill={ink} ink="#fff" o={during(t, 0.2, 2, 0.2)}>x</Coin><Coin x={track(t, [[0, 330], [2.4, 580]], 1.2)} y={262} r={36} fill={ink} ink="#fff" o={during(t, 2.4, 4.6, 0.2)}>y</Coin>
      {ins.map((n, i) => <g key={n}><Coin x={track(t, [[0, 76], [starts[i], 330]], 0.9)} y={262} r={36} fill={ink} ink="#fff" o={during(t, starts[i] - 0.2, starts[i] + 0.8, 0.18)}>{n}</Coin><Coin x={track(t, [[0, 330], [starts[i] + 1, 580]], 0.8)} y={262} r={36} fill={ink} ink="#fff" o={during(t, starts[i] + 1, starts[i] + 2.2, 0.18)}>{2 * n + 1}</Coin></g>)}
      <T x={742} y={74} size={34} w={750}>x</T><T x={858} y={74} size={34} w={750}>f(x)</T><Line p={[690, 104, 910, 104]} sw={4} stroke={ink} />
      {ins.map((n, i) => <G key={n} o={at(t, starts[i] + 1.6, 0.4)}><T x={742} y={152 + i * 80} size={50} w={650}>{n}</T><T x={858} y={152 + i * 80} size={50} w={800} fill={c.accent}>{2 * n + 1}</T></G>)}
    </G>
    <G o={g}>
      <Grid m={m} x={[0, 4]} y={[0, 8]} />
      <Line p={[X(m, 0), Y(m, 1), X(m, 3.5), Y(m, 8)]} k={at(t, 23, 1.6)} stroke={c.accent} sw={9} />
      {ins.map((n, i) => <g key={n}><Dot x={X(m, n)} y={Y(m, 2 * n + 1)} r={14 * at(t, 16.8 + i * 1.1, 0.4)} fill={ink} /><T x={X(m, n) + 24} y={Y(m, 2 * n + 1) + 20} size={28} w={700} a="start" o={at(t, 17 + i * 1.1, 0.4) * (1 - at(t, 28.6, 0.4))}>({n}, {2 * n + 1})</T></g>)}
      <T x={742} y={150} size={52} w={800} o={at(t, 23.6)}>f(x) = 2x + 1</T>
      <G o={at(t, 29, 0.4)}><Line p={[X(m, vx), Y(m, 0), X(m, vx), Y(m, 8.2)]} stroke={ink} sw={5} dash="14 12" /><Dot x={X(m, vx)} y={Y(m, Math.min(8, 2 * vx + 1))} r={17} fill="#fff" stroke={ink} sw={7} /><Box x={742} y={284} w={330} h={120} r={24} fill={ink} /><T x={742} y={262} size={32} w={600} fill="#fff">{s(["touches", "ছোঁয়"])}</T><T x={742} y={308} size={42} w={800} fill="#ffcb2e">{s(["1 time", "১ বার"])}</T><T x={742} y={396} size={32} w={700} o={at(t, 32)}>{s(["So it is a function.", "তাই এটা ফাংশন।"])}</T></G>
    </G>
  </>;
};

/** The hole at x = 1, approached from both sides */
export const limits: Scene = ({ t, c, s }) => {
  const m = { ox: 120, oy: 470, u: 142 }, g = at(t, 7, 0.6), l = track(t, [[0, 0.1], [12.4, 0.5], [14.4, 0.9], [18, 0.99]], 1.5), r = track(t, [[0, 2.1], [21.4, 1.5], [23.4, 1.1], [27, 1.01]], 1.5), end = at(t, 30, 0.6), f = (x: number) => x + 1;
  const lx = pickAt(t, [[0, "0.5"], [14.4, "0.9"], [18, "0.99"]]), rx = pickAt(t, [[0, "1.5"], [23.4, "1.1"], [27, "1.01"]]), plus = (v: string) => (+v + 1).toFixed(v.length - 2);
  const Row = ({ y, a, x, name }: { y: number; a: number; x: string; name: string }) => <G o={at(t, a, 0.4)}><T x={560} y={y - 44} size={27} w={650} a="start">{name}</T><T x={560} y={y} size={46} w={650} a="start" mono>{x}</T><T x={705} y={y} size={40} w={600}>→</T><T x={760} y={y} size={50} w={800} a="start" fill={c.accent} mono>{plus(x)}</T></G>;
  return <>
    <G o={1 - g} x={0}><T x={330} y={186} size={92} w={750}>x² − 1</T><Line p={[180, 254, 480, 254]} sw={8} stroke={ink} /><T x={330} y={326} size={92} w={750}>x − 1</T><G o={at(t, 2, 0.5)}><T x={560} y={254} size={64} w={600}>=</T><T x={690} y={186} size={92} w={800} fill={c.accent}>0</T><Line p={[630, 254, 750, 254]} sw={8} stroke={c.accent} /><T x={690} y={326} size={92} w={800} fill={c.accent}>0</T></G><T x={480} y={452} size={38} w={650} o={at(t, 0.8)}>{s(["at x = 1", "x = 1 বসালে"])}</T><T x={842} y={254} size={110} w={800} o={at(t, 3.6)}>?</T></G>
    <G o={g}>
      <Grid m={m} x={[0, 2.5]} y={[0, 3.2]} />
      <path d={curve(m, f, 0, 2.15, 1)} stroke={ink} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Line p={[X(m, 0), Y(m, 2), X(m, 1) - 18, Y(m, 2)]} stroke={c.accent} sw={5} dash="12 11" o={end} /><Line p={[X(m, 1), Y(m, 0), X(m, 1), Y(m, 2) + 18]} stroke={c.accent} sw={5} dash="12 11" o={end} />
      <Dot x={X(m, 1)} y={Y(m, 2)} r={15 + 4 * end * Math.abs(Math.sin(t * 2.4))} fill="#ffcb2e" stroke={ink} sw={6} />
      <Dot x={X(m, l) - (l > 0.95 ? 8 : 0)} y={Y(m, f(l)) + (l > 0.95 ? 8 : 0)} r={16} fill={c.accent} o={at(t, 12, 0.4)} /><Dot x={X(m, r) + (r < 1.05 ? 8 : 0)} y={Y(m, f(r)) - (r < 1.05 ? 8 : 0)} r={16} fill="#c8321f" o={at(t, 21, 0.4)} />
      <T x={560} y={76} size={36} w={750} a="start" o={1 - at(t, 11.6, 0.4)}>{s(["a hole at x = 1", "x = 1-এ একটা ফাঁক"])}</T>
      <Row y={128} a={12} x={lx} name={s(["from the left", "বাঁ দিক থেকে"])} /><Row y={256} a={21} x={rx} name={s(["from the right", "ডান দিক থেকে"])} />
      <G o={end}><Box x={730} y={398} w={360} h={132} r={28} fill={c.accent} /><T x={730} y={398} size={62} w={800} fill="#fff">lim = 2</T></G>
    </G>
  </>;
};

/** A secant becomes the tangent of x² at 1 */
export const slope: Scene = ({ t, c, s }) => {
  const m = { ox: 120, oy: 486, u: 158, v: 106 }, q = track(t, [[0, 2], [13.4, 1.5], [17, 1.1], [22, 1.01]], 1.7), done = at(t, 26, 0.6), k = q + 1, two = mix(k, 2, done), f = (x: number) => x * x, on = at(t, 6, 0.6), tab = at(t, 32, 0.6);
  const ln = (x: number) => 1 + two * (x - 1);
  return <>
    <Grid m={m} x={[0, 2.5]} y={[0, 4.3]} /><path d={curve(m, f, 0, 2.08)} stroke={ink} strokeWidth={9} fill="none" strokeLinecap="round" />
    <G o={on}><Line p={[X(m, 0.42), Y(m, ln(0.42)), X(m, 2.3), Y(m, ln(2.3))]} stroke={done > 0.5 ? c.accent : "#c8321f"} sw={8} />
      <G o={1 - at(t, 21.6, 0.4)}><Line p={[X(m, 1), Y(m, 1), X(m, q), Y(m, 1)]} stroke={ink} sw={4} dash="9 9" /><Line p={[X(m, q), Y(m, 1), X(m, q), Y(m, f(q))]} stroke={ink} sw={4} dash="9 9" /></G><Dot x={X(m, q)} y={Y(m, f(q))} r={15} fill="#c8321f" o={1 - done} /></G>
    <Dot x={X(m, 1)} y={Y(m, 1)} r={17} fill="#fff" stroke={ink} sw={7} /><T x={X(m, 1) + 24} y={Y(m, 1) + 30} size={28} w={700} a="start" o={1 - on}>x = 1</T>
    <G o={1 - on}><T x={734} y={180} size={64} w={800}>y = x²</T><T x={734} y={264} size={34} w={650}>{s(["How steep, right here?", "ঠিক এখানে কতটা খাড়া?"])}</T></G>
    <G o={on * (1 - tab)}><T x={734} y={108} size={36} w={650}>{s(["slope", "ঢাল"])}</T><T x={734} y={218} size={150} w={800} fill={done > 0.5 ? c.accent : ink} mono>{done > 0.5 ? "2" : k < 2.05 ? k.toFixed(2) : k.toFixed(1)}</T><T x={734} y={350} size={33} w={650} o={1 - done} mono>{s(["gap", "দূরত্ব"])}: {(q - 1).toFixed(2)}</T><T x={734} y={350} size={33} w={650} o={done}>{s(["exactly at x = 1", "ঠিক x = 1-এ"])}</T></G>
    <G o={tab}><T x={622} y={92} size={38} w={650}>x</T><T x={822} y={92} size={38} w={650}>{s(["slope", "ঢাল"])}</T><Line p={[560, 126, 906, 126]} sw={4} stroke={ink} />{[1, 2, 3].map((n, i) => <G key={n} o={at(t, 32.6 + i * 0.8, 0.4)}><T x={622} y={176 + i * 74} size={52} w={650}>{n}</T><T x={822} y={176 + i * 74} size={52} w={800} fill={c.accent}>{2 * n}</T></G>)}<G o={at(t, 35.6)}><Box x={734} y={436} w={350} h={104} r={26} fill={c.accent} /><T x={734} y={436} size={50} w={800} fill="#fff">f ′(x) = 2x</T></G></G>
  </>;
};

/** Outside first, then inside */
export const chain: Scene = ({ t, c, s }) => {
  const up = at(t, 12, 0.7), out = during(t, 6, 8.8, 0.4), inn = during(t, 9, 11.8, 0.4), fin = at(t, 26, 0.7), y = mix(250, 150, up), k = mix(1, 0.72, up);
  return <>
    <G x={480} y={y} k={k}><Box x={0} y={0} w={620} h={250} r={44} fill={out > 0.5 ? c.accent : veil} stroke={ink} sw={out > 0.5 ? 0 : 5} /><Box x={-40} y={0} w={380} h={150} r={30} fill={inn > 0.5 ? c.accent : "#fff"} stroke={ink} sw={5} /><T x={-40} y={0} size={82} w={800} fill={inn > 0.5 ? "#fff" : ink}>x² + 1</T><T x={236} y={-62} size={92} w={800} fill={out > 0.5 ? "#fff" : ink}>3</T></G>
    <T x={480} y={436} size={38} w={650} o={during(t, 6, 8.8)}>{s(["outside: something, cubed", "বাইরে: কিছু একটার ঘন"])}</T><T x={480} y={436} size={38} w={650} o={during(t, 9, 11.8)}>{s(["inside: x² + 1", "ভেতরে: x² + 1"])}</T><T x={480} y={436} size={38} w={650} o={during(t, 0.6, 5.7)}>{s(["a box inside a box", "বাক্সের ভেতরে বাক্স"])}</T>
    <G o={at(t, 12.6) * (1 - fin)}>
      <G x={mix(110, 0, at(t, 19, 0.6))}><T x={196} y={348} size={92} w={800} fill={c.accent}>3</T><Box x={374} y={352} w={260} h={108} r={24} fill="#fff" stroke={ink} /><T x={374} y={352} size={56} w={750}>x² + 1</T><T x={528} y={306} size={56} w={800} fill={c.accent}>2</T></G>
      <G o={at(t, 19.4)}><T x={606} y={350} size={64} w={650}>×</T><Box x={736} y={352} w={176} h={108} r={24} fill={c.accent} /><T x={736} y={352} size={70} w={800} fill="#fff">2x</T></G>
      <T x={346} y={464} size={30} w={650} o={at(t, 14)}>{s(["the inside stays", "ভেতরটা যেমন আছে"])}</T><T x={736} y={464} size={30} w={650} o={at(t, 20.4)}>{s(["its own derivative", "ভেতরের ডেরিভেটিভ"])}</T>
    </G>
    <G o={fin}><Box x={480} y={384} w={640} h={156} r={36} fill={ink} /><T x={480} y={384} size={88} w={800} fill="#ffcb2e">6x (x² + 1)²</T></G>
  </>;
};

/** Strips under x², from 4 to 64 */
export const area: Scene = ({ t, c, s }) => {
  const m = { ox: 110, oy: 482, u: 216, v: 104 }, n = pickAt(t, [[0, 4], [13, 8], [17, 16], [22, 64]]), since = t - pickAt(t, [[0, 6], [13, 13], [17, 17], [22, 22]]), end = at(t, 28, 0.6), f = (x: number) => x * x, w = 2 / n, sum = { 4: "3.75", 8: "3.19", 16: "2.92", 64: "2.73" }[n]!;
  return <>
    <Grid m={m} x={[0, 2.2]} y={[0, 4.3]} />
    <path d={`${curve(m, f, 0, 2)}L${X(m, 2)} ${Y(m, 0)}L${X(m, 0)} ${Y(m, 0)}Z`} fill={c.accent} opacity={r2(mix(at(t, 1, 1) * 0.22, 1, end))} />
    <G o={(t < 6 ? 0 : 1) * (1 - end)}>{Array.from({ length: n }, (_, i) => { const h = f((i + 1) * w) * at(since, 0.05 + (i / n) * 0.7, 0.5) * (m.v ?? 0); return <rect key={`${n}-${i}`} x={r2(X(m, i * w))} y={r2(m.oy - h)} width={r2(w * m.u)} height={r2(h)} fill={c.accent} stroke="#ffcb2e" strokeWidth={n > 20 ? 1 : 4} />; })}</G>
    <path d={curve(m, f, 0, 2.05)} stroke={ink} strokeWidth={9} fill="none" strokeLinecap="round" />
    <G o={1 - at(t, 5.8, 0.4)}><T x={756} y={190} size={64} w={800}>y = x²</T><T x={756} y={272} size={33} w={650}>{s(["area from 0 to 2?", "0 থেকে 2, ক্ষেত্রফল?"])}</T></G>
    <G o={at(t, 6.2) * (1 - end)}><T x={756} y={104} size={36} w={650}>{s([`${n} strips`, `${n}টা ফালি`])}</T><T x={756} y={210} size={126} w={800} mono>{sum}</T><T x={756} y={318} size={32} w={650}>{n < 16 ? s(["too much", "অনেকটা বেশি"]) : s(["still a bit too much", "এখনো একটু বেশি"])}</T></G>
    <G o={end}><T x={756} y={120} size={36} w={650}>{s(["the exact area", "একদম ঠিক ক্ষেত্রফল"])}</T><T x={690} y={250} size={104} w={650}>∫</T><T x={730} y={196} size={32} w={700}>2</T><T x={712} y={316} size={32} w={700}>0</T><T x={808} y={252} size={64} w={750}>x² dx</T><Box x={756} y={410} w={330} h={112} r={28} fill={ink} /><T x={756} y={410} size={62} w={800} fill="#ffcb2e">= 8/3</T></G>
  </>;
};
