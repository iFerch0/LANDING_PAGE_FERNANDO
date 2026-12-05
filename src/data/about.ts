export const specialties: string[] = [
  'Ensamble de PC gamer',
  'Mantenimiento y cambio de pasta térmica',
  'Reparación de computadores',
  'Mantenimiento de consolas',
  'Soporte para empresas y colegios',
  'Desarrollo web',
];

export interface Value {
  icon: string;
  title: string;
  desc: string;
}

export const values: Value[] = [
  {
    icon: '🔍',
    title: 'Diagnóstico gratis y precio antes de tocar',
    desc: 'No hago nada sin que usted apruebe el valor.',
  },
  {
    icon: '📸',
    title: 'Fotos del antes y después',
    desc: 'Usted ve exactamente qué se hizo en su equipo.',
  },
  {
    icon: '🛡️',
    title: 'Garantía por escrito',
    desc: '30 días en el servicio y hasta 6 meses en repuestos.',
  },
];
