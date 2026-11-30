import { render, screen, within } from '@testing-library/react';
import MaintenancePlans from '../MaintenancePlans';
import {
  PLANS_SECTION,
  auditOffer,
  backupAddOn,
  corporatePlan,
  getAuditWhatsAppUrl,
  getCorporatePlanWhatsAppUrl,
  getPlanWhatsAppUrl,
  maintenancePlans,
  planConditions,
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

    // One CTA per plan, plus the audit banner and the corporate one.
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

    expect(planConditions).toHaveLength(5);
    planConditions.forEach((condition) => {
      expect(screen.getByText(condition)).toBeInTheDocument();
    });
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
