export default function Offer() {
  const startups = [
    {
      name: "SEVAK",
      description: "Connection between household main and people who want them",
      users: "10K+",
      growth: "110%",
      year: "2022",
      members: "3 Members",
      funding: "50L",
    },
    {
      name: "SEVAK",
      description: "Connection between household main and people who want them",
      users: "10K+",
      growth: "110%",
      year: "2022",
      members: "3 Members",
      funding: "50L",
    },
    {
      name: "SEVAK",
      description: "Connection between household main and people who want them",
      users: "10K+",
      growth: "110%",
      year: "2022",
      members: "3 Members",
      funding: "50L",
    },
  ];

  return (
    <section className="px-16 py-24 bg-black-50">
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-5xl font-bold mb-4">
          Our Incubated <span className="text-purple-500">Startups</span>
        </h2>
        <p className="text-gray-600 text-lg">
          Meet the innovative startups we've nurtured from ideation to successful ventures. 
          These are just a few success stories from our thriving ecosystem.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {startups.map((startup, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-lg transition-shadow"
          >
            {/* Growing Badge */}
            <div className="inline-block">
              <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-linear-to-r from-purple-400 to-blue-400 text-white">
                Growing
              </span>
            </div>

            {/* Startup Name */}
            <h3 className="text-3xl font-bold mt-6 mb-3">
              {startup.name}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              {startup.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-100 rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold text-purple-600">{startup.users}</p>
                <p className="text-sm text-gray-600 mt-1">Users</p>
              </div>
              <div className="bg-gray-100 rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold text-purple-600">{startup.growth}</p>
                <p className="text-sm text-gray-600 mt-1">Growth</p>
              </div>
            </div>

            {/* Footer Info */}
            <div className="flex justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
              <span>{startup.year}</span>
              <span>{startup.members}</span>
              <span>{startup.funding}</span>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-12">
        <button className="px-8 py-3 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors">
          View All Startups
        </button>
      </div>
    </section>
  );
}