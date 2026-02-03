export default function Hero() {
  return (
    <section className="grid grid-cols-2 gap-12 px-16 py-20">
      {/* LEFT SIDE: TEXT CONTENT */}
      <div>
        {/* Tag / Badge */}
        <span className="inline-block bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm">
          Empowering Student Entrepreneurs
        </span>

        {/* Main Heading */}
        <h1 className="text-5xl font-bold mt-6 leading-tight">
          Welcome To <span className="text-purple-600">IIC</span>
        </h1>

        {/* Description */}
        <p className="text-gray-600 mt-4 max-w-md">
          The Entrepreneurship Cell of our college — fostering innovation,
          building startups, and creating tomorrow’s leaders today.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition">
            EXPLORE MORE
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-md hover:bg-gray-100 transition">
            JOIN US
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: FEATURE CARDS */}
      <div className="bg-purple-100 rounded-2xl p-10 grid grid-cols-2 gap-6">
        {["INNOVATION", "GROWTH", "COMMUNITY", "SUCCESS"].map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl flex items-center justify-center font-medium shadow-sm h-24"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
