import { act, renderHook } from '@testing-library/react-native';
import { useDebounce } from '../../src/features/search/useDebounce';

function useSearchValue({ value }: { value: string }) {
  return useDebounce(value, 500);
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

async function advance(milliseconds: number) {
  await act(async () => { jest.advanceTimersByTime(milliseconds); });
}

test('holds the previous value at 499 ms and applies the new value at 500 ms', async () => {
  const hook = await renderHook(useSearchValue, { initialProps: { value: '' } });
  await hook.rerender({ value: 'Japan' });
  await advance(499);
  expect(hook.result.current[0]).toBe('');
  await advance(1);
  expect(hook.result.current[0]).toBe('Japan');
});

test('rapid edits apply only the latest input', async () => {
  const hook = await renderHook(useSearchValue, { initialProps: { value: '' } });
  await hook.rerender({ value: 'J' });
  await advance(300);
  await hook.rerender({ value: 'Japan' });
  await advance(200);
  expect(hook.result.current[0]).toBe('');
  await advance(300);
  expect(hook.result.current[0]).toBe('Japan');
});

test('immediate clear cancels an outstanding search and unmount cleans up the timer', async () => {
  const hook = await renderHook(useSearchValue, { initialProps: { value: 'France' } });
  await hook.rerender({ value: 'Japan' });
  await act(async () => { hook.result.current[1](''); });
  await hook.rerender({ value: '' });
  expect(hook.result.current[0]).toBe('');
  await advance(500);
  expect(hook.result.current[0]).toBe('');
  const schedule = jest.spyOn(globalThis, 'setTimeout');
  const cancel = jest.spyOn(globalThis, 'clearTimeout');
  await hook.rerender({ value: 'Tokyo' });
  const timerIndex = schedule.mock.calls.findLastIndex(([, delay]) => delay === 500);
  expect(timerIndex).toBeGreaterThanOrEqual(0);
  const timer = schedule.mock.results[timerIndex].value;
  await hook.unmount();
  expect(cancel).toHaveBeenCalledWith(timer);
});
