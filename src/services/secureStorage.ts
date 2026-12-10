import * as SecureStore from 'expo-secure-store';
import type { ZodType } from 'zod';

export function createSecureStorage<Value>(key: string, schema: ZodType<Value>) {
  return {
    async read(): Promise<Value | null> {
      const value = await SecureStore.getItemAsync(key);
      if (value === null) return null;

      let decoded: unknown;
      try {
        decoded = JSON.parse(value);
      } catch {
        throw new InvalidStoredValueError();
      }

      const parsed = schema.safeParse(decoded);
      if (!parsed.success) throw new InvalidStoredValueError();
      return parsed.data;
    },
    async save(value: Value) {
      await SecureStore.setItemAsync(key, JSON.stringify(value));
    },
    async clear() {
      await SecureStore.deleteItemAsync(key);
    },
  };
}

export class InvalidStoredValueError extends Error {}
