import { at, Box, Coin, Dot, during, G, Line, mix, pickAt, r2, T, track, type Scene } from "../draw";
const ink = "#0c1730", paper = "#fff", sun = "#ffcb2e", dim = "rgb(12 23 48 / .16)";

/** Subject, verb, object as three wagons */
export const sentence: Scene = ({ t, s }) => {
  const bn = during(t, 7, 13.4, 0.5), she = at(t, 14, 0.5), es = at(t, 20, 0.6), q = at(t, 26, 0.7), X = [196, 480, 764], y = mix(258, 176, bn), w = [220, 250, 220];
  const wagon = (i: number, word: string, tag: string, hot: boolean, o = 1) => <G key={i} o={o} x={(1 - at(t, 0.4 + i * 1.6, 0.9)) * 460}><Box x={X[i]} y={y} w={w[i]} h={128} r={24} fill={hot ? sun : paper} /><T x={X[i]} y={y} size={62} w={800} fill={ink}>{word}</T><Dot x={X[i] - 62} y={y + 78} r={20} fill={ink} /><Dot x={X[i] + 62} y={y + 78} r={20} fill={ink} /><T x={X[i]} y={y - 96} size={31} w={700} fill={ink}>{tag}</T></G>;
  return <>
    <G o={1 - q}><Line p={[70, y + 102, 890, y + 102]} stroke={ink} sw={6} /><Line p={[306, y, 356, y]} stroke={ink} sw={9} k={at(t, 2.6)} /><Line p={[604, y, 656, y]} stroke={ink} sw={9} k={at(t, 4.4)} />
      {wagon(0, she > 0.5 ? "She" : "I", s(["subject", "কর্তা"]), t > 14 && t < 20)}{wagon(1, es > 0.5 ? "writes" : "write", s(["verb", "ক্রিয়া"]), bn > 0.5 || t > 14.4)}{wagon(2, "code", s(["object", "কর্ম"]), false)}
      <G o={bn}>{[["আমি", 0], ["কোড", 1], ["লিখি", 2]].map(([v, i]) => <g key={v}><Box x={X[+i]} y={440} w={190} h={96} r={20} fill="none" stroke={ink} /><T x={X[+i]} y={440} size={48} w={750} fill={ink}>{v}</T></g>)}<Line p={[X[0], 388, X[0], 300]} stroke={ink} sw={5} k={at(t, 8.6)} head /><Line p={[X[2], 388, X[1] + 16, 300]} stroke={sun} sw={9} k={at(t, 9.8)} head /><Line p={[X[1], 388, X[2] - 10, 300]} stroke={ink} sw={5} k={at(t, 11)} head /></G>
      <T x={480} y={452} size={38} w={700} fill={ink} o={during(t, 14.6, 19.7)}>{s(["I write. She write…?", "I write. She write…?"])}</T><T x={480} y={452} size={38} w={700} fill={ink} o={during(t, 20.6, 25.6)}>{s(["he, she, it: add an s", "he, she, it: একটা s যোগ"])}</T></G>
    <G o={q}>{[["Does", 150, 200], ["she", 366, 160], ["write", 590, 210], ["code?", 822, 190]].map(([v, x, ww], i) => <g key={v}><Box x={+x} y={206} w={+ww} h={124} r={24} fill={i === 0 ? sun : paper} /><T x={+x} y={206} size={56} w={800} fill={ink}>{v}</T></g>)}
      <Coin x={track(t, [[0, 690], [28, 222]], 1.8)} y={206 + 90 - 60 * Math.sin(Math.PI * at(t, 28, 1.8)) + mix(0, -6, at(t, 28, 1.8))} r={32} size={38} fill={ink} ink={paper}>s</Coin><T x={480} y={376} size={40} w={700} fill={ink} o={at(t, 30.4)}>{s(["does takes the s", "s চলে যায় does-এ"])}</T><T x={480} y={444} size={36} w={600} fill={ink} o={at(t, 32)}>She does not <tspan fontWeight={800}>write</tspan>.</T></G>
  </>;
};

/** Four tenses on one line */
export const tenses: Scene = ({ t, s }) => {
  const y = 330, N = 480, A = 190, F = 770, now = pickAt(t, [[0, -1], [5, 0], [12, 1], [19, 2], [26, 3], [34, 4]]), k = [at(t, 5, 0.6), at(t, 12, 0.6), at(t, 19, 0.6), at(t, 26, 0.6)];
  const say: [string, [string, string]][] = [["I submitted it yesterday.", ["finished, at a time you can name", "শেষ, কখন সেটা বলা যায়"]], ["I am submitting it.", ["happening right now", "ঠিক এখন হচ্ছে"]], ["I will submit it tomorrow.", ["still to come", "এখনো হয়নি"]], ["I have submitted it.", ["done before now, matters now", "আগেই হয়েছে, এখন দরকারি"]]];
  return <>
    <Line p={[56, y, 904, y]} k={at(t, 0.2, 1.4)} stroke={ink} sw={8} head /><Line p={[N, y - 34, N, y + 34]} stroke={ink} sw={8} k={at(t, 1.6, 0.4)} /><T x={N} y={y + 70} size={34} w={800} fill={ink} o={at(t, 1.8)}>{s(["now", "এখন"])}</T>
    <T x={A} y={y + 70} size={31} w={650} fill={ink} o={k[0]}>{s(["yesterday", "গতকাল"])}</T><T x={F} y={y + 70} size={31} w={650} fill={ink} o={k[2]}>{s(["tomorrow", "আগামীকাল"])}</T>
    <G o={k[3]}><Line p={[A + 50, y, N, y]} k={k[3]} stroke={sun} sw={24} /></G>
    <Dot x={A} y={y} r={26 * k[0]} fill={now === 0 ? sun : paper} stroke={ink} sw={7} /><Dot x={N} y={y} r={26 * k[1]} fill={now === 1 || now === 3 ? sun : paper} stroke={ink} sw={7} /><Dot x={F} y={y} r={26 * k[2]} fill={now === 2 ? sun : paper} stroke={ink} sw={7} />
    {now === 1 && <Dot x={N} y={y} r={26 + (((t - 12) * 0.7) % 1) * 40} stroke={sun} sw={7} o={1 - (((t - 12) * 0.7) % 1)} />}
    {say.map(([en, why], i) => <G key={i} o={during(t, [5, 12, 19, 26][i] + 0.2, [12, 19, 26, 34][i], 0.4)}><Box x={480} y={150} w={740} h={132} r={30} fill={paper} /><T x={480} y={128} size={47} w={800} fill={ink}>{en}</T><T x={480} y={180} size={29} w={550} fill="#454b40">{s(why)}</T></G>)}
    <G o={at(t, 34.2)}><Box x={264} y={150} w={380} h={120} r={30} fill={ink} /><T x={264} y={150} size={44} w={800} fill={sun}>{s(["When?", "কখন?"])}</T><Box x={694} y={150} w={400} h={120} r={30} fill={ink} o={at(t, 35.2)} /><T x={694} y={150} size={36} w={800} fill={sun} o={at(t, 35.2)}>{s(["Does it matter now?", "এখন দরকারি?"])}</T></G>
    <T x={480} y={480} size={34} w={650} fill={ink} o={during(t, 2.4, 5, 0.3)}>{s(["left is past, right is future", "বাঁয়ে অতীত, ডানে ভবিষ্যৎ"])}</T>
  </>;
};

/** One idea, held together; the odd sentence goes out */
export const paragraph: Scene = ({ t, s }) => {
  const rows: [string, number, [string, string]][] = [["Studying in a group helps me learn faster.", 5, ["topic", "মূল কথা"]], ["When I explain a topic, I see my own gaps.", 12, ["reason", "কারণ"]], ["Last week a friend fixed my binary mistake.", 15.4, ["example", "উদাহরণ"]], ["My friend also has a red bicycle.", 18.6, ["?", "?"]], ["So I meet two friends before every quiz.", 22, ["closing", "শেষ কথা"]]];
  const out = at(t, 29.4, 1.2);
  return <>
    <G o={1 - at(t, 4.7, 0.4)}><Dot x={480} y={248} r={128} fill={paper} /><T x={480} y={218} size={116} w={800} fill={ink}>1</T><T x={480} y={304} size={38} w={700} fill={ink}>{s(["idea", "ধারণা"])}</T><T x={480} y={446} size={38} w={700} fill={ink} o={at(t, 2.4)}>{s(["not two", "দুটো না"])}</T></G>
    <G o={at(t, 4.9, 0.4)}>
      <Box x={560} y={270} w={740} h={460} r={30} fill={paper} />
      {rows.map(([en, a, tag], i) => { const odd = i === 3, y0 = 92 + i * 89, y = i === 4 ? mix(y0, y0 - 89, out) : y0, k = at(t, a, 0.6), first = i === 0 || i === 4; return <G key={i} o={k * (odd ? 1 - out : 1)} x={odd ? out * 260 : 0} y={odd ? out * 60 : 0}><Box x={560} y={y} w={690} h={72} r={16} fill={first ? sun : odd && t > 28 ? "#ffd9d0" : "#eef0ea"} /><T x={234} y={y} size={29} w={first ? 750 : 600} fill={ink} a="start">{en}</T><T x={172} y={y} size={29} w={800} fill={ink} a="end">{s(tag)}</T>{odd && <Line p={[232, y, 700, y]} k={at(t, 28.3, 0.6)} stroke="#c8321f" sw={6} />}</G>; })}
      <G o={at(t, 31)}><T x={560} y={450} size={31} w={700} fill={ink}>{s(["Now every line holds the same idea.", "এখন প্রতিটা লাইনে একই ধারণা।"])}</T></G>
    </G>
  </>;
};

/** Sixty seconds as a clock */
export const intro: Scene = ({ t, s }) => {
  const parts: [number, number, [string, string], string][] = [[10, 6, ["Greeting and name", "সালাম আর নাম"], "Good morning. I am Nadia."], [20, 13, ["Where, and what you study", "কোথা থেকে, কী পড়ো"], "I come from Bogura. I study CSE."], [20, 20, ["One thing you like", "পছন্দের একটা জিনিস"], "I like chess. I play every Friday."], [10, 27, ["Goal and thank you", "লক্ষ্য আর ধন্যবাদ"], "I want to build games. Thank you."]];
  const cx = 254, cy = 270, R = 176, pt = (sec: number, r: number) => { const a = (sec / 60) * 2 * Math.PI - Math.PI / 2; return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))]; };
  const hand = track(t, [[0, 0], [6, 10], [13, 30], [20, 50], [27, 60]], 6), last = at(t, 33, 0.6); let from = 0;
  return <>
    <Dot x={cx} y={cy} r={R + 34} fill={paper} />
    {parts.map(([n, a], i) => { const f = from, k = at(t, a, 0.6); from += n; const [x1, y1] = pt(f + 0.7, R), [x2, y2] = pt(f + n - 0.7, R), [tx, ty] = pt(f + n / 2, R - 62), now = t >= a && (i === 3 ? t < 33 : t < parts[i + 1][1]); return <g key={i}><path d={`M${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}`} fill="none" stroke={now ? sun : k > 0.5 ? ink : dim} strokeWidth={now ? 40 : 30} /><T x={tx} y={ty} size={38} w={800} fill={ink} o={0.25 + 0.75 * k}>{n}</T></g>; })}
    <Line p={[cx, cy, ...(pt(hand, R - 98) as [number, number])]} stroke="#c8321f" sw={9} /><Dot x={cx} y={cy} r={14} fill={ink} />
    <G o={1 - at(t, 5.7, 0.3)}><T x={712} y={230} size={74} w={800} fill={ink}>{s(["60 seconds", "৬০ সেকেন্ড"])}</T><T x={712} y={312} size={40} w={650} fill={ink}>{s(["Who are you?", "তুমি কে?"])}</T></G>
    {parts.map(([n, a, name, en], i) => <G key={i} o={at(t, a, 0.5) * (1 - last)}><Box x={700} y={96 + i * 116} w={440} h={102} r={22} fill={t >= a && (i === 3 || t < parts[i + 1][1]) ? paper : "rgb(255 255 255 / .42)"} /><T x={500} y={76 + i * 116} size={30} w={800} fill={ink} a="start">{s(name)}</T><T x={500} y={116 + i * 116} size={25} w={550} fill={ink} a="start">{en}</T><title>{n}</title></G>)}
    <G o={last}><T x={700} y={150} size={104} w={800} fill={ink}>× 3</T><T x={700} y={238} size={40} w={700} fill={ink}>{s(["Practise aloud", "জোরে জোরে অভ্যাস"])}</T><T x={700} y={330} size={40} w={700} fill={ink} o={at(t, 34.6)}>{s(["Look at people,", "মানুষের দিকে তাকাও,"])}</T><T x={700} y={384} size={40} w={700} fill={ink} o={at(t, 35.2)}>{s(["not at the floor.", "মেঝের দিকে না।"])}</T></G>
  </>;
};
