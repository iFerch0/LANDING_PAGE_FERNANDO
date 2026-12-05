import React from 'react';
import styles from './EmpresasShowcase.module.css';

/**
 * Hero illustration for /empresas: what a business actually receives.
 * A monitor with the equipment status after a visit, a laptop with the visit
 * report, and a phone with WhatsApp support.
 *
 * Example data only: generic areas, no client names, labelled "Ejemplo".
 * It shows a report and a chat (things Fernando delivers), never a live
 * monitoring software he does not offer. Decorative for screen readers: the
 * figure has one description instead of dozens of tiny cells.
 */

type Status = 'ok' | 'warn' | 'next';

const EQUIPMENT: { id: string; area: string; last: string; status: Status; label: string }[] = [
  { id: 'PC-01', area: 'Recepción', last: '12 oct', status: 'ok', label: 'Al día' },
  { id: 'PC-02', area: 'Caja POS', last: '12 oct', status: 'ok', label: 'Al día' },
  { id: 'PC-03', area: 'Contabilidad', last: '12 oct', status: 'warn', label: 'Disco al 85 %' },
  { id: 'PC-04', area: 'Gerencia', last: '12 oct', status: 'ok', label: 'Al día' },
  { id: 'IMP-01', area: 'Impresora', last: '12 oct', status: 'ok', label: 'Al día' },
  { id: 'SALA', area: 'Sala de sistemas', last: '—', status: 'next', label: 'Martes 9:00' },
];

const CHECKLIST = [
  'Limpieza interna',
  'Cambio de pasta térmica',
  'Actualizaciones de Windows',
  'Antivirus revisado',
  'Copia de respaldo',
];

export default function EmpresasShowcase() {
  return (
    <figure
      className={styles.showcase}
      role="img"
      aria-label="Ejemplo de lo que recibe su empresa: estado de los equipos, informe de la visita y soporte por WhatsApp"
    >
      <span className={styles.exampleTag} aria-hidden="true">
        Ejemplo de informe
      </span>

      {/* ── Monitor: equipment status ── */}
      <div className={styles.monitor} aria-hidden="true">
        <div className={styles.monitorScreen}>
          <div className={styles.window}>
            <div className={styles.windowBar}>
              <span className={styles.windowIcon}>✓</span>
              <span className={styles.windowTitle}>Estado de los equipos · Oficina</span>
              <span className={styles.windowDots}>
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className={styles.summary}>
              <span>
                <strong>6</strong> equipos
              </span>
              <span className={styles.summaryOk}>
                <strong>4</strong> al día
              </span>
              <span className={styles.summaryWarn}>
                <strong>1</strong> por revisar
              </span>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Equipo</th>
                  <th>Área</th>
                  <th>Último</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {EQUIPMENT.map((row) => (
                  <tr key={row.id}>
                    <td className={styles.mono}>{row.id}</td>
                    <td>{row.area}</td>
                    <td className={styles.mono}>{row.last}</td>
                    <td>
                      <span className={`${styles.pill} ${styles[`pill_${row.status}`]}`}>
                        {row.label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={styles.monitorStand} />
        <div className={styles.monitorBase} />
      </div>

      {/* ── Laptop: visit report ── */}
      <div className={styles.laptop} aria-hidden="true">
        <div className={styles.laptopScreen}>
          <div className={styles.report}>
            <div className={styles.reportHead}>
              <span className={styles.reportTitle}>Informe de visita</span>
              <span className={styles.reportDate}>Octubre</span>
            </div>
            <ul className={styles.checklist}>
              {CHECKLIST.map((item) => (
                <li key={item}>
                  <span className={styles.check}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className={styles.progress}>
              <div className={styles.progressBar}>
                <span />
              </div>
              <span className={styles.progressLabel}>12 de 12 equipos revisados</span>
            </div>
            <span className={styles.pdfButton}>Informe PDF</span>
          </div>
        </div>
        <div className={styles.laptopBase} />
      </div>

      {/* ── Phone: WhatsApp support ── */}
      <div className={styles.phone} aria-hidden="true">
        <div className={styles.phoneScreen}>
          <div className={styles.phoneStatus}>
            <span>9:41</span>
            <span className={styles.phoneNotch} />
            <span>●●●</span>
          </div>
          <div className={styles.chatHead}>
            <span className={styles.avatar}>FR</span>
            <span>
              <strong>Fernando · Soporte</strong>
              <small>en línea</small>
            </span>
          </div>
          <div className={styles.chat}>
            <p className={`${styles.bubble} ${styles.bubbleIn}`}>
              Fernando, la impresora de caja no imprime.
            </p>
            <p className={`${styles.bubble} ${styles.bubbleOut}`}>
              Ya la revisé por AnyDesk, quedó funcionando ✓
            </p>
            <p className={styles.chatNote}>Próxima visita: martes 9:00 a. m.</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
