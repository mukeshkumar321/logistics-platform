import { EventEmitter } from 'node:events';
import { act, renderHook } from '@testing-library/react';
import { useRouteProgress } from './route-progress';

const emitter = new EventEmitter();
const events = { on: emitter.on.bind(emitter), off: emitter.off.bind(emitter) };
jest.mock('next/router', () => ({ useRouter: () => ({ events }) }));

const emit = (name: string) => act(() => void emitter.emit(name));

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  emitter.removeAllListeners();
  jest.useRealTimers();
});

describe('useRouteProgress', () => {
  it('is hidden until a route change starts', () => {
    const { result } = renderHook(() => useRouteProgress());
    expect(result.current).toEqual({ visible: false, value: 0 });
  });

  it('shows immediately, creeps towards 90 and never reaches it while loading', () => {
    const { result } = renderHook(() => useRouteProgress());
    emit('routeChangeStart');
    expect(result.current).toEqual({ visible: true, value: 12 });
    act(() => void jest.advanceTimersByTime(200));
    expect(result.current.value).toBeGreaterThan(12);
    act(() => void jest.advanceTimersByTime(60_000));
    expect(result.current.value).toBeLessThan(90);
    expect(result.current.visible).toBe(true);
  });

  it.each(['routeChangeComplete', 'routeChangeError'])(
    'jumps to 100 on %s, then hides',
    (finishEvent) => {
      const { result } = renderHook(() => useRouteProgress());
      emit('routeChangeStart');
      emit(finishEvent);
      expect(result.current).toEqual({ visible: true, value: 100 });
      act(() => void jest.advanceTimersByTime(250));
      expect(result.current).toEqual({ visible: false, value: 0 });
    },
  );

  it('restarts cleanly when a new navigation begins during the hide delay', () => {
    const { result } = renderHook(() => useRouteProgress());
    emit('routeChangeStart');
    emit('routeChangeComplete');
    emit('routeChangeStart');
    act(() => void jest.advanceTimersByTime(250));
    expect(result.current.visible).toBe(true);
  });

  it('stops listening when unmounted', () => {
    const { unmount } = renderHook(() => useRouteProgress());
    unmount();
    expect(emitter.listenerCount('routeChangeStart')).toBe(0);
  });
});
