export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto text-center py-20">
      <h1 className="text-4xl md:text-6xl font-extrabold">
        AI-Powered Career Copilot
      </h1>

      <p className="text-gray-600 text-lg md:text-xl mt-6 leading-relaxed">
        Build ATS-friendly resumes, prepare for coding interviews, and land your
        dream internship with AI.
      </p>

      <div className="flex justify-center gap-4 mt-8">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
          Get Started
        </button>

        <button className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300">
          Learn More
        </button>
      </div>
    </section>
  );
}
