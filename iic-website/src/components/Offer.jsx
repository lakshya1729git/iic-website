export default function Offer() {
  const offers = [
    {
      title: "Workshops & Training",
      desc: "Regular workshops on business planning, product development, marketing strategies, and more.",
      color: "bg-green-200",
    },
    {
      title: "Mentorship Program",
      desc: "Connect with experienced entrepreneurs and industry experts for guidance and support.",
      color: "bg-cyan-200",
    },
    {
      title: "Funding Support",
      desc: "Help in securing seed funding, connecting with investors, and pitch preparation.",
      color: "bg-purple-200",
    },
    {
      title: "Ideation Sessions",
      desc: "Brainstorming sessions and hackathons to help you develop and refine your business ideas.",
      color: "bg-red-200",
    },
    {
      title: "Business Incubation",
      desc: "Access to incubation facilities, resources, and infrastructure to grow your startup.",
      color: "bg-yellow-200",
    },
    {
      title: "Networking Events",
      desc: "Connect with fellow entrepreneurs, investors, and industry leaders at our events.",
      color: "bg-pink-200",
    },
  ];

  return (
    <section className="px-16 py-24 bg-white">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold">What We Offer</h2>
        <p className="text-gray-500 mt-2">
          Comprehensive support and resources to help you turn your
          entrepreneurial dreams into reality.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-3 gap-10 mt-16">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition"
          >
            {/* Icon Placeholder */}
            <div
              className={`w-14 h-14 rounded-xl ${offer.color}`}
            ></div>

            {/* Title */}
            <h3 className="mt-4 font-semibold text-lg">
              {offer.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-2">
              {offer.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
