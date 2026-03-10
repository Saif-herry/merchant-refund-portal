'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import * as Form from '@radix-ui/react-form';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Separator from '@radix-ui/react-separator';
import * as PasswordToggleField from '@radix-ui/react-password-toggle-field';
import { Check, Eye, EyeOff, ShieldCheck, RefreshCcw, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/lib/axios';
import { setAuth } from '@/lib/auth';
import { ApiResponse, AuthResponse } from '@/types';

const loginSchema = z.object({
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        try {
            const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
            const { token, merchant } = response.data.data;
            setAuth(token, merchant);
            toast.success(`Welcome back, ${merchant.businessName}`);
            router.push('/dashboard');
        } catch (error: any) {
            const message = error.response?.data?.message || 'Login failed';
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-50">
            <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-28 bottom-20 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl" />

            <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12 lg:px-10">
                <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="flex flex-col justify-center gap-8">
                        <div className="space-y-3">
                            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                                Trusted merchant operations
                            </div>
                            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                                Merchant Portal
                            </h1>
                            <p className="max-w-lg text-base text-slate-600">
                                Professional tools for refund intelligence, dispute management, and
                                real-time transaction insights.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                                <CreditCard className="h-5 w-5 text-slate-700" />
                                <p className="mt-3 text-sm font-medium text-slate-900">
                                    Settlement tracking
                                </p>
                                <p className="mt-1 text-xs text-slate-600">
                                    Monitor payouts and cash flow.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                                <RefreshCcw className="h-5 w-5 text-slate-700" />
                                <p className="mt-3 text-sm font-medium text-slate-900">
                                    Refund automation
                                </p>
                                <p className="mt-1 text-xs text-slate-600">
                                    Reduce time-to-resolution.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                                <ShieldCheck className="h-5 w-5 text-slate-700" />
                                <p className="mt-3 text-sm font-medium text-slate-900">
                                    Secure access
                                </p>
                                <p className="mt-1 text-xs text-slate-600">
                                    Enterprise-grade protection.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center">
                        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-200/60 backdrop-blur">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-semibold text-slate-900">
                                    Sign in to your workspace
                                </h2>
                                <p className="text-sm text-slate-600">
                                    Access refunds, disputes, and transaction analytics in one
                                    place.
                                </p>
                            </div>

                            <Separator.Root className="my-6 h-px w-full bg-slate-200" />

                            <Form.Root onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <Form.Field name="email" className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Form.Label
                                            htmlFor="email"
                                            className="text-sm font-medium text-slate-700"
                                        >
                                            Work email
                                        </Form.Label>
                                        {errors.email && (
                                            <span className="text-xs text-rose-500">
                                                {errors.email.message}
                                            </span>
                                        )}
                                    </div>
                                    <Form.Control
                                        id="email"
                                        type="email"
                                        placeholder="merchant@example.com"
                                        autoComplete="email"
                                        {...register('email')}
                                        className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-slate-900 shadow-sm transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 ${
                                            errors.email ? 'border-rose-400 focus:border-rose-400' : 'border-slate-200'
                                        }`}
                                    />
                                </Form.Field>

                                <Form.Field name="password" className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Form.Label
                                            htmlFor="password"
                                            className="text-sm font-medium text-slate-700"
                                        >
                                            Password
                                        </Form.Label>
                                        {errors.password && (
                                            <span className="text-xs text-rose-500">
                                                {errors.password.message}
                                            </span>
                                        )}
                                    </div>
                                    <PasswordToggleField.Root>
                                        <div className="relative">
                                            <PasswordToggleField.Input
                                                id="password"
                                                placeholder="••••••••"
                                                autoComplete="current-password"
                                                {...register('password')}
                                                className={`h-11 w-full rounded-xl border bg-white px-3 pr-11 text-sm text-slate-900 shadow-sm transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 ${
                                                    errors.password
                                                        ? 'border-rose-400 focus:border-rose-400'
                                                        : 'border-slate-200'
                                                }`}
                                            />
                                            <PasswordToggleField.Toggle
                                                aria-label="Toggle password visibility"
                                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                                            >
                                                <PasswordToggleField.Slot
                                                    render={({ visible }) =>
                                                        visible ? (
                                                            <EyeOff className="h-4 w-4" />
                                                        ) : (
                                                            <Eye className="h-4 w-4" />
                                                        )
                                                    }
                                                />
                                            </PasswordToggleField.Toggle>
                                        </div>
                                    </PasswordToggleField.Root>
                                </Form.Field>

                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 text-sm text-slate-600">
                                        <Checkbox.Root
                                            checked={rememberMe}
                                            onCheckedChange={(checked) => setRememberMe(checked === true)}
                                            className="h-4 w-4 rounded border border-slate-300 bg-white shadow-sm data-[state=checked]:border-slate-900 data-[state=checked]:bg-slate-900"
                                        >
                                            <Checkbox.Indicator className="flex items-center justify-center text-white">
                                                <Check className="h-3 w-3" />
                                            </Checkbox.Indicator>
                                        </Checkbox.Root>
                                        Remember me
                                    </label>
                                    <button
                                        type="button"
                                        className="text-sm font-medium text-slate-700 hover:text-slate-900"
                                    >
                                        Forgot password?
                                    </button>
                                </div>

                                <Button
                                    type="submit"
                                    className="h-11 w-full rounded-xl text-sm font-semibold"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Signing in...' : 'Sign in'}
                                </Button>
                            </Form.Root>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
