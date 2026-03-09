export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  questions: Question[];
}

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Matematika',
    description: 'Asosiy matematik amallar va mantiqiy masalalar',
    icon: 'Calculator',
    color: 'bg-blue-500',
    questions: [
      { id: 'm1', text: '2 + 2 * 2 = ?', options: ['6', '8', '4', '10'], correctAnswerIndex: 0 },
      { id: 'm2', text: 'Qaysi son tub son hisoblanadi?', options: ['15', '21', '23', '27'], correctAnswerIndex: 2 },
      { id: 'm3', text: 'Kvadratning tomoni 5 ga teng. Uning yuzini toping.', options: ['20', '25', '10', '15'], correctAnswerIndex: 1 },
      { id: 'm4', text: 'Uchburchakning ichki burchaklari yig\'indisi nechaga teng?', options: ['90', '180', '360', '270'], correctAnswerIndex: 1 },
      { id: 'm5', text: '120 ning 20% i nechaga teng?', options: ['20', '24', '30', '40'], correctAnswerIndex: 1 },
      { id: 'm6', text: 'x + 15 = 40 tenglamani yeching.', options: ['15', '20', '25', '35'], correctAnswerIndex: 2 }
    ]
  },
  {
    id: 'history',
    name: 'Tarix',
    description: "O'zbekiston va jahon tarixi bo'yicha savollar",
    icon: 'Landmark',
    color: 'bg-amber-500',
    questions: [
      { id: 'h1', text: 'Amir Temur qachon tug\'ilgan?', options: ['1336-yil', '1346-yil', '1370-yil', '1405-yil'], correctAnswerIndex: 0 },
      { id: 'h2', text: 'Ikkinchi jahon urushi qachon boshlangan?', options: ['1939-yil', '1941-yil', '1945-yil', '1914-yil'], correctAnswerIndex: 0 },
      { id: 'h3', text: 'O\'zbekiston qachon mustaqillikka erishgan?', options: ['1989-yil', '1990-yil', '1991-yil', '1992-yil'], correctAnswerIndex: 2 },
      { id: 'h4', text: 'Buyuk Ipak yo\'li qaysi davlatdan boshlangan?', options: ['Hindiston', 'Xitoy', 'Eron', 'Misr'], correctAnswerIndex: 1 },
      { id: 'h5', text: 'Alisher Navoiy qaysi shaharda tug\'ilgan?', options: ['Samarqand', 'Buxoro', 'Xirot', 'Toshkent'], correctAnswerIndex: 2 }
    ]
  },
  {
    id: 'english',
    name: 'Ingliz tili',
    description: 'Grammatika va so\'z boyligi',
    icon: 'BookOpen',
    color: 'bg-emerald-500',
    questions: [
      { id: 'e1', text: 'Choose the correct form: She ___ to school every day.', options: ['go', 'goes', 'going', 'went'], correctAnswerIndex: 1 },
      { id: 'e2', text: 'What is the synonym of "Happy"?', options: ['Sad', 'Angry', 'Joyful', 'Tired'], correctAnswerIndex: 2 },
      { id: 'e3', text: 'Translate: "Olma"', options: ['Banana', 'Orange', 'Apple', 'Grape'], correctAnswerIndex: 2 },
      { id: 'e4', text: 'Which one is a plural noun?', options: ['Child', 'Mouse', 'Teeth', 'Person'], correctAnswerIndex: 2 },
      { id: 'e5', text: 'I have been living here ___ 2010.', options: ['for', 'since', 'in', 'at'], correctAnswerIndex: 1 }
    ]
  },
  {
    id: 'it',
    name: 'Informatika',
    description: 'Kompyuter savodxonligi va dasturlash asoslari',
    icon: 'Monitor',
    color: 'bg-indigo-500',
    questions: [
      { id: 'it1', text: 'HTML qanday til?', options: ['Dasturlash tili', 'Belgilash tili', 'Ma\'lumotlar bazasi', 'Operatsion tizim'], correctAnswerIndex: 1 },
      { id: 'it2', text: 'RAM nima?', options: ['Doimiy xotira', 'Tezkor xotira', 'Protsessor', 'Video karta'], correctAnswerIndex: 1 },
      { id: 'it3', text: 'Eng mashhur operatsion tizimni toping.', options: ['Windows', 'Office', 'Chrome', 'Python'], correctAnswerIndex: 0 },
      { id: 'it4', text: '1 Bayt necha bitga teng?', options: ['4', '8', '16', '32'], correctAnswerIndex: 1 },
      { id: 'it5', text: 'Qaysi biri dasturlash tili emas?', options: ['Python', 'Java', 'HTML', 'C++'], correctAnswerIndex: 2 }
    ]
  },
  {
    id: 'geography',
    name: 'Geografiya',
    description: 'Davlatlar, poytaxtlar va tabiat',
    icon: 'Globe',
    color: 'bg-teal-500',
    questions: [
      { id: 'g1', text: 'Dunyodagi eng katta okean qaysi?', options: ['Atlantika', 'Hind', 'Tinch', 'Shimoliy Muz'], correctAnswerIndex: 2 },
      { id: 'g2', text: 'Avstraliyaning poytaxti qaysi shahar?', options: ['Sidney', 'Melburn', 'Kanberra', 'Pert'], correctAnswerIndex: 2 },
      { id: 'g3', text: 'O\'zbekiston nechta davlat bilan chegaradosh?', options: ['4', '5', '6', '7'], correctAnswerIndex: 1 },
      { id: 'g4', text: 'Eng uzun daryo qaysi?', options: ['Amazonka', 'Nil', 'Yanszi', 'Missisipi'], correctAnswerIndex: 1 },
      { id: 'g5', text: 'Yaponiyaning poytaxti qayer?', options: ['Seul', 'Pekin', 'Tokio', 'Kiotto'], correctAnswerIndex: 2 }
    ]
  },
  {
    id: 'physics',
    name: 'Fizika',
    description: 'Tabiat qonunlari va fizik hodisalar',
    icon: 'Zap',
    color: 'bg-purple-500',
    questions: [
      { id: 'p1', text: 'Kuchning o\'lchov birligi nima?', options: ['Joul', 'Vatt', 'Nyuton', 'Paskal'], correctAnswerIndex: 2 },
      { id: 'p2', text: 'Suv necha gradusda qaynaydi? (Selsiy)', options: ['50', '90', '100', '120'], correctAnswerIndex: 2 },
      { id: 'p3', text: 'Yorug\'lik tezligi qanchaga teng? (km/s)', options: ['300 000', '150 000', '1 000 000', '30 000'], correctAnswerIndex: 0 },
      { id: 'p4', text: 'Bosim qaysi harf bilan belgilanadi?', options: ['F', 'P', 'V', 'm'], correctAnswerIndex: 1 },
      { id: 'p5', text: 'Zichlikni topish formulasi qaysi?', options: ['p = m/V', 'F = ma', 'A = Fs', 'v = s/t'], correctAnswerIndex: 0 }
    ]
  }
];
