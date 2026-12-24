// Team member data
// This file imports team member data from JSON files in ./team/ directory
// To edit team members, edit the JSON files directly in src/data/team/.
// Each member needs: name and role. linkedinUrl is optional — when present the
// member's card links to it. photo is optional (a path under public/); without
// it the card renders an initials monogram.

import member1 from './team/xochipilli-alex-jose-medrano.json'
import member2 from './team/elizabeth-teyuca.json'
import member3 from './team/chalchihuitzili-salvador-melgoza.json'
import member4 from './team/ruben-jr-gonzalez.json'
import member5 from './team/quetzal-victor-manuel-lopez.json'

export type TeamMember = {
  /** Full name; the first + last initials seed the avatar monogram. */
  name: string
  /** Role or title, e.g. "Founder", "Program Lead", "Treasurer". */
  role: string
  /** Optional Nahuatl title, shown above the role. */
  nahuatlTitle?: string
  /**
   * Optional LinkedIn profile URL. Must be `https://` on linkedin.com (or a
   * subdomain) to render as a link — TeamMemberCard's `safeLinkedInUrl()`
   * ignores any other host or scheme, so the card shows without a link.
   */
  linkedinUrl?: string
  /** Optional portrait path under public/, e.g. "/Images/team/name.webp". */
  photo?: string
}

export const team: TeamMember[] = [member1, member2, member3, member4, member5]

// `team` is assembled from a fixed list of JSON imports, so its length never
// drops to 0 when a fork blanks those JSON files (rather than deleting entries).
// `configuredTeam` is the subset with the required `name` populated — the Team
// section and its Header/Footer nav link all key visibility off this list so
// they self-hide together instead of rendering empty cards / dead anchors.
export const configuredTeam: TeamMember[] = team.filter(
  (member) => typeof member.name === 'string' && member.name.trim().length > 0
)
