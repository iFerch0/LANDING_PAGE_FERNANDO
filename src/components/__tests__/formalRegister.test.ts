/**
 * Copy register guard.
 *
 * The site addresses the visitor as "usted" (formal Colombian Spanish). Every
 * earlier revision of the landing copy was written in Rioplatense voseo plus
 * tuteo, so this test fails as soon as either creeps back into a visible string.
 *
 * It reads the source files as text instead of rendering them because the copy
 * lives across data modules, JSX and form validation messages that no single
 * render tree reaches.
 */
import fs from 'fs';
import path from 'path';

const SRC_ROOT = path.resolve(__dirname, '../..');

/**
 * Voseo forms: second person singular conjugated the Rioplatense way. None of
 * these is also a common adjective or noun, so they are safe to match loosely.
 */
const VOSEO_FORMS = [
  'sabés',
  'necesitás',
  'podés',
  'tenés',
  'querés',
  'contame',
  'escribime',
  'cuéntame',
  'describí',
  'completá',
  'seleccioná',
  'volvé',
  'escribí',
  'decime',
  'mirá',
  'fijate',
  'mandá',
  'llamá',
  'hablá',
  'probá',
  'usá',
  'dejá',
  'poné',
  'revisá',
  'agregá',
  'ingresá',
  'contactá',
];

/**
 * Tuteo imperatives. Matched case-sensitively and capitalised on purpose:
 * lowercase lookalikes are ordinary words ("limpieza completa", "pruebas de
 * estabilidad"), and those must not trip the guard.
 *
 * "Llama" is deliberately absent: it collides with the Llama 3 model name in the
 * portfolio data. The call button already uses the infinitive ("Llamar Ahora").
 */
const TUTEO_IMPERATIVES = [
  'Evita',
  'Elige',
  'Escribe',
  'Contrata',
  'Completa',
  'Ingresa',
  'Selecciona',
  'Revisa',
  'Habla',
  'Manda',
  'Puedes',
  'Tienes',
  'Quieres',
  'Necesitas',
  'Sabes',
  'Eres',
  'Estás',
  'Describe',
  'Haz',
  'Toca',
  'Pulsa',
];

/** Informal second-person pronouns and clitics. */
const TUTEO_PRONOUNS = ['tu', 'tus', 'ti', 'te', 'vos'];

/** Whole-word matcher that is Unicode aware, so accented endings still match. */
function wordRe(term: string, flags: string): RegExp {
  return new RegExp(`(?<![\\p{L}])(?:${term})(?![\\p{L}])`, flags);
}

const PATTERNS: { term: string; re: RegExp }[] = [
  ...VOSEO_FORMS.map((term) => ({ term, re: wordRe(term, 'iu') })),
  ...TUTEO_IMPERATIVES.map((term) => ({ term, re: wordRe(term, 'u') })),
  ...TUTEO_PRONOUNS.map((term) => ({ term, re: wordRe(term, 'iu') })),
];

function collectSourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return entry.name === '__tests__' ? [] : collectSourceFiles(full);
    }
    if (!/\.(ts|tsx)$/.test(entry.name) || entry.name.endsWith('.d.ts')) {
      return [];
    }
    return [full];
  });
}

/**
 * Fernando speaks for himself: the copy uses "yo", never a corporate "nosotros".
 * Inclusive forms such as "Hablemos" are fine and are not listed.
 */
const PLURAL_VOICE = [
  'nuestro',
  'nuestra',
  'nuestros',
  'nuestras',
  'nosotros',
  'escríbanos',
  'cuéntenos',
  'contáctenos',
  'llámenos',
  'hacemos',
  'revisamos',
  'armamos',
  'recogemos',
  'entregamos',
  'atendemos',
  'realizamos',
  'abonamos',
];
const PLURAL_PATTERNS = PLURAL_VOICE.map((term) => ({ term, re: wordRe(term, 'iu') }));

describe('Visible copy register', () => {
  it('speaks in first person singular, never as a corporate "nosotros"', () => {
    const violations: string[] = [];
    for (const file of collectSourceFiles(SRC_ROOT)) {
      const relative = path.relative(SRC_ROOT, file).replace(/\\/g, '/');
      fs.readFileSync(file, 'utf8')
        .split(/\r?\n/)
        .forEach((line, index) => {
          for (const { term, re } of PLURAL_PATTERNS) {
            if (re.test(line)) {
              violations.push(`${relative}:${index + 1} [${term}] ${line.trim()}`);
            }
          }
        });
    }
    expect(violations.join('\n')).toBe('');
  });

  it('addresses the visitor as usted, never with voseo or tuteo', () => {
    const violations: string[] = [];

    for (const file of collectSourceFiles(SRC_ROOT)) {
      const relative = path.relative(SRC_ROOT, file).replace(/\\/g, '/');
      const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

      lines.forEach((line, index) => {
        for (const { term, re } of PATTERNS) {
          if (re.test(line)) {
            violations.push(`${relative}:${index + 1} [${term}] ${line.trim()}`);
          }
        }
      });
    }

    expect(violations.join('\n')).toBe('');
  });
});
