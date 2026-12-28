import { beforeEach, describe, expect, it, vi } from "vitest"
import "@/test/mocks/next-link"
import "@/test/mocks/next-image"
import { render, screen } from "@/test/utils/render"

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND") } }))
vi.mock("@/features/admin/data", () => ({ getPublicCourses: vi.fn(), getPublicCourseBySlug: vi.fn() }))
import { getPublicCourses, getPublicCourseBySlug } from "@/features/admin/data"
import CourseDetailPage from "@/app/courses/[slug]/page"
import { generateMetadata } from "@/app/courses/[slug]/page"
import { aiCourseCopy, getTrackOverview } from "@/lib/courses/catalog"

const course = {
  id: "published-shopify", slug: "shopify-18ffb88a", title: "Shopify", description: "Store skills", price: 10000, currency: "PKR",
  outcomes: ["Build a storefront"], requirements: ["Laptop"], course_sections: [{ id: "section", title: "Live course outline", lessons: [{ id: "lesson", title: "Your first store", lesson_type: "video" }] }],
}

describe("Track details and enrollment journey", () => {
  beforeEach(() => {
    vi.mocked(getPublicCourses).mockResolvedValue({ ok: true, data: [course] } as never)
    vi.mocked(getPublicCourseBySlug).mockResolvedValue({ ok: true, data: course } as never)
  })
  it.each([
    ["digital-marketing", "meta-ads"],
    ["graphic-design", "graphic-designing"],
  ] as const)("shows advanced AI content for %s through the existing %s alias", async (slug, alias) => {
    const copy = aiCourseCopy[slug]
    const record = { ...course, id: `published-${slug}`, slug: `${slug}-18ffb88a`, title: "Legacy course title" }
    vi.mocked(getPublicCourses).mockResolvedValue({ ok: true, data: [record] } as never)
    vi.mocked(getPublicCourseBySlug).mockResolvedValue({ ok: true, data: record } as never)
    render(await CourseDetailPage({ params: Promise.resolve({ slug: alias }) }))
    expect(getPublicCourseBySlug).toHaveBeenCalledWith(record.slug)
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(copy.title)
    expect(screen.getByText(copy.summary)).toBeInTheDocument()
    expect(screen.getAllByText(copy.mentorship)).toHaveLength(2)
    expect(screen.getByText("Build a storefront")).toBeInTheDocument()
    expect(screen.getAllByText(getTrackOverview(slug)!.modules[0].title)).toHaveLength(2)
    expect(screen.getByRole("link", { name: "Enroll Now" })).toHaveAttribute("href", `/enroll?course=${record.id}`)
    expect(await generateMetadata({ params: Promise.resolve({ slug: alias }) })).toMatchObject({ title: `${copy.title} | Builtbyskills`, description: copy.summary })
  })
  it("resolves a short track link and keeps enrollment linked to the published course", async () => {
    render(await CourseDetailPage({ params: Promise.resolve({ slug: "shopify" }) }))
    expect(getPublicCourseBySlug).toHaveBeenCalledWith("shopify-18ffb88a")
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shopify Complete Course")
    expect(screen.getByText("Product selection and competitor analysis")).toBeInTheDocument()
    expect(screen.getByText("Your first store")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Enroll Now" })).toHaveAttribute("href", "/enroll?course=published-shopify")
  })
  it("does not expose a track without a published course", async () => {
    vi.mocked(getPublicCourses).mockResolvedValue({ ok: true, data: [] })
    await expect(CourseDetailPage({ params: Promise.resolve({ slug: "shopify" }) })).rejects.toThrow("NEXT_NOT_FOUND")
  })
})
