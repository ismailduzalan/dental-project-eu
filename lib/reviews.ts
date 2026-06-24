export type PatientReview = {
  name: string;
  date: string;
  comment: string;
  rating: number;
  imageSrc?: string;
  avatarClassName?: string;
  location?: string;
  treatment?: string;
};

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    name: 'Sura Ramiq',
    date: '5 months ago',
    rating: 5,
    comment:
      'I am very satisfied, they did everything very well. I am very happy with the people who treated my tooth there 😄🦷❤️',
    avatarClassName: 'bg-[#34A853] text-white border-[#34A853]',
  },
  {
    name: 'Дина Дослаева',
    date: '7 months ago',
    rating: 5,
    comment:
      'за короткое время вылечила все зубы, супер! спасибо доктору Бураку и ассистенту Айше за отлично выполненную работу! довольна обслуживанием🥰',
    avatarClassName: 'bg-purple-100 text-purple-700 border-purple-200',
  },
  {
    name: 'Sakin Saeedi',
    date: '1 year ago',
    rating: 5,
    imageSrc: '/sakin-saeedi.png',
    comment:
      '- "Ich war sehr zufrieden mit meinem Besuch beim Zahnarzt." - "Das Team war freundlich und professionell." - "Die Praxis war sauber und gut organisiert." - "Mein Zahnarzt hat sich Zeit genommen, um meine Fragen zu beantworten und mich über meine Behandlungsoptionen zu informieren." - "Die Behandlung war schmerzfrei und effektiv." Ich bin extera deswegen in die Türkei gekommen.',
  },
];
