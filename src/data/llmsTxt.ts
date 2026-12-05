import { CONTACT, SITE_URL } from './contact';
import {
  auditOffer,
  backupAddOn,
  corporatePlan,
  EMPRESAS_PAGE_URL,
  SCHOOLS_PAGE_URL,
  FEES,
  schoolDayOffer,
  maintenancePlans,
  planConditions,
} from './plans';
import { consoleCombos, consoleServices, formatCop } from './consoles';
import { compactServices, pcCombos } from './servicesCompact';
import { consoleModelPath, consoleModels } from './consoleModels';
import { guidePath, guides } from './guides';
import {
  WEB_PAGE_URL,
  WEB_PLAN_DISCOUNT_PERCENT,
  webMaintenance,
  webPackages,
  webPresencePack,
} from './webServices';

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

> Ingeniero de Sistemas en Montería, Córdoba, Colombia. Reparación y mantenimiento
> de computadores, ensamble de PC Gamer, mantenimiento de consolas (PS5, PS4, Xbox,
> Nintendo Switch), planes de soporte para empresas y colegios, y desarrollo de
> páginas web.

## Planes de mantenimiento preventivo

- Ruta dedicada (empresas, oficinas y colegios): ${EMPRESAS_PAGE_URL}
- Colegios (jornada para salas de sistemas): ${SCHOOLS_PAGE_URL}
${plans}
- Plan Corporativo: desde ${corporatePlan.floorPerEquipo} COP por equipo al mes para ${corporatePlan.minEquipos} o más equipos.
- ${schoolDayOffer.title}: ${schoolDayOffer.pricePerEquipo} COP por equipo desde ${schoolDayOffer.minEquipos} equipos.
- ${auditOffer.label}: ${auditOffer.price} COP, abonable al 100% a la primera mensualidad al activar un plan empresarial.
- ${backupAddOn.label}: ${backupAddOn.price} COP por equipo al mes.

## Servicios técnicos de PC (precios por servicio)

${compactServices
  .flatMap((service) =>
    (service.prices ?? []).map((row) => `- ${service.title} — ${row.label}: ${row.price} COP.`)
  )
  .join('\n')}
${pcCombos
  .map(
    (combo) =>
      `- Combo ${combo.name}: ${formatCop(combo.price)} COP (${combo.includes.join(' + ')}; ahorra ${formatCop(combo.savings)} COP).`
  )
  .join('\n')}
- Diagnóstico en taller gratis. Recogida y entrega a domicilio en Montería: ${FEES.travel} ida y vuelta; si el cliente trae el equipo no paga domicilio. Repuestos genéricos de calidad con garantía de hasta 6 meses. Windows con la licencia del cliente o una OEM económica; antivirus premium opcional con costo adicional. Recuperación de datos solo por daño lógico y solo se cobra si se recupera la información; no se atiende daño físico del disco.

## Mantenimiento de consolas

- Ruta dedicada: ${SITE_URL}/consolas
${consoleModels.map((model) => `- ${model.fullName} (${model.covers}): ${SITE_URL}${consoleModelPath(model)}`).join('\n')}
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
- No se realiza reparación de placas ni micro-soldadura.

## Desarrollo web

- Ruta dedicada: ${WEB_PAGE_URL}
${webPackages
  .map((item) => `- ${item.name}: desde ${formatCop(item.price)} COP (entrega ${item.delivery}).`)
  .join('\n')}
- ${webPresencePack.name}: ${formatCop(webPresencePack.price)} COP (${webPresencePack.includes.join('; ')}).
- ${webMaintenance.name}: ${formatCop(webMaintenance.monthlyPrice)} COP al mes.
- ${WEB_PLAN_DISCOUNT_PERCENT} % de descuento para negocios con plan de mantenimiento. Tiempos de entrega estimados, sujetos a los requerimientos. Dominio, alojamiento, correo y cualquier servicio con pago recurrente los paga el cliente directamente, a su nombre.

## Guías

${guides.map((guide) => `- ${guide.title}: ${SITE_URL}${guidePath(guide)}`).join('\n')}

## Condiciones

${conditions}

## Cobertura

- Montería urbano sin recargo de desplazamiento.
- Fuera del perímetro (Garzones, El Sabanal, Mateo Gómez, Cereté y municipios aledaños) con recargo.
- Horario: lunes a viernes de 8:00 a. m. a 6:00 p. m. y sábados de 8:00 a. m. a 12:00 m.

## Contacto

- Sitio: ${SITE_URL}
- Página de contacto: ${SITE_URL}/contacto
- Sobre Fernando: ${SITE_URL}/sobre-mi
- WhatsApp: ${CONTACT.phoneDisplay}
- Correo: ${CONTACT.email}
- Dirección: ${CONTACT.address}, ${CONTACT.city}, ${CONTACT.region}
`;
}
