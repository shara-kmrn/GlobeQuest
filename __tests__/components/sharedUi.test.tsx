import { fireEvent, render, screen } from '@testing-library/react-native';
import { AppButton } from '../../src/components/AppButton';
import { AppTextInput } from '../../src/components/AppTextInput';
import { RegionFilterChips } from '../../src/features/search/components/RegionFilterChips';
import { ThemeProvider } from '../../src/theme/ThemeProvider';

test('an enabled button calls the action and a loading button announces and blocks presses', async () => {
  const onPress = jest.fn();
  const view = await render(<AppButton label="Sign in" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
  await view.rerender(<AppButton label="Sign in" onPress={onPress} loading />);
  const button = screen.getByRole('button', { name: 'Sign in', busy: true, disabled: true });
  await fireEvent.press(button);
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('the shared input forwards text edits and exposes its validation error', async () => {
  const onChangeText = jest.fn();
  await render(
    <ThemeProvider><AppTextInput label="Username" error="Enter a username." onChangeText={onChangeText} /></ThemeProvider>,
  );
  await fireEvent.changeText(screen.getByLabelText('Username'), 'sample');
  expect(onChangeText).toHaveBeenCalledWith('sample');
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a username.');
});

test('region chips expose the selected option and forward the requested region', async () => {
  const onSelect = jest.fn();
  await render(<RegionFilterChips options={['All', 'Asia', 'Europe']} selected="Asia" onSelect={onSelect} />);
  expect(screen.getByRole('button', { name: 'Asia', selected: true })).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Europe', selected: false }));
  expect(onSelect).toHaveBeenCalledWith('Europe');
});
