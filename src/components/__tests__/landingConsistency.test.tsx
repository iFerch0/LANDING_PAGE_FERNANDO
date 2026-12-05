import { render, screen } from '@testing-library/react';
import Hero from '../Hero';
import MaintenancePlans from '../MaintenancePlans';
import LocalBusinessSchema from '../LocalBusinessSchema';
import { SERVICE_OPTIONS } from '@/data/formOptions';
import { EMPRESAS_PAGE_PATH, cheapestBusinessPlan, maintenancePlans } from '@/data/plans';
import { compactServices } from '@/data/servicesCompact';
import { TRUST } from '@/data/trust';

describe('Landing consistency', () => {
  it('offers in the contact form exactly the published plans, plus consoles', () => {
    const values = SERVICE_OPTIONS.map((option) => option.value);
    maintenancePlans.forEach((plan) => expect(values).toContain(`plan-${plan.id}`));
    expect(values).toContain('consolas');
    expect(values).not.toEqual(expect.arrayContaining(['plan-basico', 'plan-profesional']));
  });

  it('renders every non-empty form option inside a visible group', () => {
    const renderedGroups = ['Reparación', 'Planes', 'Desarrollo'];
    SERVICE_OPTIONS.filter((o) => o.value && o.value !== 'otro').forEach((option) => {
      expect(renderedGroups).toContain(option.group);
    });
  });

  it('shows the shared rating in the hero and links to the business plans page', () => {
    render(<Hero />);
    expect(screen.getByText(TRUST.rating)).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: (name) => name.includes(`desde ${cheapestBusinessPlan.price}`),
      })
    ).toHaveAttribute('href', EMPRESAS_PAGE_PATH);
  });

  it('does not publish a self-served aggregate rating in JSON-LD', () => {
    const { container } = render(<LocalBusinessSchema />);
    expect(container.innerHTML).not.toContain('AggregateRating');
  });

  it('tags every plan with an audience and starts on the business plans', () => {
    const { container } = render(<MaintenancePlans />);
    maintenancePlans.forEach((plan) => expect(['hogar', 'negocio']).toContain(plan.audience));
    expect(screen.getByRole('radio', { name: 'Negocios y oficinas' })).toBeChecked();
    expect(container.querySelectorAll('[data-audience="hogar"]')).toHaveLength(1);
  });

  it('gives every compact service its own icon', () => {
    const icons = compactServices.map((service) => service.icon);
    expect(new Set(icons).size).toBe(icons.length);
  });
});
