import GradientSpheres from "../components/GradientSpheres";
import TitleHeader from "../components/TitleHeader";

const Certification = () => {
  return (
    <section
      id="certification"
      className="relative py-20 px-5 md:px-10 lg:px-20 overflow-hidden"
    >
      {/* Background spheres for effect */}
      <GradientSpheres
        sphere1Class="about-gradient-sphere about-sphere-1"
        sphere2Class="about-gradient-sphere about-sphere-2"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <TitleHeader
          title="Certificates & Achievements"
          number="04"
          text="Proof of Learning & Excellence"
        />

        <div className="mt-10 md:mt-16 grid grid-cols-12 gap-5">
          {/* Certificate Card 1 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Generative AI</h2>
              <p className="mt-2 text-lg">
                Oracle Certified Generative AI Professional – 2025.
Advancing expertise in next-generation AI technologies.
              </p>
              <a
                href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=596DAD9E688123E4D70C79E0E413C31ABFC522A519BD01774ABFF4C2FE163C24"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>

          {/* Certificate Card 2 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Web Development by IBM</h2>
              <p className="mt-2 text-lg">
                Certified in Web Development Fundamentals by IBM – building strong foundations for modern web solutions.
              </p>
              <a
                href="https://www.credly.com/badges/c74e9951-90b7-4b03-8d1e-498f71d4eddc/public_url"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>
           {/* Certificate Card 3 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Artificial Intelligence by IBM</h2>
              <p className="mt-2 text-lg">
              Certified in Artificial Intelligence Fundamentals by IBM.
Building a strong foundation in AI for real-world applications.
              </p>
              <a
                href="https://www.credly.com/badges/ba94d585-335d-422a-9e6d-ff28c34af400/public_url"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>
                     {/* Certificate Card 3 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Certified: SQL (Advanced)</h2>
              <p className="mt-2 text-lg">
              HackerRank Certified: SQL (Advanced) – mastering query optimization, data modeling, indexing, window functions, and pivots.
              </p>
              <a
                href="https://www.hackerrank.com/certificates/iframe/9d5ae9e55981"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>

          
                     {/* Certificate Card 3 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Microsoft Certified: Foundational C#</h2>
              <p className="mt-2 text-lg">
             Mastered C# foundations with Microsoft via FreeCodeCamp — from console apps to debugging.
Completed rigorous 35-hour training and certification exam, earning hands-on proficiency.
              </p>
              <a
                href="https://www.freecodecamp.org/certification/fcc2c563e83-1654-48fb-b1f7-b93b8353097d/foundational-c-sharp-with-microsoft"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>
                             {/* Certificate Card 4 */}
          <div className="card col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">Oracle Certified Developer</h2>
              <p className="mt-2 text-lg">
              Oracle Cloud Infrastructure 2025 Certified Developer Professional certification.
              </p>
              <a
                href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=5CDE2D9E25A6974038E7C94CE968B4780C6CF86AB3FD5067FB56783270ABD108"
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <img src="/images/arrowupright.svg" alt="view" className="w-5 h-5" />
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
