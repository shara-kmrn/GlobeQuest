import { useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { Keyboard } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { AppTextInput, type AppTextInputProps } from '../../../components/AppTextInput';
import type { AuthStackParamList } from '../../../navigation/types';
import { authApi, authErrorMessage } from '../authApi';
import { registerSchema, type RegisterFields } from '../authSchemas';
import { AuthLink, AuthScreen } from '../components/AuthScreen';
import { PasswordInput } from '../components/PasswordInput';

const fields: { name: keyof RegisterFields; input: AppTextInputProps; next?: keyof RegisterFields }[] = [
  { name: 'fullName', input: { label: 'Full name', icon: 'user', autoComplete: 'name', autoCapitalize: 'words' }, next: 'username' },
  { name: 'username', input: { label: 'Username', icon: 'at-sign', autoComplete: 'username', autoCapitalize: 'none', autoCorrect: false }, next: 'email' },
  { name: 'email', input: { label: 'Email address', icon: 'mail', autoComplete: 'email', keyboardType: 'email-address', autoCapitalize: 'none', autoCorrect: false }, next: 'password' },
  { name: 'password', input: { label: 'Password', autoComplete: 'new-password' }, next: 'confirmPassword' },
  { name: 'confirmPassword', input: { label: 'Confirm password', autoComplete: 'new-password' } },
];

export function RegisterScreen({ navigation }: NativeStackScreenProps<AuthStackParamList, 'Register'>) {
  const [register, { isLoading, error, reset }] = authApi.useRegisterMutation();
  const submitting = useRef(false);
  const { control, handleSubmit, setFocus, formState } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', username: '', email: '', password: '', confirmPassword: '' },
  });
  const busy = isLoading || formState.isSubmitting;
  const errorMessage = error && authErrorMessage(error, 'Registration could not be completed. Try again.');

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    try {
      await handleSubmit(async ({ fullName, username, email, password }) => {
        Keyboard.dismiss();
        const [firstName, ...lastNames] = fullName.split(/\s+/);
        const result = await register({ firstName, lastName: lastNames.join(' '), username, email, password });
        if ('data' in result && navigation.isFocused()) navigation.popTo('Login', { registrationComplete: true });
      })();
    } finally {
      submitting.current = false;
    }
  }

  return (
    <AuthScreen title="Create an account" description="Try registration with sample details. DummyJSON does not save new accounts.">
      {fields.map(({ name, input, next }) => {
        const Input = name === 'password' || name === 'confirmPassword' ? PasswordInput : AppTextInput;
        return (
          <Controller key={name} control={control} name={name} render={({ field, fieldState }) => (
            <Input
              {...input}
              ref={field.ref}
              editable={!busy}
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={(value) => { field.onChange(value); if (error) reset(); }}
              error={fieldState.error?.message}
              returnKeyType={next ? 'next' : 'go'}
              submitBehavior={next ? 'submit' : 'blurAndSubmit'}
              onSubmitEditing={next ? () => setFocus(next) : submit}
            />
          )} />
        );
      })}
      {errorMessage && <AppText tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite">{errorMessage}</AppText>}
      <AppButton label="Create Account" loading={busy} onPress={submit} />
      <AuthLink label="Back to Login" disabled={busy} onPress={navigation.goBack} />
    </AuthScreen>
  );
}
