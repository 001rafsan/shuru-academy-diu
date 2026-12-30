import { CoursesPage } from "@/components/learn/CourseViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/courses", ["Free CSE courses, first semester", "ফ্রি CSE কোর্স, প্রথম সেমিস্টার"], ["Animated lessons in Computer Fundamentals, Mathematics I, Biology and Chemistry for Computation, and Basic Functional English.", "কম্পিউটার ফান্ডামেন্টালস, ম্যাথমেটিকস ১, বায়োলজি ও কেমিস্ট্রি আর বেসিক ইংলিশের অ্যানিমেশন লেসন।"]);
export default function Page() { return <CoursesPage />; }
