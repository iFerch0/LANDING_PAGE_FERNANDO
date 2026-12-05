'use client';

import { useState } from 'react';
import { SERVICE_OPTIONS, DEVICE_OPTIONS, URGENCY_OPTIONS } from '@/data/formOptions';
import { CONTACT, whatsappUrl } from '@/data/contact';
import type { ContactFormData, FormErrors } from '@/types/forms';
import { openWhatsApp } from './openWhatsApp';
import { trackEvent } from '@/lib/analytics';

const EMPTY_FORM: ContactFormData = {
  name: '',
  phone: '',
  service: '',
  deviceType: '',
  problem: '',
  urgency: '',
};

const STEP_FIELDS: string[][] = [
  ['name', 'phone'],
  ['service', 'deviceType', 'urgency'],
  ['problem'],
];

function validateField(name: string, value: string): string {
  switch (name) {
    case 'name':
      return value.trim().length < 2 ? 'El nombre debe tener al menos 2 caracteres' : '';
    case 'phone': {
      // Count digits, not characters: "----------" must not pass. Colombia is
      // 10 digits national, or 12 including the 57 country code.
      const digits = value.replace(/\D/g, '');
      const shapeOk = /^[+]?[\d\s\-()]+$/.test(value);
      const lengthOk = digits.length === 10 || (digits.length === 12 && digits.startsWith('57'));
      return shapeOk && lengthOk ? '' : 'Ingrese un número válido (ej. 300 847 4121)';
    }
    case 'service':
      return !value ? 'Seleccione un servicio' : '';
    case 'deviceType':
      return !value ? 'Seleccione el tipo de equipo' : '';
    case 'problem':
      return value.trim().length < 10 ? 'Describa el problema (mín. 10 caracteres)' : '';
    case 'urgency':
      return !value ? 'Seleccione la urgencia' : '';
    default:
      return '';
  }
}

/**
 * buildWhatsAppMessage - Formats the submitted form data as the WhatsApp
 * message body. Kept pure so it can be asserted without a DOM.
 */
export function buildWhatsAppMessage(data: ContactFormData): string {
  const urgencyEmoji = data.urgency === 'alta' ? '🚨' : data.urgency === 'media' ? '⚡' : '📅';
  const serviceLabel = SERVICE_OPTIONS.find((s) => s.value === data.service)?.label || 'Otro';
  const deviceLabel = DEVICE_OPTIONS.find((d) => d.value === data.deviceType)?.label || 'Otro';
  const urgencyLabel = URGENCY_OPTIONS.find((u) => u.value === data.urgency)?.label || '';

  return `${urgencyEmoji} NUEVA SOLICITUD

👤 *Cliente:* ${data.name}
📱 *WhatsApp:* ${data.phone}

🔧 *Servicio:* ${serviceLabel}
${deviceLabel ? `💻 *Equipo:* ${deviceLabel}` : ''}
${urgencyEmoji} *Urgencia:* ${urgencyLabel}

📝 *Descripción:*
${data.problem}

---
Enviado desde ${CONTACT.email.split('@')[1]}`;
}

/**
 * useContactForm - Custom hook for multi-step contact form state and validation.
 *
 * Manages a 3-step form flow:
 * - Step 0: name, phone
 * - Step 1: service, deviceType, urgency
 * - Step 2: problem description
 *
 * Features:
 * - Per-field validation on blur (name length, phone format, required selects, problem min length)
 * - Step-level validation before advancing
 * - Synchronous WhatsApp tab opening on submit, with same-tab fallback when blocked
 * - Auto-reset to step 0 after successful submission
 *
 * @returns Object with:
 * - `step` (number): current step index (0-2)
 * - `formData` (ContactFormData): current form values
 * - `errors` (FormErrors): validation error messages per field
 * - `handleChange`: input change handler (clears error on change)
 * - `handleBlur`: blur handler (validates field)
 * - `nextStep`: validate current step and advance
 * - `prevStep`: go back one step
 * - `handleSubmit`: validate final step and open WhatsApp
 *
 * @example
 * ```tsx
 * const { step, formData, errors, handleChange, nextStep, handleSubmit } = useContactForm();
 * ```
 */
export function useContactForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    // Always write the validation result, not only failures: re-blurring a
    // corrected field clears its stale error instead of leaving it visible.
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateStep = (stepIndex: number): boolean => {
    const newErrors: FormErrors = {};
    STEP_FIELDS[stepIndex].forEach((field) => {
      const error = validateField(field, formData[field as keyof ContactFormData]);
      if (error) {
        newErrors[field] = error;
      }
    });
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 2));
    }
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  // Must stay synchronous: any await before window.open breaks transient user
  // activation and Safari blocks the popup. See openWhatsApp.ts.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStep(2)) {
      return;
    }

    // Only the chosen options are sent, never the name, phone or message.
    trackEvent('contact_form_submit', {
      form_service: formData.service,
      form_device: formData.deviceType,
      form_urgency: formData.urgency,
    });

    openWhatsApp(whatsappUrl(buildWhatsAppMessage(formData)), (url) => {
      window.location.href = url;
    });

    setFormData(EMPTY_FORM);
    setStep(0);
  };

  return {
    step,
    formData,
    errors,
    handleChange,
    handleBlur,
    nextStep,
    prevStep,
    handleSubmit,
  };
}
