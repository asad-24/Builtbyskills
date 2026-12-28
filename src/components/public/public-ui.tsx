import Link from "next/link"

import { CourseArtwork } from "@/components/public/course-artwork"
import { Button } from "@/components/ui/button"
import { formatMoney } from "@/lib/format"
import type { Course } from "@/types/lms"
import { getTrackOverview } from "@/lib/courses/catalog"

export function PublicNotice({ title, message }: { title: string; message: string }) {
  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-950">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-6">{message}</p>
    </div>
  )
}

export function CourseCard({ course }: { course: Course }) {
  const overview = getTrackOverview(course.slug)
  const aiCourse = overview?.mentorship ? overview : undefined
  const title = aiCourse?.title ?? course.title
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <CourseArtwork slug={course.slug} image={course.thumbnail_url} title={title} showTitle />
      <div className="p-5">
        {course.category ? <p className="text-xs font-semibold uppercase tracking-wide text-lime-700">{course.category}</p> : null}
        <h2 className="mt-2 break-words text-xl font-semibold text-slate-950">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{aiCourse?.summary ?? course.short_description}</p>
        {aiCourse?.mentorship ? <p className="mt-4 w-fit rounded-lg border border-[#FDBE01]/40 bg-[#FFF4CC] px-3 py-2 text-xs font-bold leading-5 text-[#02062C]">{aiCourse.mentorship}</p> : null}
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
          {course.level ? <span className="rounded-full bg-slate-100 px-2 py-1">{course.level}</span> : null}
          <span className="rounded-full bg-slate-100 px-2 py-1">{course.duration_text ?? "Flexible"}</span>
          <span className="rounded-full bg-lime-100 px-2 py-1 text-lime-800">{formatMoney(course.price, course.currency)}</span>
        </div>
        <div className="mt-5 flex gap-2">
          <Button asChild variant="outline">
            <Link href={`/courses/${course.slug}`}>View Details</Link>
          </Button>
          <Button asChild>
            <Link href={`/courses/${course.slug}`}>Explore Course</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
