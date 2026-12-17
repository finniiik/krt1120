export interface Post {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  lessons: number;
}

export const posts: Post[] = [
  {
    id: "1",
    title: "Знакомство с Next.js",
    category: "ОСНОВЫ",
    description: "От первого проекта до понятной структуры приложения.",
    content:
      "Next.js объединяет React и файловую маршрутизацию. В App Router папка задаёт сегмент адреса, а page.tsx делает страницу доступной. Корневой layout.tsx содержит html, body и общую навигацию.",
  },
  {
    id: "2",
    title: "Как устроен App Router",
    category: "МАРШРУТИЗАЦИЯ",
    description:
      "Статические страницы, динамические сегменты и вложенные маршруты.",
    content:
      "Для страницы /about создаётся app/about/page.tsx. Папка [id] задаёт динамический сегмент. В Next.js 15 и новее params передаётся как Promise: значение нужно получить через await. Компонент Link выполняет переход без полной перезагрузки.",
  },
  {
    id: "3",
    title: "Layouts и Templates на практике",
    category: "АРХИТЕКТУРА",
    description: "Когда сохранять состояние, а когда начинать с чистого листа.",
    content:
      "Layout остаётся смонтированным при переходах внутри раздела и сохраняет состояние. Template создаёт новый экземпляр при навигации и сбрасывает состояние. Это удобно для форм, анимаций и логирования. В этом разделе счётчик layout сохраняется, а поле template очищается.",
  },
];

export const courses: Course[] = [
  {
    id: "react",
    title: "React: от компонентов к приложению",
    description:
      "Компоненты, свойства, состояние и события. Основа для современной веб-разработки.",
    lessons: 8,
  },
  {
    id: "next",
    title: "Next.js и App Router",
    description:
      "Файловые маршруты, клиентская навигация, динамические страницы и общие обёртки.",
    lessons: 12,
  },
  {
    id: "typescript",
    title: "Практический TypeScript",
    description:
      "Интерфейсы, типизация параметров и уверенная работа с данными.",
    lessons: 6,
  },
];
