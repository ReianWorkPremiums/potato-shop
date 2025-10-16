// src/app/__tests__/page.test.tsx
import { render, screen } from '@testing-library/react';
import Home from '../page';
import '@testing-library/jest-dom';

// Mock the fetch function to avoid actual network calls in tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([]), // Return an empty array for dishes
  })
) as jest.Mock;

describe('Home Page', () => {
  it('renders the main heading after data fetching', async () => {
    render(<Home />);

    // Use waitFor to handle the asynchronous state update after fetch
    await waitFor(() => {
      const heading = screen.getByRole('heading', {
        name: /The Potato Shop/i,
      });
      expect(heading).toBeInTheDocument();
    });
  });
});
