import { useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { Keyboard } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { AppTextInput } from '../../../components/AppTextInput';
import type { AuthStackParamList } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { authApi, authErrorMessage } from '../authApi';
import { loginSchema, type LoginFields } from '../authSchemas';
import { AuthLink, AuthScreen } from '../components/AuthScreen';
import { PasswordInput } from '../components/PasswordInput';

const demoCredentials: LoginFields = { username: 'emilys', password: 'emilyspass' };

export function LoginScreen({ navigation, route }: NativeStackScreenProps<AuthStackParamList, 'Login'>) {
  const [login, { isLoading, error, reset }] = authApi.useLoginMutation();
  const submitting = useRef(false);
  const notice = useAppSelector((state) => state.auth.notice);
  const { control, handleSubmit, setFocus, reset: resetForm, formState } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });
  const busy = isLoading || formState.isSubmitting;
  const errorMessage = error && authErrorMessage(error, 'Sign-in failed. Please try again.');

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    try {
      await handleSubmit(async (fields) => {
        Keyboard.dismiss();
        await login(fields);
      })();
    } finally {
      submitting.current = false;
    }
  }

  return (
    <AuthScreen title="Welcome back" description="Discover Your Next Destination">
      {route.params?.registrationComplete && (
        <AppText tone="successText" accessibilityRole="alert" accessibilityLiveRegion="polite">
          Registration simulation completed. DummyJSON does not save new accounts. Use the demo credentials to sign in.
        </AppText>
      )}
      {notice && <AppText accessibilityLiveRegion="polite">{notice}</AppText>}
      <Controller control={control} name="username" render={({ field, fieldState }) => (
        <AppTextInput
          ref={field.ref}
          label="Username"
          icon="user"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          editable={!busy}
          value={field.value}
          onBlur={field.onBlur}
          onChangeText={(value) => { field.onChange(value); if (error) reset(); }}
          error={fieldState.error?.message}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('password')}
        />
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <PasswordInput
          ref={field.ref}
          label="Password"
          autoComplete="current-password"
          editable={!busy}
          value={field.value}
          onBlur={field.onBlur}
          onChangeText={(value) => { field.onChange(value); if (error) reset(); }}
          error={fieldState.error?.message}
          returnKeyType="go"
          onSubmitEditing={submit}
        />
      )} />
      {errorMessage && <AppText tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite">{errorMessage}</AppText>}
      <AppButton label="Sign In" loading={busy} onPress={submit} />
      <AppButton
        label="Use demo credentials"
        variant="secondary"
        disabled={busy}
        onPress={() => { reset(); resetForm(demoCredentials); }}
      />
      <AuthLink label="Create Account" disabled={busy} onPress={() => navigation.navigate('Register')} />
    </AuthScreen>
  );
}
