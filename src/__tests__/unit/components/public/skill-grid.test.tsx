import { describe, expect, it } from "vitest"
import { within } from "@testing-library/react"
import { Target } from "lucide-react"

import "@/test/mocks/next-link"
import { render, screen } from "@/test/utils/render"
import { SkillGrid, type SkillTrack } from "@/components/builtbyskills/skill-grid"
import { getTrackOverview } from "@/lib/courses/catalog"

const tracks: SkillTrack[] = ["digital-marketing", "shopify", "amazon", "ebay", "graphic-design"].map((slug, index) => ({
  id: slug,
  number: String(index + 1).padStart(2, "0"),
  title: getTrackOverview(slug)?.title ?? slug,
  description: getTrackOverview(slug)?.summary ?? slug,
  image: `/img/courses/${slug}.webp`,
  imageAlt: `${slug} workspace`,
  icon: Target,
  featured: index === 0,
}))

describe("skill track navigation", () => {
  it("keeps every course's details-first enrollment journey accessible", () => {
    render(<SkillGrid courses={tracks} selectedTrack="digital-marketing" />)

    expect(screen.getAllByRole("article")).toHaveLength(5)
    for (const track of tracks) {
      const card = within(screen.getByRole("article", { name: track.title }))
      expect(card.getByRole("heading", { name: track.title, level: 3 })).toBeInTheDocument()
      expect(card.getByText(track.description)).toBeInTheDocument()
      expect(card.getByRole("img", { name: track.imageAlt })).toHaveAttribute("loading", "lazy")
      expect(card.getByRole("link", { name: `Learn more about ${track.title}` })).toHaveAttribute("href", `/courses/${track.id}`)
      expect(card.getByRole("link", { name: `Join ${track.title} track` })).toHaveAttribute("href", `/courses/${track.id}`)
      if (["digital-marketing", "graphic-design"].includes(track.id)) {
        expect(card.getByText("Free Fiverr Mentorship Included")).toBeInTheDocument()
      } else {
        expect(card.queryByText("Free Fiverr Mentorship Included")).not.toBeInTheDocument()
      }
    }
  })
})
