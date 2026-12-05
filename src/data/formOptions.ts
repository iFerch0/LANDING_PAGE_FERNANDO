import { UserIcon, DeviceIcon, SendIcon } from '@/components/Icons';
import { maintenancePlans } from './plans';

/** Plan options come from the published plans, so the form never offers a plan that does not exist. */
const PLAN_OPTIONS = [
  ...maintenancePlans.map((plan) => ({
    value: `plan-${plan.id}`,
    label: `🛡️ Plan ${plan.name} (${plan.price}/mes)`,
    group: 'Planes',
  })),
  {
    value: 'plan-corporativo',
    label: '🏆 Plan Corporativo a medida (más de 20 equipos)',
    group: 'Planes',
  },
  {
    value: 'jornada-colegios',
    label: '🏫 Jornada de mantenimiento para colegios',
    group: 'Planes',
  },
  { value: 'auditoria', label: '🔍 Auditoría Técnica Inicial en sitio', group: 'Planes' },
];

export const SERVICE_OPTIONS = [
  { value: '', label: 'Seleccione un servicio', group: '' },
  {
    value: 'ensamble',
    label: '🖥️ Ensamble & Armado de PC Gamer / Workstation',
    group: 'Reparación',
  },
  { value: 'reparacion', label: '🔧 Reparación de Hardware', group: 'Reparación' },
  { value: 'mantenimiento', label: '🛡️ Mantenimiento Preventivo & Repaste', group: 'Reparación' },
  { value: 'datos', label: '💾 Recuperación de Datos', group: 'Reparación' },
  { value: 'formateo', label: '💿 Formateo e Instalación', group: 'Reparación' },
  { value: 'virus', label: '🦠 Eliminación de Virus', group: 'Reparación' },
  { value: 'ssd', label: '⚡ Cambio a SSD y más RAM', group: 'Reparación' },
  { value: 'remoto', label: '📡 Soporte Remoto', group: 'Reparación' },
  { value: 'consolas', label: '🎮 Mantenimiento de Consolas', group: 'Reparación' },
  ...PLAN_OPTIONS,
  { value: 'web', label: '🌐 Página web para su negocio', group: 'Desarrollo' },
  { value: 'otro', label: '📝 Otro servicio', group: '' },
];

export const DEVICE_OPTIONS = [
  { value: '', label: 'Seleccione' },
  { value: 'laptop', label: '💻 Portátil' },
  { value: 'pc-desktop', label: '🖥️ PC Escritorio' },
  { value: 'all-in-one', label: '📱 All-in-One' },
  { value: 'gaming', label: '🎮 PC Gaming' },
  { value: 'multiple', label: '🏢 Varios equipos' },
  { value: 'other', label: '💿 Otro' },
];

export const URGENCY_OPTIONS = [
  { value: '', label: 'Seleccione' },
  { value: 'alta', label: '🚨 Alta - Hoy' },
  { value: 'media', label: '⚡ Media - 24-48h' },
  { value: 'baja', label: '📅 Baja - Esta semana' },
];

export const STEPS = [
  { label: 'Datos', icon: UserIcon },
  { label: 'Servicio', icon: DeviceIcon },
  { label: 'Enviar', icon: SendIcon },
];
