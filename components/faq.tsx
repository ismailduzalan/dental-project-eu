import { FAQ_ITEMS } from '@/lib/faqs';

export default function Faq() {
  return (
    <section id="faq" className="py-[50px] px-4 bg-slate-50" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-lg">
            Common questions from international patients visiting our Istanbul clinic
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-200">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group px-5 py-1 first:rounded-t-2xl last:rounded-b-2xl">
              <summary className="cursor-pointer list-none py-4 font-semibold text-slate-900 marker:content-none flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className="text-blue-600 text-xl leading-none transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-4 text-slate-600 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
