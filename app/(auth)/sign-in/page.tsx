'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import InputField from '@/components/forms/InputField';
import FooterLink from '@/components/forms/FooterLink';
import { continueAsGuest, signInWithEmail } from '@/lib/actions/auth.actions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye } from 'lucide-react';

const SignIn = () => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInFormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: SignInFormData) => {
        try {
            const result = await signInWithEmail(data);
            if (result.success) {
                router.push('/');
                router.refresh();
            } else {
                toast.error('Sign in failed', {
                    description: result.error ?? 'Invalid email or password.',
                });
            }
        } catch (e) {
            console.error(e);
            toast.error('Sign in failed', {
                description: e instanceof Error ? e.message : 'Failed to sign in.',
            });
        }
    };

  const handleGuest = async () => {
    const result = await continueAsGuest();

    if (result.success) {
      router.push('/');
      router.refresh();
    } else {
      toast.error('Unable to start guest mode');
    }
  };

  return (
    <>
      <div className="mb-8">
                <h1 className="form-title">Welcome back</h1>
                <p className="mt-2 text-sm text-gray-500">
                    Sign in to pick up where you left off and track your
                    watchlist in real time.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <InputField
                    name="email"
                    label="Email"
                    placeholder="you@example.com"
                    register={register}
                    error={errors.email}
                    validation={{
                        required: 'Email is required',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Enter a valid email address',
                        },
                    }}
                />

                <InputField
                    name="password"
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Password is required', minLength: 8 }}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="yellow-btn mt-2 w-full"
                >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                    {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                </Button>

                <FooterLink
                    text="Don't have an account?"
                    linkText="Create an account"
                    href="/sign-up"
                />

                <div className="flex items-center gap-3 pt-1">
                    <div className="h-px flex-1 bg-white/[0.06]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-600">
                        or
                    </span>
                    <div className="h-px flex-1 bg-white/[0.06]" />
                </div>

                <button
                    type="button"
                    onClick={handleGuest}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] text-sm font-medium text-gray-300 transition-colors hover:border-white/[0.16] hover:bg-white/[0.05] hover:text-white"
                >
                    <Eye className="h-4 w-4" />
                    Continue as guest
                </button>

                <p className="text-center text-[11px] text-gray-600">
                    Browse markets freely. Sign in to save a watchlist.
                </p>
            </form>
        </>
    );
};

export default SignIn;
