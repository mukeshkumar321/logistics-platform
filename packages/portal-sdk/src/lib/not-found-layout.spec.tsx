import { render, screen } from '@testing-library/react';
import { registry } from './registry';
import { NOT_FOUND_LAYOUT_KEY } from './portal-ui';
import type { PortalConfig } from './config';
import type { AppModuleModel } from './module';

jest.mock('next/router', () => ({
  useRouter: () => ({ push: jest.fn(), asPath: '/missing' }),
}));

const Lost = () => <p>Custom lost page</p>;
const modules: AppModuleModel[] = [
  {
    title: 'T',
    exports: [{ type: 'COMPONENT', id: 'T.Lost.Component', component: Lost }],
  },
];
const base: PortalConfig = {
  routes: {
    root: { id: 'root', path: '', type: 'RowLayout', props: {}, children: [] },
  },
  layouts: {},
};

const mount = (layouts: PortalConfig['layouts']) => {
  const api = registry().registerModules(modules);
  return render(
    <api.PortalRenderer portalConfig={{ ...base, layouts, locale: 'en' }} />,
  );
};

describe('unknown URL', () => {
  it('renders the configured not-found layout', () => {
    mount({
      [NOT_FOUND_LAYOUT_KEY]: {
        elements: [{ id: 'l', type: 'T.Lost.Component', position: 0 }],
      },
    });
    expect(screen.getByText('Custom lost page')).toBeInTheDocument();
  });

  it('falls back to the plain message when no layout is configured', () => {
    mount({});
    expect(screen.queryByText('Custom lost page')).not.toBeInTheDocument();
    expect(
      screen.getByText(/This page is not available yet/),
    ).toBeInTheDocument();
  });
});
