import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

type Review = {
  name: string;
  location?: string;
  treatment?: string;
  date: string;
  comment: string;
  imageSrc?: string;
  avatarClassName?: string;
};

const reviews: Review[] = [
  {
    name: 'Sura Ramiq',
    date: '5 months ago',
    comment:
      'I am very satisfied, they did everything very well. I am very happy with the people who treated my tooth there 😄🦷❤️',
    avatarClassName: 'bg-[#34A853] text-white border-[#34A853]',
  },
  {
    name: 'Дина Дослаева',
    date: '7 months ago',
    comment:
      'за короткое время вылечила все зубы, супер! спасибо доктору Бураку и ассистенту Айше за отлично выполненную работу! довольна обслуживанием🥰',
    avatarClassName: 'bg-purple-100 text-purple-700 border-purple-200',
  },
  {
    name: 'Sakin Saeedi',
    date: '1 year ago',
    imageSrc: '/sakin-saeedi.png',
    comment:
      '- "Ich war sehr zufrieden mit meinem Besuch beim Zahnarzt." - "Das Team war freundlich und professionell." - "Die Praxis war sauber und gut organisiert." - "Mein Zahnarzt hat sich Zeit genommen, um meine Fragen zu beantworten und mich über meine Behandlungsoptionen zu informieren." - "Die Behandlung war schmerzfrei und effektiv." Ich bin extera deswegen in die Türkei gekommen.',
  },
];

export default function ReviewsShowcase() {
  if (reviews.length === 0) return null;

  return (
    <section className="py-[34px] px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Patient Reviews</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={`${review.name}-${review.date}`} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    {review.imageSrc ? (
                      <div className="h-11 w-11 rounded-full overflow-hidden border border-slate-200">
                        <Image
                          src={review.imageSrc}
                          alt={`${review.name} review photo`}
                          width={44}
                          height={44}
                          className="h-full w-full object-cover object-center scale-125"
                        />
                      </div>
                    ) : (
                      <div
                        className={`h-11 w-11 rounded-full border flex items-center justify-center font-semibold ${
                          review.avatarClassName ?? 'border-slate-200 bg-slate-100 text-slate-700'
                        }`}
                      >
                        {review.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-slate-900">{review.name}</p>
                      {review.location ? <p className="text-sm text-slate-500">{review.location}</p> : null}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500">{review.date}</div>
                </div>

                <div className="flex items-center gap-1 mb-3" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {review.treatment ? <p className="text-sm font-medium text-blue-700 mb-3">{review.treatment}</p> : null}
                <p className="text-slate-700 leading-relaxed">{review.comment}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
