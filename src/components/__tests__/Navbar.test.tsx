import { render, screen, fireEvent, act } from '@testing-library/react';
import Navbar from '../Navbar';
import { isOpenNow } from '@/data/schedule';

beforeEach(() => {
  window.scrollY = 0;
});

describe('Navbar — Rendering', () => {
  it('renders the brand logo and skip link', () => {
    render(<Navbar />);
    expect(screen.getByAltText(/Fernando/)).toBeInTheDocument();
    expect(screen.getByText('Saltar al contenido')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument();
  });

  it('renders grouped top-level navigation and service sub-items', () => {
    render(<Navbar />);
    expect(screen.getByRole('menuitem', { name: /Inicio/ })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('menuitem', { name: /Servicios/ })).toHaveAttribute(
      'aria-haspopup',
      'menu'
    );
    expect(screen.getByRole('menuitem', { name: /Reparación de PC/ })).toHaveAttribute(
      'href',
      '#servicios'
    );
    expect(screen.getByRole('menuitem', { name: /Armado de PC/ })).toHaveAttribute(
      'href',
      '#ensambles'
    );
    expect(screen.getByRole('menuitem', { name: /Empresas y colegios/ })).toHaveAttribute(
      'href',
      '/empresas'
    );
    expect(screen.getByRole('menuitem', { name: /Consolas/ })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Páginas web/ })).toHaveAttribute(
      'href',
      '/desarrollo-web'
    );
    expect(screen.getByRole('menuitem', { name: /Testimonios/ })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Sobre mí/ })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Contacto/ })).toBeInTheDocument();
  });

  it('renders WhatsApp CTA button with live status text', () => {
    render(<Navbar />);
    expect(screen.getByLabelText('Contactar por WhatsApp')).toBeInTheDocument();
    expect(screen.getAllByText(/Abierto ahora|Fuera de horario/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders mobile toggle button', () => {
    render(<Navbar />);
    const toggle = screen.getByLabelText('Abrir menú');
    expect(toggle).toBeInTheDocument();
  });
});

describe('Navbar — Services dropdown', () => {
  it('opens and closes with click, Escape, and outside click', () => {
    render(<Navbar />);
    const trigger = screen.getByRole('menuitem', { name: /Servicios/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Navbar — Services dropdown on hover', () => {
  afterEach(() => jest.useRealTimers());

  it('stays open while the pointer briefly leaves, then closes', () => {
    jest.useFakeTimers();
    render(<Navbar />);
    const trigger = screen.getByRole('menuitem', { name: /Servicios/ });
    const wrapper = trigger.closest('li') as HTMLElement;

    fireEvent.mouseEnter(wrapper);
    fireEvent.mouseLeave(wrapper);
    act(() => jest.advanceTimersByTime(100));
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.mouseEnter(wrapper);
    act(() => jest.advanceTimersByTime(1000));
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.mouseLeave(wrapper);
    act(() => jest.advanceTimersByTime(300));
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('does not close on the first click after opening by hover', () => {
    render(<Navbar />);
    const trigger = screen.getByRole('menuitem', { name: /Servicios/ });

    fireEvent.mouseEnter(trigger.closest('li') as HTMLElement);
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Navbar — Mobile menu', () => {
  it('opens menu when toggle is clicked', () => {
    render(<Navbar />);
    const toggle = screen.getByLabelText('Abrir menú');
    fireEvent.click(toggle);
    expect(screen.getByLabelText('Cerrar menú')).toBeInTheDocument();
  });

  it('closes menu when toggle is clicked again', () => {
    render(<Navbar />);
    const toggle = screen.getByLabelText('Abrir menú');
    fireEvent.click(toggle);
    const closeToggle = screen.getByLabelText('Cerrar menú');
    fireEvent.click(closeToggle);
    expect(screen.getByLabelText('Abrir menú')).toBeInTheDocument();
  });

  it('updates aria-expanded when menu opens and closes', () => {
    render(<Navbar />);
    const toggle = screen.getByRole('button', { name: /Abrir menú/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('button', { name: /Cerrar menú/i }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes menu when Escape key is pressed', () => {
    render(<Navbar />);
    fireEvent.click(screen.getByLabelText('Abrir menú'));
    expect(screen.getByLabelText('Cerrar menú')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByLabelText('Abrir menú')).toBeInTheDocument();
  });

  it('closes menu when clicking outside the navbar', () => {
    render(<Navbar />);
    fireEvent.click(screen.getByLabelText('Abrir menú'));
    expect(screen.getByLabelText('Cerrar menú')).toBeInTheDocument();

    fireEvent.click(document.body);
    expect(screen.getByLabelText('Abrir menú')).toBeInTheDocument();
  });
});

describe('Navbar — Scroll behavior', () => {
  it('adds scrolled class when page is scrolled', () => {
    const { container } = render(<Navbar />);
    const header = container.querySelector('header');

    Object.defineProperty(window, 'scrollY', { value: 50, writable: true });
    fireEvent.scroll(window);

    expect(header?.className).toContain('scrolled');
  });

  it('does not add scrolled class when scroll is minimal', () => {
    const { container } = render(<Navbar />);
    const header = container.querySelector('header');

    Object.defineProperty(window, 'scrollY', { value: 10, writable: true });
    fireEvent.scroll(window);

    expect(header?.className).not.toContain('scrolled');
  });
});

describe('Navbar — Navigation', () => {
  it('closes mobile menu after clicking a nav link', () => {
    render(<Navbar />);
    fireEvent.click(screen.getByLabelText('Abrir menú'));

    fireEvent.click(screen.getByRole('menuitem', { name: /Testimonios/ }));

    expect(screen.getByLabelText('Abrir menú')).toBeInTheDocument();
  });

  it('scrolls to section when clicking anchor link', () => {
    const scrollIntoViewMock = jest.fn();
    HTMLElement.prototype.scrollIntoView = scrollIntoViewMock;

    const section = document.createElement('section');
    section.id = 'testimonios';
    document.body.appendChild(section);

    render(<Navbar />);
    fireEvent.click(screen.getByRole('menuitem', { name: /Testimonios/ }));

    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    document.body.removeChild(section);
  });
});

describe('Business schedule (America/Bogota)', () => {
  it('reports open during Mon-Fri 8AM-6PM and Sat 8AM-12M, closed otherwise', () => {
    // Tuesday 2026-12-01 10:30 America/Bogota (-05:00) -> 15:30 UTC
    expect(isOpenNow(new Date('2026-12-01T15:30:00Z'))).toBe(true);
    // Tuesday 2026-12-01 19:00 America/Bogota -> 2026-12-02 00:00 UTC
    expect(isOpenNow(new Date('2026-12-02T00:00:00Z'))).toBe(false);
    // Saturday 2026-12-05 09:00 America/Bogota -> 14:00 UTC
    expect(isOpenNow(new Date('2026-12-05T14:00:00Z'))).toBe(true);
    // Saturday 2026-12-05 13:00 America/Bogota -> 18:00 UTC (closed after 12M)
    expect(isOpenNow(new Date('2026-12-05T18:00:00Z'))).toBe(false);
    // Sunday 2026-12-06 10:00 America/Bogota -> 15:00 UTC
    expect(isOpenNow(new Date('2026-12-06T15:00:00Z'))).toBe(false);
  });
});

describe('Navbar — scroll spy', () => {
  const addSection = (id: string, top: number) => {
    const el = document.createElement('section');
    el.id = id;
    Object.defineProperty(el, 'offsetTop', { configurable: true, value: top });
    document.body.appendChild(el);
  };

  afterEach(() => {
    document.querySelectorAll('section').forEach((el) => el.remove());
  });

  it('marks the section on screen even when the menu order differs from the page order', () => {
    // Page order: Ensambles first, then Servicios. Menu order: Reparación first.
    addSection('ensambles', 800);
    addSection('servicios', 1600);
    render(<Navbar />);

    act(() => {
      window.scrollY = 1600;
      fireEvent.scroll(window);
    });

    expect(screen.getByRole('menuitem', { name: /Reparación de PC/ })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('menuitem', { name: /Armado de PC/ })).not.toHaveAttribute(
      'aria-current'
    );
  });
});
