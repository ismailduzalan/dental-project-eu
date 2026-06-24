export default function About() {
  return (
    <section id="about" className="pt-[50px] pb-0 px-4 bg-white" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 id="about-heading" className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">About Magnahill Dental</h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              Magnahill Dental, operating in the heart of Istanbul for seven years, offers premium solutions in oral and dental health with its expert team of physicians. Combining its seven years of established experience with the latest technological devices brought by digital dentistry, our clinic provides services with high precision in the fields of implants, zirconium crowns, and aesthetic dentistry.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our infrastructure, equipped with modern dental technologies and intelligent imaging systems, both accelerates treatment processes and maximizes comfort. At Magnahill Dental, we continue to offer our patients long-lasting, aesthetic, and scientifically based results using cutting-edge digital workflows.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">7+</div>
                <div>
                  <div className="font-semibold text-slate-900">Years of Excellence</div>
                  <p className="text-slate-600 text-sm">Serving patients with dedication</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">10+</div>
                <div>
                  <div className="font-semibold text-slate-900">Qualified Professionals</div>
                  <p className="text-slate-600 text-sm">Dentists, specialists, and staff</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">8000+</div>
                <div>
                  <div className="font-semibold text-slate-900">Happy Patients</div>
                  <p className="text-slate-600 text-sm">Transformed smiles</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
