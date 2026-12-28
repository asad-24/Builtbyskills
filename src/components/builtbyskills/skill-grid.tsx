"use client"

import Image from "next/image"
import { ArrowRight, ChevronRight, Sparkles, type LucideIcon } from "lucide-react"

import { NavigationLink } from "@/components/public/navigation-link"
import { getTrackDetailsHref, getTrackOverview } from "@/lib/courses/catalog"
import { cn } from "@/lib/utils"

export type SkillTrack = {
  id: string
  number: string
  title: string
  navigationTitle?: string
  description: string
  icon: LucideIcon
  image: string
  imageAlt: string
  featured?: boolean
}

export function SkillGrid({ courses, selectedTrack }: {
  courses: SkillTrack[]
  selectedTrack: string
}) {
  return (
    <div className="mt-8 grid min-w-0 grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-6">
      {courses.map(course => (
        <SkillCard key={course.id} course={course} selected={selectedTrack === course.id} />
      ))}
    </div>
  )
}

function SkillCard({ course, selected }: { course: SkillTrack; selected: boolean }) {
  const Icon = course.icon
  const href = getTrackDetailsHref(course.id)
  const mentorship = getTrackOverview(course.id)?.mentorship

  return (
    <article
      id={course.id}
      aria-labelledby={`${course.id}-title`}
      className={cn(
        "group/skill relative flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-[#060B42] text-white transition-[border-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_12px_30px_-16px_rgba(2,6,44,0.35)] focus-within:border-[#FDBE01]",
        course.featured && "md:col-span-2 lg:col-span-1 lg:row-span-2",
        selected ? "border-[#FDBE01]" : "border-[#172052] hover:border-[#FDBE01]/70",
      )}
    >
      <div className={cn(
        "relative isolate aspect-[16/9] overflow-hidden bg-[#101735] lg:aspect-[2/1]",
        course.featured && "md:aspect-[2/1] lg:aspect-auto lg:min-h-80 lg:flex-1",
      )}>
        <Image
          src={course.image}
          alt={course.imageAlt}
          fill
          loading="lazy"
          sizes={course.featured
            ? "(min-width: 1564px) 572px, (min-width: 1024px) 40vw, (min-width: 768px) 94vw, 100vw"
            : "(min-width: 1564px) 440px, (min-width: 1024px) 30vw, (min-width: 768px) 48vw, 100vw"}
          className="object-cover transition-transform duration-500 motion-safe:group-hover/skill:scale-[1.025]"
        />
        <span className="absolute left-4 top-4 inline-flex min-h-8 items-center gap-2 rounded-full border border-white/15 bg-[#02062C] px-3 text-[0.65rem] font-bold uppercase tracking-wider text-white">
          <span className="text-[#FDBE01]">{course.number}</span>
          {course.featured ? <span>Featured track</span> : null}
        </span>
        <span aria-hidden="true" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/15 bg-[#02062C] text-[#FDBE01]">
          <Icon className="size-4" />
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col p-5 xl:p-6", course.featured && "lg:flex-none lg:p-7")}>
        <h3 id={`${course.id}-title`} className={cn(
          "break-words text-[1.4rem] font-extrabold uppercase leading-tight tracking-tight xl:text-2xl",
          course.featured && "sm:text-3xl lg:text-[2rem] xl:text-4xl",
          mentorship && "text-balance text-[1.375rem] normal-case leading-[1.18] xl:text-[1.625rem]",
          mentorship && course.featured && "sm:text-[1.75rem] lg:text-[1.75rem] xl:text-[2rem]",
        )}>
          {mentorship && course.title.startsWith("AI-Powered ") ? <><span className="text-[#FDBE01]">AI-Powered</span>{" "}{course.title.slice("AI-Powered ".length)}</> : course.title}
        </h3>
        <p className={cn("mt-3 max-w-md text-sm leading-6 text-[#CED3EC]", !mentorship && "mb-6")}>
          {course.description}
        </p>
        {mentorship ? <p className="mb-6 mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-[#FDBE01]/30 bg-[#FDBE01]/10 px-3 py-2 text-xs font-bold leading-5 text-[#FDBE01]"><Sparkles aria-hidden="true" className="size-3.5 shrink-0" /><span>{mentorship}</span></p> : null}
        <div className="mt-auto grid w-full max-w-sm grid-cols-2 gap-2.5">
          <NavigationLink
            href={href}
            aria-label={`Learn more about ${course.title}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#7881AD] px-3 text-xs font-bold text-white transition-colors hover:border-[#FDBE01] hover:text-[#FDBE01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDBE01] xl:text-[0.8125rem]"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">Learn More<ArrowRight aria-hidden="true" className="size-3.5 shrink-0" /></span>
          </NavigationLink>
          <NavigationLink
            href={href}
            aria-label={`Join ${course.title} track`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#FDBE01] bg-[#FDBE01] px-3 text-xs font-bold text-[#02062C] transition-colors hover:border-[#FFD34D] hover:bg-[#FFD34D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDBE01] xl:text-[0.8125rem]"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">Join Track<ChevronRight aria-hidden="true" className="size-3.5 shrink-0" /></span>
          </NavigationLink>
        </div>
      </div>
    </article>
  )
}
