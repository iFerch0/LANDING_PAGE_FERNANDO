import React from 'react';
import styles from './ConsoleBlueprint.module.css';

/** Technical line drawing of a console and controller, shared by /consolas and the home hero. */
export default function ConsoleBlueprint() {
  return (
    <div className={styles.blueprintFrame} aria-hidden="true">
      <div className={styles.blueprintTopBar}>
        <span className={styles.blueprintTag}>DIAGNÓSTICO TÉRMICO // LAB-01</span>
        <span className={styles.blueprintStatus}>EN LÍNEA</span>
      </div>
      <svg
        viewBox="0 0 360 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.blueprintSvg}
      >
        {/* Subtle blueprint crosshairs */}
        <path d="M24 24H44M34 14V34" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <path
          d="M316 226H336M326 216V236"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Vertical Console Chassis */}
        <rect
          x="52"
          y="36"
          width="96"
          height="168"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path d="M68 36V204" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M132 36V204" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
        {/* Cooling vents */}
        <line x1="80" y1="62" x2="120" y2="62" stroke="currentColor" strokeWidth="1.4" />
        <line x1="80" y1="72" x2="120" y2="72" stroke="currentColor" strokeWidth="1.4" />
        <line x1="80" y1="82" x2="120" y2="82" stroke="currentColor" strokeWidth="1.4" />
        {/* Optical slot & power LED */}
        <rect x="86" y="138" width="28" height="4" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="100" cy="172" r="5" stroke="currentColor" strokeWidth="1.4" />
        {/* Base stand */}
        <path d="M40 208H160" stroke="currentColor" strokeWidth="1.5" />

        {/* Controller Line Art */}
        <path
          d="M196 118C196 104 207 94 221 94H299C313 94 324 104 324 118L332 162C334 174 324 184 313 181C305 179 298 171 292 162H228C222 171 215 179 207 181C196 184 186 174 188 162L196 118Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* D-Pad */}
        <path
          d="M224 119V135M216 127H232"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Action Buttons */}
        <circle cx="296" cy="120" r="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="305" cy="128" r="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="296" cy="136" r="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="287" cy="128" r="3" stroke="currentColor" strokeWidth="1.4" />
        {/* Analog Sticks */}
        <circle cx="242" cy="147" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="278" cy="147" r="9" stroke="currentColor" strokeWidth="1.5" />
        {/* Touchpad */}
        <rect
          x="247"
          y="103"
          width="26"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
      </svg>
      <div className={styles.blueprintMetrics}>
        <span>PASTA MX-4 / MX-6</span>
        <span>METAL LÍQUIDO PS5</span>
        <span>TEST TÉRMICO</span>
      </div>
    </div>
  );
}
