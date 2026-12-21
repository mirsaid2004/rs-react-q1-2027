import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import About from '@/pages/about';

function renderAbout(initialEntry = '/about') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/characters" element={<div>Characters Page</div>} />
        <Route path="/*" element={<div>Not Found Page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('About page', () => {
  it('renders catalog overview, author, and course links', () => {
    renderAbout();

    expect(screen.getByRole('heading', { name: 'Character Catalog' })).toBeInTheDocument();
    expect(screen.getByText('Mirdaid Mirakhmedov')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open course syllabus/i })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });

  it('navigates back to characters when clicking the return link', async () => {
    const { user } = await import('@testing-library/user-event').then((m) => ({
      user: m.default.setup(),
    }));
    renderAbout();

    await user.click(screen.getByRole('link', { name: /back to characters/i }));

    expect(screen.getByText('Characters Page')).toBeInTheDocument();
  });

  it('navigates to the 404 route when clicking preview 404', async () => {
    const { user } = await import('@testing-library/user-event').then((m) => ({
      user: m.default.setup(),
    }));
    renderAbout();

    await user.click(screen.getByRole('link', { name: /preview 404 route/i }));

    expect(screen.getByText('Not Found Page')).toBeInTheDocument();
  });
});
