import { fireEvent, render, screen, within } from '@testing-library/react';
import Certificate from './Certificate';

const sampleCertificates = [
    {
        id: 'frontend-development',
        name: 'Modern Front-End Development',
        specialization: 'Web Development',
        issuer: 'OpenLearn Academy',
        description: 'A practical front-end course.',
        ranking: 'Top 5% · Sample result',
        completed: ['Built a responsive portfolio.'],
        learned: ['How to make responsive interfaces.'],
        image: '/certificates/frontend-development.svg',
    },
];

const successfulResponse = {
    ok: true,
    json: async () => sampleCertificates,
};

const originalFetch = global.fetch;

beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue(successfulResponse);
});

afterEach(() => {
    jest.restoreAllMocks();
    if (originalFetch) {
        global.fetch = originalFetch;
    } else {
        delete global.fetch;
    }
});

test('fetches and renders certificate data with its certificate image', async () => {
    render(<Certificate />);

    const card = await screen.findByRole('button', { name: /Modern Front-End Development/ });
    expect(global.fetch).toHaveBeenCalledWith(
        `${process.env.PUBLIC_URL}/certificates.json`,
        expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
    expect(within(card).getByRole('img', { name: /Sample certificate for/ })).toHaveAttribute(
        'src',
        `${process.env.PUBLIC_URL}/certificates/frontend-development.svg`
    );
    expect(within(card).getByText('What I did')).toBeInTheDocument();
    expect(within(card).getByText('What I learned')).toBeInTheDocument();
});

test('opens a large preview and closes it with Escape', async () => {
    render(<Certificate />);
    fireEvent.click(await screen.findByRole('button', { name: /Modern Front-End Development/ }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Large sample certificate/ })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('closes the preview from its close button', async () => {
    render(<Certificate />);
    fireEvent.click(await screen.findByRole('button', { name: /Modern Front-End Development/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Close certificate preview' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('shows a load error and allows retrying the request', async () => {
    global.fetch
        .mockRejectedValueOnce(new Error('Network unavailable'))
        .mockResolvedValueOnce(successfulResponse);
    jest.spyOn(console, 'error').mockImplementation(() => {});

    render(<Certificate />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Certificates could not be loaded');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('button', { name: /Modern Front-End Development/ })).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledTimes(2);
});
