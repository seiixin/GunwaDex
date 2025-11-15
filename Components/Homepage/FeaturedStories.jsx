export default function FeaturedStories() {
  const dots = [0, 1, 2, 3, 4];

  return (
    <section className="mt-6 mb-8">
      {/* Label: Featured Stories */}
      <div className="inline-flex items-center px-4 py-2 bg-black text-white rounded-full text-sm font-semibold relative">
        <span className="mr-2 text-lg">⚡</span>
        <span>Featured Stories</span>

        {/* Bottom-left small triangle */}
        <div className="absolute left-6 top-full w-3 h-3 bg-black rotate-45 -mt-1" />
      </div>

      {/* Banner (image defines its own height) */}
      <div className="mt-4 rounded-2xl overflow-hidden shadow-md w-full">
        <img
          src="/images/tapas.banner.png" // 🔁 palitan mo sa actual image path
          alt="Featured Story - GAYUMA"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Slider dots */}
      <div className="flex justify-center gap-2 mt-3">
        {dots.map((idx) => (
          <span
            key={idx}
            className={
              "w-2.5 h-2.5 rounded-full " +
              (idx === 2 ? "bg-black" : "bg-[#e5c1a1]")
            }
          />
        ))}
      </div>
    </section>
  );
}
