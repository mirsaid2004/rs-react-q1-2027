import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import About from '@/pages/about';
import { Paths } from '@/helper/paths';

const renderAbout = () =>
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );

describe('About page', () => {
  it('displays project overview, author, and course details', () => {
    renderAbout();

    expect(screen.getByRole('heading', { name: /fake store api project/i })).toBeInTheDocument();
    expect(screen.getByText(/mirdaid mirakhmedov/i)).toBeInTheDocument();
    expect(screen.getByText(/modern react & state management/i)).toBeInTheDocument();
  });

  it('provides working navigation targets for syllabus, products, and 404 preview', () => {
    renderAbout();
    const syllabusLink = screen.getByRole('link', { name: /open course syllabus/i });
    const productsLink = screen.getByRole('link', { name: /back to products/i });
    const notFoundLink = screen.getByRole('link', { name: /preview 404 route/i });

    expect(syllabusLink).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
    expect(productsLink).toHaveAttribute('href', Paths.main);
    expect(notFoundLink).toHaveAttribute('href', Paths.notFound);
  });

  it('groups author and course metadata into distinct sections', () => {
    renderAbout();
    const authorHeading = screen.getByRole('heading', { name: /mirdaid mirakhmedov/i });
    const courseHeading = screen.getByRole('heading', { name: /modern react & state management/i });

    expect(within(authorHeading.parentElement!).getByText(/author/i)).toBeInTheDocument();
    expect(within(courseHeading.parentElement!).getAllByText(/course/i)?.[0]).toBeInTheDocument();
  });
});
