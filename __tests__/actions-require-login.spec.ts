/**
 * @jest-environment node
 */
// every server action must refuse to touch the database without a valid login
import { describe, expect, it, jest } from '@jest/globals';

let token: string | undefined;

jest.mock('next/headers', () => ({
	cookies: async () => ({ get: () => (token ? { value: token } : undefined) }),
}));
jest.mock('next/navigation', () => ({
	redirect: (url: string) => { throw new Error(`redirect:${url}`); },
}));
jest.mock('next/cache', () => ({ revalidatePath: jest.fn() }));
jest.mock('jose', () => ({
	jwtVerify: async () => { throw new Error('bad token'); },
}));
jest.mock('../src/app/_lib/sqlQueriesChef');
jest.mock('../src/app/_lib/sqlQueriesLoafer');
jest.mock('../src/app/_lib/sqlQueriesRecipes');
jest.mock('../src/app/_ui/chef/recipe_form', () => ({}));

const actionModules = {
	chef: require('../src/app/chef/actions'),
	loafer: require('../src/app/loafer/actions'),
	recipes: require('../src/app/blue-binder/recipes/actions'),
	sources: require('../src/app/blue-binder/sources/actions'),
	authors: require('../src/app/blue-binder/authors/actions'),
};
const queryModules = [
	require('../src/app/_lib/sqlQueriesChef'),
	require('../src/app/_lib/sqlQueriesLoafer'),
	require('../src/app/_lib/sqlQueriesRecipes'),
];

const actions = Object.entries(actionModules).flatMap(([file, mod]) =>
	Object.entries(mod).map(([name, action]) => [`${file}.${name}`, action] as [string, () => Promise<unknown>])
);

describe.each([
	['no token', undefined],
	['an invalid token', 'forged'],
])('with %s', (_, value) => {
	it.each(actions)('%s redirects to login without querying', async (_name, action) => {
		token = value;
		await expect(action()).rejects.toThrow('redirect:/login');
		for (const mod of queryModules) {
			for (const query of Object.values(mod).filter((q) => typeof q === 'function')) expect(query).not.toHaveBeenCalled();
		}
	});
});
