export interface Payment {
  id: number;
  createdAt: string;
  type: "electronic" | "cash";
  amount: number;
  customerName: string;
  customerInn: string;
  executorName: string;
  executorInn: string;
  examineeName: string;
  paymentComment: string;
  accountantComment: string;
}

export interface Invoice {
  id: number;
  type: "training" | "fee";
  examineeName: string;
  qualification: string;
  amount: number;
  customerName: string;
  customerInn: string;
  executorName: string;
  executorInn: string;
  purpose: string;
}

const fakeFirstNames = [
  "Иван",
  "Мария",
  "Алексей",
  "Елена",
  "Дмитрий",
  "Ольга",
  "Сергей",
  "Наталья",
  "Андрей",
  "Татьяна",
  "Виктория",
  "Роман",
  "Анна",
  "Павел",
  "Юлия",
  "Михаил",
  "Ксения",
  "Игорь",
  "Дарья",
  "Станислав",
];

const fakeLastNames = [
  "Иванов",
  "Петров",
  "Сидоров",
  "Смирнова",
  "Козлов",
  "Михайлов",
  "Федоров",
  "Волкова",
  "Андреев",
  "Кузнецова",
  "Лебедев",
  "Николаев",
  "Зайцева",
  "Григорьев",
  "Борисов",
  "Павлов",
  "Семёнова",
  "Макаров",
  "Орлова",
  "Васильев",
];

const fakeMiddles = [
  "Алексеевич",
  "Дмитриевна",
  "Сергеевич",
  "Ивановна",
  "Владимировна",
  "Олегович",
  "Павловна",
  "Михайлович",
  "Анатольевна",
  "Николаевна",
];

const companies = [
  "ООО Лидер",
  "ООО Ромашка",
  "АО ТехноПрогресс",
  "ИП Сидоров А.В.",
  "ГК Энергия",
  "НПО Космос",
  'Учебный центр "Знание"',
  "ООО Вектор",
  "АО ЭкзаменПро",
  "ИП Петрова М.С.",
  "ООО Сфера",
  "АО Навигатор",
  "ИП Козлов И.П.",
  'Центр подготовки кадров "Профи"',
  "ООО Инновации",
  "Фонд развития квалификаций",
  "ООО ТестЛаб",
  "АО Сертификация-Плюс",
  "ИП Миронов Р.К.",
  "ООО Платформа 2025",
];

const purposes = [
  "Оплата за курс по веб-разработке",
  "Оплата сертификации по квалификации FR-2025",
  "Уплата пошлины за аттестацию специалиста",
  "Оплата обучения по DevOps",
  "Погашение задолженности за практический экзамен",
  "Оплата стажировки и тестирования",
  "Оплата квалификации системного аналитика",
  "Взнос за участие в программе переподготовки",
  "Оплата за экзамен по управлению проектами",
  "Оплата программного обеспечения и тестирования",
];

const qualifications = [
  "FR-2025",
  "BE-001",
  "DO-002",
  "QA-100",
  "AN-202",
  "SA-301",
  "DS-005",
  "UX-099",
  "PM-001",
  "TL-007",
];

// === Вспомогательные функции ===
const getRandomItem = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const generateFullName = (): string => {
  const firstName = getRandomItem(fakeFirstNames);
  const lastName = getRandomItem(fakeLastNames);
  const middleName = getRandomItem(fakeMiddles);
  return `${lastName} ${firstName} ${middleName}`;
};

const generateInn = (): string => {
  let inn = "";
  for (let i = 0; i < 10; i++) {
    inn += Math.floor(Math.random() * 10);
  }
  return inn;
};

// === Генераторы ===
export const generateMockBills = (count: number = 100): Payment[] => {
  return Array.from({ length: count }, (_, i) => {
    const examineeName = generateFullName();
    const amount = Math.floor(Math.random() * 20000) + 5000; // от 5000 до 25000
    const createdAt = new Date(2025, 2, 1 + (i % 31))
      .toISOString()
      .split("T")[0]; // 2025-03-01 до 2025-03-31

    return {
      id: i + 1,
      createdAt,
      type: Math.random() > 0.3 ? "electronic" : "cash",
      amount,
      customerName: getRandomItem(companies),
      customerInn: generateInn(),
      executorName: getRandomItem(companies),
      executorInn: generateInn(),
      examineeName,
      paymentComment: getRandomItem(purposes),
      accountantComment: i % 15 === 0 ? "Требует проверки" : "",
    };
  });
};

export const generateMockInvoices = (count: number = 100): Invoice[] => {
  return Array.from({ length: count }, (_, i) => {
    const examineeName = generateFullName();
    const amount = Math.floor(Math.random() * 20000) + 5000;
    const qualification = getRandomItem(qualifications);

    return {
      id: 1001 + i,
      type: Math.random() > 0.5 ? "training" : "fee",
      examineeName,
      qualification,
      amount,
      customerName: getRandomItem(companies),
      customerInn: generateInn(),
      executorName: getRandomItem(companies),
      executorInn: generateInn(),
      purpose: `Оплата ${getRandomItem([
        "обучения",
        "пошлины",
      ])} по квалификации ${qualification}. ${getRandomItem(purposes)}`,
    };
  });
};

// === Готовые массивы ===
export const mockBills = generateMockBills(100);
export const mockInvoices = generateMockInvoices(100);
