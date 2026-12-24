import { useMutation } from '@tanstack/react-query';
import { modelName } from 'expo-device';

import { api } from '@/shared/api/client';
import { useSession } from '@/shared/security/session';

type Form = { email: string; password: string };

export class WrongPasswordError extends Error {}

async function signIn({ email, password }: Form): Promise<string> {
  const { data, response } = await api.POST('/auth/login', {
    body: { email, password, device_name: modelName ?? 'Phone' },
  });

  if (response.status === 401 || response.status === 422) throw new WrongPasswordError();
  if (!data) throw new Error(`Sign in failed with status ${response.status}`);
  return data.data.token;
}

export function useSignIn() {
  const saveToken = useSession((session) => session.saveToken);

  return useMutation({ mutationFn: signIn, onSuccess: saveToken });
}
