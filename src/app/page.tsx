import Link from 'next/link';

const sections = [
	{ href: '/blue-binder', label: 'Blue Binder' },
	{ href: '/chef', label: 'Chef' },
	{ href: '/loafer', label: 'Loafer' },
];

export default function Main() {
	return (
		<main className="min-h-screen flex flex-col items-center">
			<nav className="mt-16 flex w-64 flex-col gap-4">
				{sections.map(({ href, label }) => (
					<Link key={href} href={href} className="rounded border p-4 text-center text-xl hover:shadow-md">
						{label}
					</Link>
				))}
			</nav>
		</main>
	);
}
