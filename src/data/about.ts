export interface Value {
  title: string;
  desc: string;
}

export const values: Value[] = [
  {
    title: 'Diagnóstico gratis y precio antes de tocar',
    desc: 'No hago nada sin que usted apruebe el valor.',
  },
  {
    title: 'Fotos del antes y después',
    desc: 'Usted ve exactamente qué se hizo en su equipo.',
  },
  {
    title: 'Garantía por escrito',
    desc: '30 días en el servicio y hasta 6 meses en repuestos.',
  },
];

/**
 * Story for /sobre-mi. Only facts already on the site: profession, years,
 * the workshop, working alone and the software projects named on /desarrollo-web.
 */
export const aboutStory: string[] = [
  'Soy Ingeniero de Sistemas y llevo más de 10 años reparando, manteniendo y armando computadores y consolas en Montería, en mi propio taller.',
  'Trabajo solo, y lo digo como una ventaja: el que recibe su equipo es el mismo que lo revisa, lo arregla y le responde por WhatsApp. No hay intermediarios ni recados, y usted sabe siempre con quién está hablando.',
  'Antes de tocar un equipo le digo qué tiene y cuánto cuesta. Si usted no aprueba el valor, no hago nada. Al entregarlo le muestro fotos del antes y el después, y el trabajo queda con garantía.',
  'Además del taller, trabajo como desarrollador de software: he participado en plataformas de Farmatodo y de telemedicina, y hago páginas web para negocios. Esa experiencia también la pongo al servicio de las empresas y los colegios que atiendo.',
];
