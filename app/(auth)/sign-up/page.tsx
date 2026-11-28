'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import InputField from '@/components/forms/InputField';
import SelectField from '@/components/forms/SelectField';
import {
    INVESTMENT_GOALS,
    PREFERRED_INDUSTRIES,
    RISK_TOLERANCE_OPTIONS,
} from '@/lib/constants';
import { CountrySelectField } from '@/components/forms/CountrySelectField';
import FooterLink from '@/components/forms/FooterLink';
import { continueAsGuest, signUpWithEmail } from '@/lib/actions/auth.actions';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowRight, Eye } from 'lucide-react';

const SignUp = () => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            country: 'US',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology',
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: SignUpFormData) => {
        try {
            const result = await signUpWithEmail(data);
            if (result.success) {
                router.push('/');
                router.refresh();
            } else {
                toast.error('Sign up failed', {
                    description: result.error ?? 'Failed to create an account.',
                });
            }
        } catch (e) {
            console.error(e);
            toast.error('Sign up failed', {
                description:
                    e instanceof Error ? e.message : 'Failed to create an account.',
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
                <h1 className="form-title">Create your account</h1>
                <p className="mt-2 text-sm text-gray-500">
                    Personalize Stocker around your goals and start tracking
                    markets in minutes.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <InputField
                    name="fullName"
                    label="Full name"
                    placeholder="John Doe"
                    register={register}
                    error={errors.fullName}
                    validation={{ required: 'Full name is required', minLength: 2 }}
                />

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
                    placeholder="At least 8 characters"
                    type="password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Password is required', minLength: 8 }}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <CountrySelectField
                        name="country"
                        label="Country"
                        control={control}
                        error={errors.country}
                        required
                    />

                    <SelectField
                        name="investmentGoals"
                        label="Investment goal"
                        placeholder="Select your goal"
                        options={INVESTMENT_GOALS}
                        control={control}
                        error={errors.investmentGoals}
                        required
                    />

                    <SelectField
                        name="riskTolerance"
                        label="Risk tolerance"
                        placeholder="Select your risk level"
                        options={RISK_TOLERANCE_OPTIONS}
                        control={control}
                        error={errors.riskTolerance}
                        required
                    />

                    <SelectField
                        name="preferredIndustry"
                        label="Preferred industry"
                        placeholder="Select an industry"
                        options={PREFERRED_INDUSTRIES}
                        control={control}
                        error={errors.preferredIndustry}
                        required
                    />
                </div>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="yellow-btn mt-2 w-full"
                >
                    {isSubmitting ? 'Creating account...' : 'Start investing smarter'}
                    {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                </Button>

                <FooterLink
                    text="Already have an account?"
                    linkText="Sign in"
                    href="/sign-in"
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

export default SignUp;
