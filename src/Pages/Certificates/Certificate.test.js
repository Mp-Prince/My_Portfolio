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

jest.mock('./certificates.json', () => [
    {
        id: 'frontend-development',
        name: 'Modern Front-End Development',
        specialization: 'Web Development',
        issuer: 'OpenLearn Academy',
        description: 'A practical front-end course.',
        ranking: 'Top 5% · Sample result',
        completed: ['Built a responsive portfolio.'],
        learned: ['How to make responsive interfaces.'],
        image: 'frontend-development.svg',
    },
]);

test('renders certificate data imported directly from JSON', () => {
    render(<Certificate />);

    const card = screen.getByRole('button', { name: /Modern Front-End Development/ });
    expect(within(card).getByRole('img', { name: /Certificate for/ })).toHaveAttribute(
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
    expect(screen.getByRole('img', { name: /Large certificate preview/ })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('closes the preview from its close button', async () => {
    render(<Certificate />);
    fireEvent.click(await screen.findByRole('button', { name: /Modern Front-End Development/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Close certificate preview' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

