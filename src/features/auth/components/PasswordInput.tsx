import { useState } from 'react';
import { AppTextInput, type AppTextInputProps } from '../../../components/AppTextInput';
import { IconButton } from '../../../components/IconButton';

export function PasswordInput(props: AppTextInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <AppTextInput
      {...props}
      autoCapitalize="none"
      autoCorrect={false}
      secureTextEntry={!visible}
      icon="lock"
      trailingAction={
        <IconButton
          icon={visible ? 'eye-off' : 'eye'}
          accessibilityLabel={`${visible ? 'Hide' : 'Show'} ${props.label.toLowerCase()}`}
          accessibilityState={{ selected: visible }}
          disabled={props.editable === false}
          onPress={() => setVisible((current) => !current)}
        />
      }
    />
  );
}
