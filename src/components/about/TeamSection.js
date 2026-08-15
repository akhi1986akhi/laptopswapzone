// components/about/TeamSection.js
const team = [
  { name: "Aisha Rahman", role: "Co-founder & CEO", initials: "AR", accent: "#4C8DFF" },
  { name: "Marcus Webb", role: "Co-founder & Head of Ops", initials: "MW", accent: "#B4FF39" },
  { name: "Priya Nair", role: "Head of Inspection", initials: "PN", accent: "#FFD166" },
  { name: "Tom Ellery", role: "Head of Support", initials: "TE", accent: "#A78BFA" },
];

export default function TeamSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-8">
          THE_TEAM
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div
                className="w-full aspect-square flex items-center justify-center border mx-auto mb-4 font-display text-2xl font-semibold"
                style={{ borderColor: member.accent, color: member.accent }}
              >
                {member.initials}
              </div>
              <p className="text-sm font-medium text-[#F5F7FA]">{member.name}</p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">{member.role.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}