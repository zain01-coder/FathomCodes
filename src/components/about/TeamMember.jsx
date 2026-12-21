// One team member. No card: only the photo area has a surface.
export default function TeamMember({ member, index }) {
  const titleId = `team-${member.id}`

  return (
    <article aria-labelledby={titleId} style={{ '--d': `${index * 80}ms` }} className="team-member">
      <div className="member-photo aspect-square overflow-hidden rounded-[var(--radius-control)] border border-line bg-bg-surface">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.photoAlt || member.name}
            loading="lazy"
            className="member-img h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Photo placeholder for ${member.name}`}
            className="flex h-full w-full items-center justify-center p-6 text-center text-[15px] text-text-body"
          >
            [Photo: team member]
          </div>
        )}
      </div>

      <h3
        id={titleId}
        className="mt-6 font-display text-[28px] leading-[1.15] font-normal text-text-high"
      >
        {member.name}
      </h3>
      <p className="mt-2 text-[15px] font-medium text-accent-light">{member.role}</p>
      <p className="mt-4 text-[15px] leading-[1.6] text-text-body">{member.description}</p>

      <p className="mt-6 flex gap-[22px] text-[15px]">
        <a href={member.links.github} className="member-link">
          GitHub
        </a>
        <a href={member.links.linkedin} className="member-link">
          LinkedIn
        </a>
      </p>
    </article>
  )
}
