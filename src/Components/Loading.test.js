import { act, render, screen } from '@testing-library/react';
import { PageLoader } from './Loading';

afterEach(() => {
    jest.useRealTimers();
});

test('keeps the loading screen visible for three seconds before showing the page', () => {
    jest.useFakeTimers();

    render(
        <PageLoader message="Loading education" Mode="light">
            <h1>Education</h1>
        </PageLoader>
    );

    expect(screen.getByRole('status')).toHaveTextContent('Loading education');
    expect(screen.getByRole('status')).toHaveClass('light');
    expect(screen.getByRole('status').querySelector('.loading-scene')).toBeInTheDocument();
    expect(screen.getByText('Arranging components')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Education' })).not.toBeInTheDocument();

    act(() => {
        jest.advanceTimersByTime(2999);
    });
    expect(document.querySelector('.portfolio-loading')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Education' })).not.toBeInTheDocument();

    act(() => {
        jest.advanceTimersByTime(1);
    });
    expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
    expect(document.querySelector('.portfolio-loading')).toBeInTheDocument();
    expect(document.querySelector('.page-transition-content')).toHaveClass('is-visible');
    expect(document.querySelector('.page-loading-overlay')).toHaveClass('is-leaving');

    act(() => {
        jest.advanceTimersByTime(449);
    });
    expect(document.querySelector('.portfolio-loading')).toBeInTheDocument();

    act(() => {
        jest.advanceTimersByTime(1);
    });
    expect(document.querySelector('.portfolio-loading')).not.toBeInTheDocument();
});
