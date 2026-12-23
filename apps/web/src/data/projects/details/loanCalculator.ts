import type { ProjectDetail } from '@/types/projects';

export const loanCalculatorDetail: ProjectDetail = {
  overview: {
    es: 'Una calculadora de préstamos para saber, al instante, cuánto se paga en total y por mes según el monto y el plazo que se elijan.',
    en: 'A loan calculator that shows, instantly, how much is paid in total and per month for the amount and term you choose.',
  },
  implementation: {
    es: 'El monto se elige con un control deslizante o con botones de más y menos, de a 100 hasta 20.000 dólares, y el plazo puede ser de 6, 12 o 24 meses. El cálculo vive en una función aparte: el interés baja cuanto mayor es el monto y sube cuanto más largo es el plazo, y la cuota sale de dividir el total por los meses. Está hecho con React y Vite, con estado local y estilos en Tailwind CSS.',
    en: 'The amount is picked with a slider or with plus and minus buttons, in steps of 100 up to 20,000 dollars, and the term can be 6, 12 or 24 months. The calculation lives in its own function: interest drops as the amount grows and rises as the term gets longer, and the monthly payment is the total divided by the months. It is built with React and Vite, with local state and Tailwind CSS styles.',
  },
  deployment: {
    es: 'Está publicado en Netlify.',
    en: 'It is published on Netlify.',
  },
};
