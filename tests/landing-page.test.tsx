// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HomePage from '../apps/web/src/app/page';
import AboutPage from '../apps/web/src/app/about/page';

vi.mock('gsap', () => {
  const noop = () => undefined;
  const tlMock = {
    fromTo: () => tlMock,
    to: () => tlMock,
    eventCallback: noop,
    play: noop,
    kill: noop,
  };
  return {
    gsap: {
      context: (fn: () => void) => {
        fn();
        return { revert: noop };
      },
      matchMedia: () => ({
        add: (_query: string, fn: () => void) => fn(),
        revert: noop,
      }),
      set: noop,
      to: () => ({ kill: noop }),
      timeline: () => tlMock,
    },
  };
});

describe('CivicLens Landing Page & About Us Navigation', () => {
  it('renders hero copy, primary CTAs, interactive city map, and required landing sections', () => {
    const { container } = render(<HomePage />);

    // Approved Hero eyebrow, heading, and description
    expect(screen.getByText('SMARTER CITIES. BETTER COMMUNITIES.')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: /Your City\.\s*Your Voice\.\s*Your Impact\./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'A smarter way to report civic issues, track their progress and help build cleaner, safer and better-connected communities.',
      ),
    ).toBeInTheDocument();

    // Preserved navigation & CTA links
    const allHrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(allHrefs).toContain('/citizen/complaints/new');
    expect(allHrefs).toContain('/about');
    expect(allHrefs).toContain('/login');
    expect(allHrefs).toContain('/register');
    expect(allHrefs).not.toContain('/dashboard');
    expect(allHrefs).not.toContain('/admin');

    // Interactive hero city map marker switches tracking panel details
    const waterMarker = screen.getByRole('button', {
      name: /Inspect Water issue: Storm drain blockage/i,
    });
    fireEvent.click(waterMarker);
    expect(screen.getByText('Storm drain blockage')).toBeInTheDocument();
    expect(screen.getByText('Canal Road Junction')).toBeInTheDocument();

    // Required sections after the hero
    expect(screen.getByText('How CivicLens Works')).toBeInTheDocument();
    expect(screen.getByText('Civic Issue Categories')).toBeInTheDocument();
    expect(screen.getByText('Platform Features')).toBeInTheDocument();
    const categoriesSection = screen.getByRole('region', {
      name: /Six dedicated municipal departments\./i,
    });
    expect(within(categoriesSection).getByText('Roads & Infrastructure')).toBeInTheDocument();
    expect(within(categoriesSection).getByText('Waste Management')).toBeInTheDocument();
    expect(within(categoriesSection).getByText('Water & Drainage')).toBeInTheDocument();
    expect(within(categoriesSection).getByText('Electricity & Streetlights')).toBeInTheDocument();
    expect(within(categoriesSection).getByText('Public Spaces & Environment')).toBeInTheDocument();
    expect(within(categoriesSection).getByText('Traffic & Public Safety')).toBeInTheDocument();
    expect(screen.getByText('Issue Reporting')).toBeInTheDocument();
    expect(screen.getByText('Complaint Tracking')).toBeInTheDocument();
    expect(screen.getByText('AI-Assisted Prioritization')).toBeInTheDocument();
    expect(screen.getByText('Department Coordination')).toBeInTheDocument();

    // No fabricated review ratings or user statistics
    const pageText = container.textContent ?? '';
    expect(pageText).not.toMatch(/aggregateRating|4\.9|5\.0 stars|10,000\+|50,000\+/i);
  });

  it('renders dedicated /about page with factual purpose and no invented claims', () => {
    render(<AboutPage />);

    expect(
      screen.getByRole('heading', { name: /Clear Civic Reporting & Trackable Resolution\./i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Why CivicLens Exists/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /How Citizens Report Problems/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /How Departments Manage Complaints/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Transparency & Accountability/i }),
    ).toBeInTheDocument();
  });
});
