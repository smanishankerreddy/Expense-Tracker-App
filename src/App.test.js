import { render, screen } from '@testing-library/react';
import App from './App';
import { ExpenseProvider } from './context/ExpenseContext';

test('renders expense tracker', () => {
  render(
    <ExpenseProvider>
      <App />
    </ExpenseProvider>
  );
  const headingElement = screen.getByText(/expense tracker/i);
  expect(headingElement).toBeInTheDocument();
});
