import { render, screen, within } from '@testing-library/react';
import MaintenancePlans from '../MaintenancePlans';
import {
  PLANS_SECTION,
  auditOffer,
  backupAddOn,
  corporatePlan,
  getAuditWhatsAppUrl,
  getComercioMonthlyTotal,
  getCorporatePlanWhatsAppUrl,
  getPlanWhatsAppUrl,
  getSchoolDayWhatsAppUrl,
  maintenancePlans,
  OFICINA_MAX_EQUIPOS,
  planConditions,
  schoolDayOffer,
} from '@/data/plans';

const cardFor = (name: string): HTMLElement => {
  const heading = screen.getByRole('heading', { level: 3, name });
  const card = heading.closest('article');
  expect(card).not.toBeNull();
  return card as HTMLElement;
};

/** The icon's <title> joins the link's accessible name, so match by substring. */
const byLabel = (label: string) => new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

/** "$149.000" -> 149000, so the pricing copy can be checked as arithmetic. */
const toNumber = (formatted: string): number => Number(formatted.replace(/\D/g, ''));

describe('MaintenancePlans Component', () => {
  it('renders the section heading and subtitle from the data source', () => {
    render(<MaintenancePlans />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: `${PLANS_SECTION.titleLead} ${PLANS_SECTION.titleAccent}`,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(PLANS_SECTION.subtitle)).toBeInTheDocument();
  });

  it('renders one card per plan with its price, coverage and audience', () => {
    render(<MaintenancePlans />);

    expect(screen.getAllByRole('article')).toHaveLength(maintenancePlans.length);

    maintenancePlans.forEach((plan) => {
      const card = within(cardFor(plan.name));
      expect(card.getByText(plan.price)).toBeInTheDocument();
      expect(card.getByText(plan.coverage)).toBeInTheDocument();
      expect(card.getByText(plan.idealFor)).toBeInTheDocument();
    });
  });

  it('renders every feature of every plan inside its own card', () => {
    render(<MaintenancePlans />);

    maintenancePlans.forEach((plan) => {
      const card = within(cardFor(plan.name));
      plan.features.forEach(({ label, value }) => {
        expect(card.getByText(label)).toBeInTheDocument();
        expect(card.getByText(value)).toBeInTheDocument();
      });
    });
  });

  it('marks exactly one plan as recommended and only that card carries the badge', () => {
    render(<MaintenancePlans />);

    const featured = maintenancePlans.filter((plan) => plan.featured);
    expect(featured).toHaveLength(1);

    const badge = featured[0].badge as string;
    expect(badge).toBeTruthy();
    expect(within(cardFor(featured[0].name)).getByText(badge)).toBeInTheDocument();

    maintenancePlans
      .filter((plan) => !plan.featured)
      .forEach((plan) => {
        expect(within(cardFor(plan.name)).queryByText(badge)).not.toBeInTheDocument();
      });
  });

  it('shows the quarterly prepayment option inside every plan card', () => {
    render(<MaintenancePlans />);

    maintenancePlans.forEach((plan) => {
      const card = within(cardFor(plan.name));
      expect(card.getByText(plan.quarterly.price)).toBeInTheDocument();
      expect(card.getByText(`Ahorre ${plan.quarterly.saving}`)).toBeInTheDocument();
      expect(card.getByText(plan.quarterly.bonus)).toBeInTheDocument();
    });
  });

  it('opens WhatsApp with the plan-specific message on every CTA', () => {
    const { container } = render(<MaintenancePlans />);

    maintenancePlans.forEach((plan) => {
      const card = within(cardFor(plan.name));
      const cta = card.getByRole('link', { name: byLabel(plan.ctaLabel) });

      expect(cta).toHaveAttribute('href', getPlanWhatsAppUrl(plan));
      expect(cta).toHaveAttribute('target', '_blank');
      expect(cta.getAttribute('rel')).toMatch(/noopener/);
    });

    // One CTA per plan, plus the audit banner, the corporate one and the school day.
    const whatsappLinks = container.querySelectorAll<HTMLAnchorElement>(
      'a[href^="https://wa.me/"]'
    );
    expect(whatsappLinks).toHaveLength(maintenancePlans.length + 3);
  });

  it('offers the corporate plan with its own WhatsApp link', () => {
    render(<MaintenancePlans />);

    expect(screen.getByText(corporatePlan.text)).toBeInTheDocument();

    const cta = screen.getByRole('link', { name: byLabel(corporatePlan.ctaLabel) });
    expect(cta).toHaveAttribute('href', getCorporatePlanWhatsAppUrl());
  });

  it('keeps every transparency condition inside the disclosure', () => {
    render(<MaintenancePlans />);

    expect(planConditions).toHaveLength(7);
    planConditions.forEach((condition) => {
      expect(screen.getByText(condition)).toBeInTheDocument();
    });
  });

  it('collapses the conditions behind a native disclosure', () => {
    const { container } = render(<MaintenancePlans />);

    const disclosure = container.querySelector('details');
    expect(disclosure).not.toBeNull();
    expect(disclosure).not.toHaveAttribute('open');
  });

  it('states the two penalty amounts in the summary, before the disclosure opens', () => {
    render(<MaintenancePlans />);

    const summary = screen.getByText(PLANS_SECTION.conditionsTitle).closest('summary');
    expect(summary).not.toBeNull();

    expect(summary).toHaveTextContent('$20.000');
    expect(summary).toHaveTextContent('$120.000');
    expect(summary).toHaveTextContent(`${planConditions.length} puntos`);

    // The summary is a promise of what the open list holds.
    const joined = planConditions.join('\n');
    expect(joined).toContain('$20.000');
    expect(joined).toContain('$120.000');
  });
});

describe('MaintenancePlans — pricing arithmetic', () => {
  it('keeps every quarterly price consistent with three monthly payments', () => {
    maintenancePlans.forEach((plan) => {
      const regularQuarter = toNumber(plan.price) * 3;
      const prepaidQuarter = toNumber(plan.quarterly.price);

      expect(prepaidQuarter).toBeLessThan(regularQuarter);
      expect(toNumber(plan.quarterly.saving)).toBe(regularQuarter - prepaidQuarter);
    });
  });
});

describe('MaintenancePlans — paid audit offer', () => {
  it('renders the audit banner copy', () => {
    render(<MaintenancePlans />);

    expect(screen.getByText(auditOffer.title)).toBeInTheDocument();
    expect(screen.getByText(auditOffer.text)).toBeInTheDocument();
  });

  it('opens WhatsApp with the audit request message', () => {
    render(<MaintenancePlans />);

    const cta = screen.getByRole('link', { name: byLabel(auditOffer.ctaLabel) });
    expect(cta).toHaveAttribute('href', getAuditWhatsAppUrl());
    expect(cta).toHaveAttribute('target', '_blank');
  });
});

describe('MaintenancePlans — backup add-on', () => {
  it('advertises the recurring backup add-on across the plans', () => {
    render(<MaintenancePlans />);

    expect(screen.getByText(backupAddOn.label)).toBeInTheDocument();
    expect(screen.getByText(backupAddOn.text)).toBeInTheDocument();
  });
});

describe('MaintenancePlans — contract alignment', () => {
  /** Total monthly price of a plan for a given headcount, read from its coverage row. */
  const totalAt = (plan: (typeof maintenancePlans)[number], headcount: number): number => {
    const included = Number(plan.coverage.match(/(\d+)\s+equipos?/i)?.[1] ?? 1);
    const extra = Number(plan.coverage.match(/\(\+\$([\d.]+)/)?.[1]?.replace(/\./g, '') ?? 0);
    return toNumber(plan.price) + Math.max(0, headcount - included) * extra;
  };

  const findPlan = (id: string) => maintenancePlans.find((plan) => plan.id === id)!;

  it('caps Oficina at 5 equipment and keeps it cheaper than Comercio at that size', () => {
    const oficina = findPlan('oficina-consultorio');
    expect(oficina.coverage).toContain(`máximo ${OFICINA_MAX_EQUIPOS}`);
    expect(totalAt(oficina, OFICINA_MAX_EQUIPOS)).toBeLessThan(
      getComercioMonthlyTotal(OFICINA_MAX_EQUIPOS)!
    );
  });

  it('grows Comercio with a volume discount: total rises, average per equipment falls', () => {
    expect(getComercioMonthlyTotal(5)).toBe(299_000);
    expect(getComercioMonthlyTotal(10)).toBe(544_000);
    expect(getComercioMonthlyTotal(20)).toBe(994_000);
    expect(getComercioMonthlyTotal(21)).toBeNull();

    let previousAverage = Infinity;
    for (let n = 6; n <= 20; n += 1) {
      const total = getComercioMonthlyTotal(n)!;
      expect(total).toBeGreaterThan(getComercioMonthlyTotal(n - 1) ?? 0);
      expect(total / n).toBeLessThan(previousAverage);
      previousAverage = total / n;
    }
  });

  it('starts the corporate quote right after the Comercio ladder, never above its price per equipment', () => {
    expect(corporatePlan.minEquipos).toBe(21);
    expect(toNumber(corporatePlan.floorPerEquipo)).toBeLessThanOrEqual(45_000);
    expect(corporatePlan.text).toContain(corporatePlan.floorPerEquipo);
    expect(corporatePlan.text).toContain('más de 20 equipos');
  });

  it('offers the school lab day below the single desktop maintenance price', () => {
    render(<MaintenancePlans />);
    expect(screen.getByText(schoolDayOffer.title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: byLabel(schoolDayOffer.ctaLabel) })).toHaveAttribute(
      'href',
      getSchoolDayWhatsAppUrl()
    );
    expect(toNumber(schoolDayOffer.pricePerEquipo)).toBeLessThan(69_900);
  });

  it('publishes the value the contract already grants to Oficina and Comercio', () => {
    const oficina = findPlan('oficina-consultorio');
    const comercio = findPlan('comercio-pyme');

    expect(
      oficina.features.some(({ value }) =>
        /20% de descuento en repuestos y reparaciones mayores/.test(value)
      )
    ).toBe(true);
    expect(
      comercio.features.some(({ value }) => /hoja de vida e informe fotográfico/i.test(value))
    ).toBe(true);
  });

  it('states the response cut-off in the two plans bound to it', () => {
    ['micro-negocio-pos', 'oficina-consultorio'].forEach((id) => {
      const support = findPlan(id).features.find(({ label }) => label === 'Soporte técnico')!;
      expect(support.value).toContain('3:00 p. m.');
    });
  });

  it('caps the Gamer incident support the contract quantifies', () => {
    const support = findPlan('gamer-home-office').features.find(
      ({ label }) => label === 'Soporte técnico'
    )!;
    expect(support.value).toContain('2 asistencias');
  });

  it('discloses the charges and disclaimers the contract states', () => {
    const joined = planConditions.join('\n');

    expect(joined).toContain('$20.000');
    expect(joined).toContain('$120.000');
    expect(joined).toContain('$25.000 COP/equipo/mes');
    expect(joined).toMatch(/sin respaldo previo/i);
    expect(joined).toMatch(/preexistentes/i);
  });

  it('makes the month-one benefit exclusive to the quarterly prepayment', () => {
    const joined = planConditions.join('\n');

    expect(joined).toMatch(/puesta a punto[\s\S]*?únicamente con pago trimestral anticipado/i);
    expect(joined).toMatch(
      /auditoría inicial de red[\s\S]*?únicamente con pago trimestral anticipado/i
    );
  });

  it('scopes the remote-incident support the contract limits per plan', () => {
    const joined = planConditions.join('\n');

    expect(joined).not.toMatch(/soporte remoto ilimitado/i);
    expect(joined).toContain('es ilimitado en Micro-Negocio, Oficina, Comercio y Corporativo');
  });

  it('describes the Comercio printer support as logical, matching the hardware exclusion', () => {
    const comercio = findPlan('comercio-pyme');

    expect(comercio.features.some(({ value }) => /Soporte lógico de impresoras/.test(value))).toBe(
      true
    );
  });
});
