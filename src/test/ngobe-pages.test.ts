import { QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { routeTree } from '@/routeTree.gen';
describe('Ngobe Media five-page site', () => {
  it('has the five requested public pages', () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = ['/', '/about', '/contact', '/services', '/work'];
    for (const path of paths) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    }
    expect(Object.keys(router.routesById)).toHaveLength(6);
  });
});
