import { ExperienceTimeline } from "./ExperienceTimeline";

/* Experience: the pinned year timeline, on every screen size. */
export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head">
          <div className="section-title-wrap">
            <h2 id="experience-title" className="section-title">
              Experience
            </h2>
          </div>
          <p className="section-lede">
            Nearly 3 years of research, reporting and finance work, starting with the latest.
          </p>
        </div>

        <ExperienceTimeline />
      </div>
    </section>
  );
}
