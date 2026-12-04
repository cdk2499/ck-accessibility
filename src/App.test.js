import { render, screen, fireEvent } from '@testing-library/react';
import App from './GovConsultLanding';

test('renders primary hero heading and contact CTA', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /government tech that includes everyone/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /let's talk/i })).toBeInTheDocument();
});

test('toggles services accordion panels accessibly', () => {
  render(<App />);
  const complianceTrigger = screen.getByRole('button', { name: /^section 508 compliance$/i });
  const uxTrigger = screen.getByRole('button', { name: /^civic ux design$/i });

  expect(complianceTrigger).toHaveAttribute('aria-expanded', 'true');
  expect(uxTrigger).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(uxTrigger);
  expect(uxTrigger).toHaveAttribute('aria-expanded', 'true');
  expect(complianceTrigger).toHaveAttribute('aria-expanded', 'false');
});

test('validates required contact fields with accessible alert feedback', () => {
  render(<App />);
  const submitButton = screen.getByRole('button', { name: /send message/i });
  fireEvent.click(submitButton);

  expect(screen.getByRole('alert')).toHaveTextContent(
    /please fill in your name, a valid email address, and a message/i
  );
});
