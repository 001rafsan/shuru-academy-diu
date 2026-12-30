import { at, Box, clamp, Coin, Dot, during, G, Line, mix, pickAt, r2, T, track, type Scene } from "../draw";
const veil = "rgb(255 255 255 / .1)", thin = "rgb(255 255 255 / .34)";

/** 2 + 3 travels: keyboard, memory, CPU, memory, screen */
export const computer: Scene = ({ t, c, s }) => {
  const on = (a: number, b: number) => during(t, a, b, 0.4), X = [112, 356, 634, 870], names = [s(["Input", "ইনপুট"]), s(["Memory", "মেমোরি"]), s(["CPU", "সিপিইউ"]), s(["Output", "আউটপুট"])], W = [168, 196, 236, 144];
  const hot = [Math.max(on(0, 7), on(36, 36.9)), Math.max(on(7, 14), on(30.8, 32.6), on(36.9, 37.7), on(38.5, 39.1)), Math.max(on(15, 30.4), on(37.7, 38.5)), Math.max(on(33.4, 36), on(39.1, 41))];
  const rows = [122, 188, 254, 320], num = (v: string, a: number, row: number) => {
    const x = track(t, [[0, X[0]], [a, X[1]]], 1.3), y = track(t, [[0, 330], [a, rows[row]]], 1.3); return <Coin key={v} x={x} y={y} r={27} fill={c.accent} ink="#0c1730" o={at(t, a - 0.2, 0.2)}>{v}</Coin>; };
  const fetch = (v: string, a: number, row: number, tx: number, ty: number) => <Coin key={"f" + v} x={track(t, [[0, X[1]], [a, tx]], 1.3)} y={track(t, [[0, rows[row]], [a, ty]], 1.3)} r={27} size={v.length > 1 ? 17 : undefined} fill={c.accent} ink="#0c1730" o={at(t, a, 0.2)}>{v}</Coin>;
  return <>
    {[0, 1, 2].map((i) => { const x1 = X[i] + W[i] / 2 + 8, x2 = X[i + 1] - W[i + 1] / 2 - 8, k = clamp((t - 36 - i * 0.8) / 0.8); return <g key={i}><Line p={[x1, 226, x2, 226]} stroke={thin} sw={5} /><Line p={[x1, 226, x2, 226]} stroke={c.accent} sw={7} k={t < 36 ? 0 : k} /></g>; })}
    {X.map((x, i) => <g key={i}><Box x={x} y={226} w={W[i]} h={300} r={26} fill={veil} stroke={hot[i] > 0.5 ? c.accent : thin} sw={mix(3, 7, hot[i])} /><T x={x} y={430} size={33} w={750} fill={hot[i] > 0.5 ? c.accent : "#fff"}>{names[i]}</T></g>)}
    {["2", "+", "3"].map((k, i) => { const p = during(t, 1 + i * 1.1, 1.4 + i * 1.1, 0.18), y = 226; return <g key={k}><Box x={X[0]} y={y - 86 + i * 86 + p * 6} w={92} h={70} r={14} fill={at(t, 1 + i * 1.1, 0.1) ? "#fff" : "rgb(255 255 255 / .22)"} /><T x={X[0]} y={y - 86 + i * 86 + p * 6} size={42} w={750} fill={at(t, 1 + i * 1.1, 0.1) ? "#0c1730" : "#fff"}>{k}</T></g>; })}
    {rows.map((y) => <Box key={y} x={X[1]} y={y} w={156} h={56} r={12} fill="rgb(0 0 0 / .22)" />)}
    <T x={X[1]} y={rows[2]} size={27} w={750} o={at(t, 9.6)}>ADD</T>{num("2", 6.4, 0)}{num("3", 7.6, 1)}
    <Box x={X[2]} y={148} w={196} h={100} r={16} fill={on(22, 25) > 0.4 ? c.accent : "rgb(0 0 0 / .22)"} /><T x={X[2]} y={122} size={24} w={650} fill={on(22, 25) > 0.4 ? "#0c1730" : "rgb(255 255 255 / .75)"}>{s(["Control unit", "কন্ট্রোল ইউনিট"])}</T><T x={X[2]} y={166} size={34} w={800} fill={on(22, 25) > 0.4 ? "#0c1730" : "#fff"} o={at(t, 15.6)}>ADD</T>
    <Box x={X[2]} y={292} w={196} h={150} r={16} fill={on(25, 30) > 0.4 ? c.accent : "rgb(0 0 0 / .22)"} /><T x={X[2]} y={240} size={24} w={650} fill={on(25, 30) > 0.4 ? "#0c1730" : "rgb(255 255 255 / .75)"}>{s(["ALU", "এএলইউ"])}</T>
    <T x={X[2]} y={284} size={34} w={800} fill={on(25, 30) > 0.4 ? "#0c1730" : "#fff"} o={at(t, 18.4) * (1 - at(t, 36.5, 0.3) * 0)}>2 + 3</T><T x={X[2]} y={332} size={46} w={800} fill={on(25, 30) > 0.4 ? "#0c1730" : "#fff"} o={at(t, 26)}>= 5</T>
    <G o={1 - at(t, 18, 0.4)}>{fetch("2", 15.4, 0, X[2] - 46, 292)}{fetch("3", 16.4, 1, X[2] + 46, 292)}</G><G o={1 - at(t, 15.6, 0.3)}>{fetch("ADD", 14.2, 2, X[2], 166)}</G>
    <Coin x={track(t, [[0, X[2]], [30.2, X[1]], [32.6, X[3]]], 1.2)} y={track(t, [[0, 332], [30.2, rows[3]], [32.6, 226]], 1.2)} r={29} fill="#fff" ink="#0c1730" o={at(t, 30, 0.2) * (1 - at(t, 33.7, 0.3))}>5</Coin><T x={X[1]} y={rows[3]} size={34} w={800} o={at(t, 32.8, 0.3)}>5</T>
    <Box x={X[3]} y={226} w={104} h={84} r={12} fill={at(t, 33.6, 0.3) > 0.5 ? "#fff" : "rgb(0 0 0 / .22)"} /><T x={X[3]} y={226} size={58} w={800} fill="#0c1730" o={at(t, 33.7, 0.4)}>5</T>
  </>;
};

/** Four lamps make 13, then the division ladder does the same */
export const binary: Scene = ({ t, c, s }) => {
  const X = [190, 383, 576, 770], V = [8, 4, 2, 1], lit = [at(t, 8.2, 0.4), at(t, 12.3, 0.4), 0, at(t, 16.2, 0.4)], first = 1 - at(t, 24, 0.6), ask = during(t, 14, 15.8, 0.25);
  const left = pickAt<number | null>(t, [[0, null], [7, 13], [8.6, 5], [12.7, 1], [16.6, 0]]), D: [number, number, number, number][] = [[13, 6, 1, 25], [6, 3, 0, 27.6], [3, 1, 1, 30.2], [1, 0, 1, 32.8]];
  return <>
    <G o={first}>
      <T x={96} y={62} size={34} w={600} a="start" o={at(t, 7, 0.4)}>{s(["We want", "চাই"])} <tspan fontWeight={800} fill={c.accent} fontSize={48}>13</tspan></T>
      <T x={864} y={62} size={34} w={600} a="end" o={at(t, 8.6, 0.4) * (1 - at(t, 17.6, 0.4))}>{s(["left", "বাকি"])} <tspan fontWeight={800} fontSize={48}>{left}</tspan></T>
      {X.map((x, i) => { const k = lit[i], shake = i === 2 ? ask * 6 * Math.sin(t * 26) : 0; return <g key={x} opacity={r2(at(t, 0.3 + i * 0.5))}>
        {k > 0.01 && Array.from({ length: 12 }, (_, j) => { const a = (j * Math.PI) / 6; return <Line key={j} p={[x + 80 * Math.cos(a), 226 + 80 * Math.sin(a), x + (80 + 13 * k) * Math.cos(a), 226 + (80 + 13 * k) * Math.sin(a)]} stroke={c.accent} sw={7} o={k} />; })}
        <Dot x={x + shake} y={226} r={66} fill={veil} stroke={ask > 0.4 && i === 2 ? "#ff8a73" : thin} sw={5} /><Dot x={x} y={226} r={66 * mix(0.7, 1, k)} fill={c.accent} o={k} /><T x={x + shake} y={226} size={62} w={800} fill={k > 0.5 ? "#0c1730" : "#fff"}>{V[i]}</T>
        <T x={x} y={404} size={82} w={800} fill={k > 0.5 ? c.accent : "rgb(255 255 255 / .55)"} o={at(t, 18 + i * 0.35, 0.4)}>{i === 2 ? 0 : 1}</T></g>; })}
      <T x={480} y={486} size={36} w={700} o={at(t, 20)}>13 = 1101</T>
    </G>
    <G o={at(t, 24.4)}>
      {D.map(([n, q, r, a], i) => { const y = 92 + i * 92; return <g key={n} opacity={r2(at(t, a, 0.5))}><T x={250} y={y} size={50} w={700} a="end">{n}</T><T x={300} y={y} size={42} w={500} fill="rgb(255 255 255 / .8)">÷ 2</T><T x={352} y={y} size={42} w={500} a="start">= {q}</T><Box x={560} y={y} w={76} h={72} r={16} fill={r ? c.accent : veil} /><T x={560} y={y} size={48} w={800} fill={r ? "#0c1730" : "#fff"}>{r}</T></g>; })}
      <T x={560} y={468} size={27} w={600} o={at(t, 25.4)}>{s(["remainder", "ভাগশেষ"])}</T><Line p={[638, 392, 638, 72]} k={at(t, 36, 1.6)} head stroke="#fff" sw={7} />
      {[1, 1, 0, 1].map((b, i) => <T key={i} x={708 + i * 58} y={232} size={88} w={800} fill={c.accent} o={at(t, 37 + i * 0.7, 0.4)}>{b}</T>)}<T x={795} y={318} size={34} w={650} o={at(t, 40.2)}>= 13</T>
    </G>
  </>;
};

/** 10110110 cut into fours, then into threes */
export const hex: Scene = ({ t, c, s }) => {
  const bits = "10110110".split(""), k4 = at(t, 6.4, 1), k3 = at(t, 24.4, 1.2), y = 178;
  const x = (i: number) => mix(mix(480 + (i - 3.5) * 92, 480 + (i - 3.5) * 92 + (i < 4 ? -34 : 34), k4), 122 + (i + 1) * 80 + (Math.floor((i + 1) / 3) - 0) * 38, k3);
  const four = (cx: number, big: string, small: string, a: number) => <G o={at(t, a) * (1 - at(t, 24, 0.5))}><Line p={[cx - 170, 252, cx + 170, 252]} k={at(t, a - 0.4, 0.6)} stroke={c.accent} sw={7} /><T x={cx} y={306} size={40} w={600}>{small}</T><T x={cx} y={404} size={118} w={800} fill={c.accent}>{big}</T></G>;
  const three = (i: number, v: string, a: number) => { const cx = 122 + i * 278 + 80; return <G key={i} o={at(t, a)}><Line p={[cx - 116, 252, cx + 116, 252]} stroke="#fff" sw={7} /><T x={cx} y={350} size={118} w={800}>{v}</T></G>; };
  return <>
    <G o={at(t, 24.8, 0.6)}><Box x={122} y={y} w={72} h={100} r={16} fill="none" stroke={c.accent} sw={4} dash="10 9" /><T x={122} y={y} size={62} w={800} fill={c.accent}>0</T></G>
    {bits.map((b, i) => <g key={i}><Box x={x(i)} y={y} w={mix(80, 72, k3)} h={100} r={16} fill={b === "1" ? "#fff" : veil} /><T x={x(i)} y={y} size={62} w={800} fill={b === "1" ? "#0b2f6b" : "#fff"}>{b}</T></g>)}
    <T x={480} y={340} size={36} w={550} o={during(t, 2, 6)} fill="rgb(255 255 255 / .85)">{s(["Eight digits. Did you copy it right?", "আটটা অঙ্ক। ঠিকঠাক তুলতে পেরেছ?"])}</T>
    {four(480 + (1.5 - 3.5) * 92 - 34, "B", "8 + 2 + 1 = 11", 12)}{four(480 + (5.5 - 3.5) * 92 + 34, "6", "4 + 2 = 6", 15)}
    <T x={480} y={494} size={38} w={700} o={during(t, 18.4, 24)}>10110110₂ = <tspan fill={c.accent} fontWeight={800}>B6₁₆</tspan></T>
    {three(0, "2", 32)}{three(1, "6", 33)}{three(2, "6", 34)}<T x={480} y={476} size={40} w={700} o={at(t, 35.2)}>10110110₂ = <tspan fontWeight={800}>266₈</tspan></T>
  </>;
};

const Switch = ({ x, y, on, name, c }: { x: number; y: number; on: number; name: string; c: string }) => <g><Dot x={x - 38} y={y} r={8} fill="#fff" /><Dot x={x + 38} y={y} r={8} fill="#fff" /><Line p={[x - 38, y, x - 38 + 76 * Math.cos(mix(-0.62, 0, on)), y + 76 * Math.sin(mix(-0.62, 0, on))]} stroke={on > 0.5 ? c : "#fff"} sw={9} /><T x={x} y={y + 40} size={32} w={750}>{name} = {on > 0.5 ? 1 : 0}</T></g>;
const Lamp = ({ x, y, on, c }: { x: number; y: number; on: number; c: string }) => <g>{on > 0.02 && Array.from({ length: 10 }, (_, j) => { const a = (j * Math.PI) / 5; return <Line key={j} p={[x + 58 * Math.cos(a), y + 58 * Math.sin(a), x + 78 * Math.cos(a), y + 78 * Math.sin(a)]} stroke={c} sw={7} o={on} />; })}<Dot x={x} y={y} r={44} fill={on > 0.5 ? c : veil} stroke="#fff" sw={5} /></g>;
const Truth = ({ t, starts, out, c, name }: { t: number; starts: number[]; out: number[]; c: string; name: string }) => { const X = 716, now = starts.filter((a) => t >= a).length - 1; return <g><T x={X} y={62} size={48} w={800} fill={c}>{name}</T>{["A", "B", "→"].map((h, i) => <T key={h} x={X - 100 + i * 100} y={128} size={32} w={700} fill="rgb(255 255 255 / .75)">{h}</T>)}<Line p={[X - 146, 158, X + 146, 158]} stroke={thin} sw={3} />{[[0, 0], [0, 1], [1, 0], [1, 1]].map((r, i) => <g key={i} opacity={r2(at(t, starts[i], 0.4))}>{now === i && <Box x={X} y={202 + i * 76} w={300} h={66} r={14} fill={veil} />}{[...r, out[i]].map((v, j) => <T key={j} x={X - 100 + j * 100} y={202 + i * 76} size={42} w={j === 2 ? 800 : 600} fill={j === 2 && v ? c : "#fff"}>{v}</T>)}</g>)}</g>; };
/** Switches and a lamp for AND, OR and NOT */
export const gates: Scene = ({ t, c, s }) => {
  const A1 = [5, 8, 11, 14], A2 = [19, 22, 25, 28], step = (st: number[], bit: number[]) => { const n = st.filter((a) => t >= a).length - 1; return n < 0 ? 0 : mix(n ? bit[n - 1] : 0, bit[n], at(t, st[n], 0.4)); };
  const a1 = step(A1, [0, 0, 1, 1]), b1 = step(A1, [0, 1, 0, 1]), a2 = step(A2, [0, 0, 1, 1]), b2 = step(A2, [0, 1, 0, 1]), n = at(t, 35, 0.4), L1 = Math.min(a1, b1) > 0.9 ? 1 : 0, L2 = Math.max(a2, b2) > 0.9 ? 1 : 0;
  return <>
    <G o={1 - at(t, 16.7, 0.4)}><g><Line p={[52, 270, 104, 270]} stroke="#fff" /><Line p={[180, 270, 240, 270]} stroke="#fff" /><Line p={[316, 270, 382, 270]} stroke="#fff" /><Line p={[470, 270, 508, 270]} stroke="#fff" /><Dot x={52} y={270} r={11} fill={c.accent} /><Switch x={142} y={270} on={a1} name="A" c={c.accent} /><Switch x={278} y={270} on={b1} name="B" c={c.accent} /><Lamp x={426} y={270} on={L1} c={c.accent} /><T x={280} y={92} size={36} w={600} o={at(t, 0.6)}>{s(["Both must be on", "দুটোই অন লাগবে"])}</T><T x={280} y={446} size={34} w={600} o={L1}>{s(["1 and 1: the lamp is on", "1 আর 1: বাতি জ্বলে"])}</T></g><Truth t={t} starts={A1} out={[0, 0, 0, 1]} c={c.accent} name="AND" /></G>
    <G o={during(t, 17, 31.7, 0.4)}><g><Line p={[52, 270, 110, 270]} stroke="#fff" /><path d="M110 184V356M330 184V356M110 184H172M248 184H330M110 356H172M248 356H330M330 270H382M470 270H508" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /><Dot x={52} y={270} r={11} fill={c.accent} /><Switch x={210} y={184} on={a2} name="A" c={c.accent} /><Switch x={210} y={356} on={b2} name="B" c={c.accent} /><Lamp x={426} y={270} on={L2} c={c.accent} /><T x={280} y={82} size={36} w={600} o={at(t, 17.6)}>{s(["Any one is enough", "যেকোনো একটাই যথেষ্ট"])}</T></g><Truth t={t} starts={A2} out={[0, 1, 1, 1]} c={c.accent} name="OR" /></G>
    <G o={during(t, 32, 37.8, 0.4)}><T x={480} y={92} size={48} w={800} fill={c.accent}>NOT</T><Box x={200} y={270} w={130} h={130} r={26} fill={veil} stroke="#fff" /><T x={200} y={270} size={82} w={800}>{n > 0.5 ? 1 : 0}</T><Line p={[276, 270, 388, 270]} stroke="#fff" /><path d="M392 196L540 270L392 344Z" fill={c.accent} /><Dot x={558} y={270} r={17} fill="#0b2f6b" stroke={c.accent} sw={8} /><Line p={[584, 270, 684, 270]} stroke="#fff" /><Lamp x={748} y={270} on={1 - n} c={c.accent} /><T x={748} y={270} size={46} w={800} fill={n > 0.5 ? "#fff" : "#0c1730"}>{n > 0.5 ? 0 : 1}</T><T x={480} y={446} size={36} w={600}>{s(["In 0, out 1. In 1, out 0.", "0 দিলে 1, 1 দিলে 0।"])}</T></G>
    <G o={at(t, 38.2)}><path d="M110 200H190A70 70 0 0 1 190 340H110Z" fill={c.accent} /><path d="M386 200C430 200 500 210 540 270C500 330 430 340 386 340C416 300 416 240 386 200Z" fill={c.accent} /><path d="M676 196L818 270L676 344Z" fill={c.accent} /><Dot x={836} y={270} r={16} fill="#0b2f6b" stroke={c.accent} sw={8} />{[["AND", 186], ["OR", 462], ["NOT", 756]].map(([n2, x]) => <T key={n2} x={+x} y={404} size={44} w={800}>{n2}</T>)}</G>
  </>;
};

/** The larger of two numbers, once through yes and once through no */
export const flow: Scene = ({ t, c, s }) => {
  const second = t >= 28, a = second ? 2 : 7, b = second ? 9 : 4, stop = 880, y0 = 262, show = (n: number, d = 0.5) => at(t, n, d), Y = c.accent;
  const path = second ? { x: track(t, [[0, 92], [28.4, 268], [30.4, 484], [32.6, 484], [33.2, 700], [36, stop]], 0.8), y: track(t, [[0, y0], [32.2, 412], [36, y0]], 0.8) } : { x: track(t, [[0, 92], [8, 268], [14.4, 484], [20.4, 700], [25, stop]], 1), y: track(t, [[0, y0], [20, 112], [25, y0]], 0.9) };
  const hot = (x: number, y = y0) => Math.abs(path.x - x) < 40 && Math.abs(path.y - y) < 40 && t > 5.4;
  const node = (on: boolean) => ({ fill: on ? Y : veil, stroke: on ? Y : "#fff", strokeWidth: 4 }), ink = (on: boolean) => (on ? "#0c1730" : "#fff");
  return <>
    <G o={1 - at(t, 4.8, 0.4)}><T x={480} y={120} size={40} w={600}>{s(["Which one is larger?", "কোনটা বড়?"])}</T>{[[7, 370], [4, 590]].map(([v, x], i) => <g key={v}><Box x={x} y={mix(300, i ? 316 : 274, at(t, 2.4))} w={168} h={190} r={30} fill={i === 0 && t > 2.6 ? Y : veil} stroke={i === 0 && t > 2.6 ? Y : "#fff"} /><T x={x} y={mix(300, i ? 316 : 274, at(t, 2.4))} size={118} w={800} fill={i === 0 && t > 2.6 ? "#0c1730" : "#fff"}>{v}</T></g>)}</G>
    <G o={at(t, 5, 0.4)}>
      <Line p={[148, y0, 184, y0]} head stroke="#fff" k={show(7.4)} /><Line p={[352, y0, 386, y0]} head stroke="#fff" k={show(13.4)} />
      <G o={show(16.4)}><path d={`M484 ${y0 - 88}V112H600`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><Line p={[590, 112, 604, 112]} head stroke="#fff" /><path d={`M484 ${y0 + 88}V412H600`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><Line p={[590, 412, 604, 412]} head stroke="#fff" /><T x={528} y={84} size={30} w={750} fill={Y}>{s(["yes", "হ্যাঁ"])}</T><T x={528} y={446} size={30} w={750} fill={Y}>{s(["no", "না"])}</T><path d={`M796 112H${stop}V${y0 - 48}M796 412H${stop}V${y0 + 48}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /></G>
      <rect x={36} y={y0 - 40} width={112} height={80} rx={40} {...node(hot(92))} /><T x={92} y={y0} size={29} w={750} fill={ink(hot(92))}>{s(["Start", "শুরু"])}</T>
      <G o={show(7.6)}><path d={`M210 ${y0 - 46}H360L332 ${y0 + 46}H182Z`} strokeLinejoin="round" {...node(hot(268))} /><T x={271} y={y0} size={32} w={750} fill={ink(hot(268))}>a, b</T><T x={268} y={y0 + 112} size={34} w={750} fill={Y} o={at(t, second ? 29 : 9.4, 0.4)}>a = {a}, b = {b}</T></G>
      <G o={show(13.6)}><path d={`M484 ${y0 - 88}L578 ${y0}L484 ${y0 + 88}L390 ${y0}Z`} strokeLinejoin="round" {...node(hot(484))} /><T x={484} y={y0} size={33} w={800} fill={ink(hot(484))}>a &gt; b ?</T></G>
      {[["a", 112, 17], ["b", 412, 17.4]].map(([v, y, d]) => { const h = hot(700, +y); return <G key={v} o={show(+d)}><path d={`M632 ${+y - 42}H800L774 ${+y + 42}H606Z`} strokeLinejoin="round" {...node(h)} /><T x={703} y={+y} size={31} w={750} fill={ink(h)}>{s(["Print", "দেখাও"])} {v}</T></G>; })}
      <T x={830} y={64} size={56} w={800} fill={Y} o={during(t, 21.6, 27.6, 0.3)}>7</T><T x={830} y={466} size={56} w={800} fill={Y} o={at(t, 34.2, 0.3)}>9</T>
      <G o={show(18)}><rect x={stop - 54} y={y0 - 40} width={108} height={80} rx={40} {...node(hot(stop))} /><T x={stop} y={y0} size={29} w={750} fill={ink(hot(stop))}>{s(["Stop", "শেষ"])}</T></G>
      <Dot x={path.x} y={path.y + (Math.abs(path.y - y0) < 4 ? 66 : 62)} r={13} fill={Y} stroke="#0b2f6b" sw={5} o={during(t, 5.4, 40, 0.3)} />
    </G>
  </>;
};
