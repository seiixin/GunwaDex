const mockStories = [
  { id: 1, title: "GAYUMA", rating: 5.0 },
  { id: 2, title: "Prince of Underworld", rating: 4.6 },
  { id: 3, title: "Curtain Call", rating: 4.6 },
  { id: 4, title: "Aster", rating: 4.6 }
];

export default function NewEpisodes() {
  return (
    <section className="section">
      <div className="section-header">
        <span role="img" aria-label="new">
          🆕
        </span>
        <span>New Episodes</span>
      </div>

      <div className="section-grid">
        {mockStories.map((story) => (
          <article key={story.id} className="story-card">
            <div className="story-thumb" />
            <div className="story-body">
              <div className="story-title">{story.title}</div>
              <div className="story-meta">
                <span>★★★★★ {story.rating.toFixed(1)}</span>
                <span className="badge-new">NEW</span>
              </div>
              <div>
                <span className="episode-pill">Episode 32</span>
                <span className="episode-pill">Episode 31</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
