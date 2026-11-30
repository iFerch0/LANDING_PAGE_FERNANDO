import { render, screen, within } from '@testing-library/react';
import MaintenancePlans from '../MaintenancePlans';
import {
  PLANS_SECTION,
  corporatePlan,
  getCorporatePlanWhatsAppUrl,
  getPlanWhatsAppUrl,
  getQuarterlyHookWhatsAppUrl,
  maintenancePlans,
  planConditions,
  quarterlyHook,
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
      }),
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

  it('opens WhatsApp with the plan-specific message on every CTA', () => {
    const { container } = render(<MaintenancePlans />);

    maintenancePlans.forEach((plan) => {
      const card = within(cardFor(plan.name));
      const cta = card.getByRole('link', { name: byLabel(plan.ctaLabel) });

      expect(cta).toHaveAttribute('href', getPlanWhatsAppUrl(plan));
      expect(cta).toHaveAttribute('target', '_blank');
      expect(cta.getAttribute('rel')).toMatch(/noopener/);
    });

    // One CTA per plan, plus the quarterly hook and the corporate one.
    const whatsappLinks = container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    expect(whatsappLinks).toHaveLength(maintenancePlans.length + 2);
  });

  it('offers the corporate plan with its own WhatsApp link', () => {
    render(<MaintenancePlans />);

    expect(screen.getByText(corporatePlan.text)).toBeInTheDocument();

    const cta = screen.getByRole('link', { name: byLabel(corporatePlan.ctaLabel) });
    expect(cta).toHaveAttribute('href', getCorporatePlanWhatsAppUrl());
  });

  it('renders every transparency condition as fine print', () => {
    render(<MaintenancePlans />);

    planConditions.forEach((condition) => {
      expect(screen.getByText(condition)).toBeInTheDocument();
    });
  });
});

describe('MaintenancePlans — quarterly prepayment hook', () => {
  it('renders the hook with its price, the regular quarter price and the saving', () => {
    render(<MaintenancePlans />);

    expect(screen.getByText(quarterlyHook.planName)).toBeInTheDocument();
    expect(screen.getByText(quarterlyHook.price)).toBeInTheDocument();
    expect(screen.getByText(quarterlyHook.compareAt)).toBeInTheDocument();
    expect(screen.getByText(`Ahorre ${quarterlyHook.saving}`)).toBeInTheDocument();
    expect(screen.getByText(quarterlyHook.note)).toBeInTheDocument();
  });

  it('opens WhatsApp with the hook-specific message', () => {
    render(<MaintenancePlans />);

    const cta = screen.getByRole('link', { name: byLabel(quarterlyHook.ctaLabel) });
    expect(cta).toHaveAttribute('href', getQuarterlyHookWhatsAppUrl());
    expect(cta).toHaveAttribute('target', '_blank');
  });

  it('keeps the hook arithmetic consistent with the Oficina monthly price', () => {
    const plan = maintenancePlans.find((candidate) => candidate.id === quarterlyHook.planId);
    expect(plan).toBeDefined();

    const monthly = toNumber(plan!.price);
    const regularQuarter = monthly * 3;
    const prepaidQuarter = toNumber(quarterlyHook.price);

    expect(toNumber(quarterlyHook.compareAt)).toBe(regularQuarter);
    expect(prepaidQuarter).toBeLessThan(regularQuarter);
    expect(toNumber(quarterlyHook.saving)).toBe(regularQuarter - prepaidQuarter);
    expect(toNumber(quarterlyHook.monthlyEquivalent)).toBe(prepaidQuarter / 3);
  });
});
