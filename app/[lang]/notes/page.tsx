import { NotesPage } from "@/components/learn/Notes";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/notes", ["PDF notes, first semester of CSE", "পিডিএফ নোট, CSE প্রথম সেমিস্টার"], ["One A4 sheet for every topic: the idea, the steps, one worked example, mistakes and questions.", "প্রতিটা টপিকে একটা A4 শিট: মূল কথা, ধাপ, করা উদাহরণ, ভুল আর প্রশ্ন।"]);
export default function Page() { return <NotesPage />; }
