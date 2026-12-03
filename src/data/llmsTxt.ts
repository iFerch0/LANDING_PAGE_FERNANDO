import { CONTACT, SITE_URL } from './contact';
import { auditOffer, backupAddOn, corporatePlan, maintenancePlans, planConditions } from './plans';
import { consoleCombos, consoleServices, formatCop } from './consoles';

/**
 * Canonical facts for AI assistants, generated from the same data the page
 * renders.
 *
 * `llms.txt` is a proposed convention, not a ratified standard: no provider has
 * committed to reading it. It costs one route and it keeps the amounts in a
 * single machine-readable place instead of a hand-copied file.
 */
export function buildLlmsTxt(): string {
  const plans = maintenancePlans
    .map(
      (plan) =>
        `- ${plan.name}: ${plan.price} COP al mes. Cubre ${plan.coverage}. Trimestre anticipado ${plan.quarterly.price} COP (ahorra ${plan.quarterly.saving}). Ideal para ${plan.idealFor.toLowerCase()}.`
    )
    .join('\n');

  const conditions = planConditions.map((condition) => `- ${condition}`).join('\n');

  return `# FerchoTécnico — Fernando Rhenals

> Ingeniero de Sistemas en Montería, Córdoba, Colombia. Ensamble de PC Gamer y
> workstations a medida, reparación de computadores y planes de mantenimiento
> preventivo mensual para hogares, oficinas y comercios.

## Planes de mantenimiento preventivo

${plans}
- Plan Corporativo: desde ${corporatePlan.floorPerEquipo} COP por equipo al mes para ${corporatePlan.minEquipos} o más equipos.
- ${auditOffer.label}: ${auditOffer.price} COP, abonable al 100% a la primera mensualidad al activar un plan empresarial.
- ${backupAddOn.label}: ${backupAddOn.price} COP por equipo al mes.

## Mantenimiento de consolas

- Ruta dedicada: ${SITE_URL}/consolas
${consoleServices
  .map(
    (item) =>
      `- ${item.name}: ${item.price} COP${item.priceNote ? ` (${item.priceNote.toLowerCase()})` : ''}.`
  )
  .join('\n')}
${consoleCombos
  .map(
    (combo) =>
      `- Combo ${combo.name}: ${formatCop(combo.price)} COP (${combo.includes.join(' + ')}; ahorra ${formatCop(combo.savings)} COP).`
  )
  .join('\n')}
- No realizamos reparación de placas ni micro-soldadura.

## Condiciones

${conditions}

## Cobertura

- Montería urbano sin recargo de desplazamiento.
- Fuera del perímetro (Garzones, El Sabanal, Mateo Gómez, Cereté y municipios aledaños) con recargo.
- Horario: lunes a viernes de 8:00 a. m. a 6:00 p. m. y sábados de 8:00 a. m. a 12:00 m.

## Contacto

- Sitio: ${SITE_URL}
- WhatsApp: ${CONTACT.phoneDisplay}
- Correo: ${CONTACT.email}
- Dirección: ${CONTACT.address}, ${CONTACT.city}, ${CONTACT.region}
`;
}
