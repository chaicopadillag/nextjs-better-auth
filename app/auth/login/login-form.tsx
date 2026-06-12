'use client';

import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import type { SubmitEvent } from 'react';
import { AuthDivider } from '../components/auth-divider';
import { AuthField } from '../components/auth-field';
import { SocialSignInButtons } from '../components/social-sign-in-buttons';

export function LoginForm() {
  const router = useRouter();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    console.log('Login:', { email, password });

    const { data, error } = await authClient.signIn.email(
      {
        email,
        password,
        callbackURL: '/dashboard',
        rememberMe: false
      },
      {
        onRequest: (ctx) => {
          console.log('Sending sign in request...', ctx);
        },
        onSuccess: (ctx) => {
          console.log('Sign in successful!', ctx);
          // display a success message to the user
          alert('Sign in successful! Please check your email for the verification code.');
          // redirect to the verification page where the user will be asked to enter the OTP code sent to their email
          router.push('/');
        },
        onError: (ctx) => {
          // display the error message
          alert(ctx.error.message);
        }
      }
    );
  }

  return (
    <>
      <SocialSignInButtons />
      <AuthDivider />
      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <AuthField id='email' label='Email' type='email' name='email' autoComplete='email' />
        <AuthField id='password' label='Contraseña' type='password' name='password' autoComplete='current-password' />
        <button
          type='submit'
          className='mt-1 h-11 rounded-lg bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200'
        >
          Entrar
        </button>
      </form>
    </>
  );
}
