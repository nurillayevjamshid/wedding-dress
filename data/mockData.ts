
import { Product, TeamMember, Testimonial } from '../types';

const dresses: Product[] = [
  {
    id: 'wd01',
    type: 'dress',
    name: { uz: "Humo A-Siluet", ru: "А-силуэт Хумо" },
    description: {
      uz: "O'zining go'zalligi bilan ajralib turadigan, nafis matolardan ishlangan A-siluetli kelin libosi. Har qanday qomatga mos keladi.",
      ru: "Элегантное свадебное платье А-силуэта, выполненное из тончайших тканей. Подчеркнет любую фигуру."
    },
    images: ['https://picsum.photos/id/10/800/1200', 'https://picsum.photos/id/11/800/1200', 'https://picsum.photos/id/12/800/1200'],
    price: "8,000,000 UZS"
  },
   {
    id: 'wd02',
    type: 'dress',
    name: { uz: "Malika 'Mermaid'", ru: "Принцесса 'Русалка'" },
    description: {
      uz: "Qomatni ajoyib tarzda ko'rsatadigan 'Mermaid' uslubidagi libos. Biser va toshlar bilan bezatilgan.",
      ru: "Платье в стиле 'Русалка', идеально подчеркивающее фигуру. Украшено бисером и камнями."
    },
    images: ['https://picsum.photos/id/20/800/1200', 'https://picsum.photos/id/21/800/1200', 'https://picsum.photos/id/22/800/1200'],
    price: "12,000,000 UZS"
  },
  // Add 6 more dresses
  { id: 'wd03', type: 'dress', name: { uz: "Orzu", ru: "Мечта" }, description: { uz: "Yengil va havodor libos", ru: "Легкое и воздушное платье" }, images: ['https://picsum.photos/id/30/800/1200', 'https://picsum.photos/id/31/800/1200'], price: "7,500,000 UZS" },
  { id: 'wd04', type: 'dress', name: { uz: "Sevinch", ru: "Радость" }, description: { uz: "Klassik uslubdagi libos", ru: "Платье в классическом стиле" }, images: ['https://picsum.photos/id/40/800/1200', 'https://picsum.photos/id/41/800/1200'], price: "9,000,000 UZS" },
  { id: 'wd05', type: 'dress', name: { uz: "Go'zallik", ru: "Красота" }, description: { uz: "Zamonaviy kelinlar uchun", ru: "Для современных невест" }, images: ['https://picsum.photos/id/50/800/1200', 'https://picsum.photos/id/51/800/1200'], price: "11,000,000 UZS" },
  { id: 'wd06', type: 'dress', name: { uz: "Nazokat", ru: "Изящество" }, description: { uz: "Nafis va jozibali", ru: "Изящное и очаровательное" }, images: ['https://picsum.photos/id/60/800/1200', 'https://picsum.photos/id/61/800/1200'], price: "10,500,000 UZS" },
  { id: 'wd07', type: 'dress', name: { uz: "Baxt", ru: "Счастье" }, description: { uz: "Unutilmas kun uchun", ru: "Для незабываемого дня" }, images: ['https://picsum.photos/id/70/800/1200', 'https://picsum.photos/id/71/800/1200'], price: "13,000,000 UZS" },
  { id: 'wd08', type: 'dress', name: { uz: "Sehr", ru: "Магия" }, description: { uz: "Ertaklardagidek libos", ru: "Сказочное платье" }, images: ['https://picsum.photos/id/80/800/1200', 'https://picsum.photos/id/81/800/1200'], price: "15,000,000 UZS" },
  { id: 'wd09', type: 'dress', name: { uz: "Qo'shimcha libos 1", ru: "Дополнительное платье 1" }, description: { uz: "Qo'shimcha tavsif", ru: "Дополнительное описание" }, images: ['https://picsum.photos/id/90/800/1200', 'https://picsum.photos/id/91/800/1200'], price: "5,000,000 UZS" },
  { id: 'wd10', type: 'dress', name: { uz: "Qo'shimcha libos 2", ru: "Дополнительное платье 2" }, description: { uz: "Qo'shimcha tavsif", ru: "Дополнительное описание" }, images: ['https://picsum.photos/id/100/800/1200', 'https://picsum.photos/id/101/800/1200'], price: "6,000,000 UZS" },
];

const suits: Product[] = [
  {
    id: 'ms01',
    type: 'suit',
    name: { uz: "Klassik Qora Kostyum", ru: "Классический Черный Костюм" },
    description: {
      uz: "Har qanday rasmiy tadbir uchun mos keladigan, yuqori sifatli jundan tikilgan klassik qora kostyum.",
      ru: "Классический черный костюм из высококачественной шерсти, идеально подходящий для любого официального мероприятия."
    },
    images: ['https://picsum.photos/id/101/800/1200', 'https://picsum.photos/id/102/800/1200', 'https://picsum.photos/id/103/800/1200'],
    price: "4,000,000 UZS"
  },
  {
    id: 'ms02',
    type: 'suit',
    name: { uz: "Zamonaviy Moviy Kostyum", ru: "Современный Синий Костюм" },
    description: {
      uz: "Italiya matolaridan tikilgan, qomatga moslashgan zamonaviy moviy rangdagi kostyum.",
      ru: "Приталенный современный костюм синего цвета из итальянских тканей."
    },
    images: ['https://picsum.photos/id/111/800/1200', 'https://picsum.photos/id/112/800/1200', 'https://picsum.photos/id/113/800/1200'],
    price: "5,500,000 UZS"
  },
  // Add more suits
  { id: 'ms03', type: 'suit', name: { uz: "Kulrang Kostyum", ru: "Серый Костюм" }, description: { uz: "Biznes uchrashuvlari uchun", ru: "Для деловых встреч" }, images: ['https://picsum.photos/id/121/800/1200'], price: "4,200,000 UZS" },
  { id: 'ms04', type: 'suit', name: { uz: "To'y Kostyumi", ru: "Свадебный Костюм" }, description: { uz: "Hayotingizdagi eng muhim kun uchun", ru: "Для самого важного дня в вашей жизни" }, images: ['https://picsum.photos/id/131/800/1200'], price: "6,000,000 UZS" },
];

const stylists: TeamMember[] = [
  { id: 'tm01', role: 'stylist', name: "Gulnora Azimova", experience: 12, imageUrl: "https://picsum.photos/id/1027/400/400", bio: { uz: "Mijozlarimizni malikaga aylantirishga ixtisoslashgan yetakchi stilist.", ru: "Ведущий стилист, специализирующаяся на создании королевских образов." } },
  { id: 'tm02', role: 'stylist', name: "Lola Karimova", experience: 8, imageUrl: "https://picsum.photos/id/1028/400/400", bio: { uz: "Zamonaviy va klassik uslublarni mukammal uyg'unlashtiradi.", ru: "Идеально сочетает современные и классические стили." } },
  { id: 'tm03', role: 'stylist', name: "Nodira Saidova", experience: 10, imageUrl: "https://picsum.photos/id/1029/400/400", bio: { uz: "Har bir kelin uchun individual yondashuv.", ru: "Индивидуальный подход к каждой невесте." } },
  { id: 'tm04', role: 'stylist', name: "Zarina Aliyeva", experience: 5, imageUrl: "https://picsum.photos/id/1031/400/400", bio: { uz: "Eng so'nggi moda tendensiyalari bo'yicha mutaxassis.", ru: "Эксперт по последним модным тенденциям." } },
  { id: 'tm05', role: 'stylist', name: "Farida Umarova", experience: 7, imageUrl: "https://picsum.photos/id/1032/400/400", bio: { uz: "Orzuyingizdagi libosni topishga yordam beradi.", ru: "Поможет найти платье вашей мечты." } },
];

const tailors: TeamMember[] = [
    { id: 'tm06', role: 'tailor', name: "Akmaljon Ismoilov", experience: 15, imageUrl: "https://picsum.photos/id/1047/400/400", bio: { uz: "Erkaklar kostyumlari bo'yicha bosh usta.", ru: "Главный мастер по мужским костюмам." } },
    { id: 'tm07', role: 'tailor', name: "Botir Yuldashev", experience: 11, imageUrl: "https://picsum.photos/id/1057/400/400", bio: { uz: "Eng murakkab bichimlarni ham mukammal bajara oladi.", ru: "Выполняет самые сложные крои с безупречностью." } },
];

const testimonials: Testimonial[] = [
  { id: 't01', author: "Madina", text: { uz: "Hayotimdagi eng go'zal libosni shu yerdan topdim! Rahmat sizlarga!", ru: "Я нашла здесь самое красивое платье в своей жизни! Спасибо вам!" }, likes: 125 },
  { id: 't02', author: "Sardor & Kamola", text: { uz: "Xizmat ko'rsatish yuqori darajada. Ham kelin ko'ylak, ham kuyov kostyumini shu salondan oldik. Barchasi a'lo!", ru: "Обслуживание на высшем уровне. Взяли и свадебное платье, и костюм жениха в этом салоне. Все отлично!" }, likes: 98 },
  { id: 't03', author: "Anna", text: { uz: "Stilist Gulnoraga alohida minnatdorchilik bildiraman. Menga juda mos libos tanlashda yordam berdilar.", ru: "Особая благодарность стилисту Гульноре. Она помогла мне выбрать идеальное платье." }, likes: 210 },
];


export const initialData = {
    dresses,
    suits,
    stylists,
    tailors,
    testimonials
}
