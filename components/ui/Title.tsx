import { cx } from "@/lib/base";
/** Heading in two weights: first bold, then light */
export function Title({ bold, thin, as: H = "h2", size = "title-lg", br, className }: { bold: string; thin?: string; as?: "h1" | "h2" | "h3"; size?: string; br?: boolean; className?: string }) { return <H className={cx(size, className)}>{bold}{thin && <> <span className={cx("thin", br && "sm:block")}>{thin}</span></>}</H>; }
