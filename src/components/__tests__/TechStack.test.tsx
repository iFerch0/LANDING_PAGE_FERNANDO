import { render, screen } from '@testing-library/react';
import TechStack from '../TechStack';
import { techRows } from '@/data/techStack';

describe('TechStack', () => {
  it('lists every technology once for screen readers', () => {
    render(<TechStack />);
    techRows.forEach((row) => {
      expect(screen.getByText(row.label)).toBeInTheDocument();
      row.items.forEach((item) => {
        // Three copies make the loop seamless; only the first one is exposed.
        expect(screen.getAllByText(item.name)).toHaveLength(3);
      });
    });
    // The duplicate lists are aria-hidden, so only one list per row is exposed.
    const lists = screen.getAllByRole('list');
    expect(lists).toHaveLength(techRows.length);
  });

  it('only names tools from real projects', () => {
    const names = techRows.flatMap((row) => row.items.map((item) => item.name));
    expect(names).toEqual(expect.arrayContaining(['React', 'Next.js', 'Laravel', 'Vue.js']));
    expect(new Set(names).size).toBe(names.length);
  });
});
