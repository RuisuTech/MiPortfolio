import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DarkModeToggle } from '../components/DarkModeToggle';
import App from '../App';

describe('DarkModeToggle', () => {
  it('renders without crashing', () => {
    render(<DarkModeToggle isDark={true} onToggle={() => {}} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('shows sun icon when dark mode is active', () => {
    render(<DarkModeToggle isDark={true} onToggle={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Activar modo claro');
  });

  it('shows moon icon when light mode is active', () => {
    render(<DarkModeToggle isDark={false} onToggle={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Activar modo oscuro');
  });
});

describe('App', () => {
  it('renders the name, the three case studies and key links', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Jose Luis/i);
    expect(screen.getByRole('heading', { name: 'Fimaza' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'NextWAIFU' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ConverSAfe' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Descargar CV/i })).toHaveAttribute(
      'href',
      '/CV_Jose_Luis_Guzman.pdf'
    );
    expect(screen.getByRole('link', { name: /Volver a ruisu\.tech/i })).toHaveAttribute(
      'href',
      'https://ruisu.tech'
    );
  });
});
