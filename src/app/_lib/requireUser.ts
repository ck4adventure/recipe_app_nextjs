import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

// Server actions can be called directly, so each one must check the login itself
// rather than rely on the proxy.
export async function requireUser() {
	const token = (await cookies()).get('token')?.value;
	if (!token) redirect('/login');

	try {
		await jwtVerify(token, JWT_SECRET);
	} catch {
		redirect('/login');
	}
}
