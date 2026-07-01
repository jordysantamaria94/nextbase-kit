'use client';
// import { GoogleIcon } from '@/components/shared/Icons/GoogleIcon';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
import { createBrowserClient } from '@supabase/ssr';
import { Activity, ChevronLeft, Sparkles } from "lucide-react";
import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const handleMagicLink = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        });

        if (error) {
            setMessage(`Error: ${error.message}`);
        } else {
            setMessage('¡Revisa tu correo! Te enviamos un enlace de acceso.');
        }
        setLoading(false);
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        setLoading(false);
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-white">

            <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-20 relative">

                <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-sm font-medium group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                    Volver al inicio
                </Link>

                <div className="max-w-md w-full mx-auto space-y-10">

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-blue-600">
                            <Activity className="h-8 w-8" strokeWidth={2.5} />
                            <span className="text-2xl font-black tracking-tighter text-slate-900">VitraMed</span>
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Bienvenido de nuevo</h1>
                        <p className="text-slate-500 font-medium">Ingresa tus credenciales para acceder a tu panel médico.</p>
                    </div>

                    {message && (
                        <div className={`p-4 rounded-xl text-sm font-bold border ${message.includes('Error')
                            ? 'bg-red-50 border-red-100 text-red-600'
                            : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                            }`}>
                            {message}
                        </div>
                    )}

                    <div className="space-y-6">
                        {/* <Button
                            onClick={handleGoogleLogin}
                            variant="outline"
                            className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all font-bold gap-3 text-slate-700"
                        >
                            <GoogleIcon className="h-5 w-5" /> Entrar con Google
                        </Button> */}

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-100"></span>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-slate-400">
                                <span className="bg-white px-4">O mediante correo</span>
                            </div>
                        </div>

                        <form onSubmit={handleMagicLink} className="space-y-5">
                            <div className="space-y-2">
                                {/* <Label htmlFor="email" className="text-xs font-black uppercase tracking-wider text-slate-500 ml-1">Correo Electrónico</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="nombre@clinica.com"
                                    className="h-12 rounded-xl border-slate-200 focus:ring-blue-600/10 focus:border-blue-600 transition-all px-4"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                /> */}
                            </div>

                            {/* <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
                            >
                                {loading ? 'Enviando enlace...' : 'Enviar Magic Link'}
                            </Button> */}
                        </form>
                    </div>

                    <p className="text-center text-xs text-slate-400 font-medium">
                        ¿No tienes cuenta? <Link href="#planes" className="text-blue-600 font-bold hover:underline">Consulta nuestros planes</Link>
                    </p>
                </div>
            </div>

            <div className="hidden lg:flex relative bg-slate-900 overflow-hidden items-center justify-center p-20">

                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -mr-40 -mt-40" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] -ml-20 -mb-20" />

                <div className="relative z-10 space-y-8 max-w-lg">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black uppercase tracking-[0.2em]">
                        <Sparkles className="w-3 h-3" /> VitraMed Dashboard
                    </div>

                    <h2 className="text-5xl font-black text-white leading-[1.1] tracking-tight">
                        Diseñado para médicos, <br />
                        <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#60a5fa,#a5b4fc)]">
                            enfocado en pacientes.
                        </span>
                    </h2>

                    <p className="text-lg text-slate-400 font-medium leading-relaxed">
                        Accede a tu historial clínico centralizado, agenda inteligente y herramientas de diagnóstico avanzado en un solo lugar.
                    </p>

                    <div className="pt-8 flex items-center gap-6 border-t border-white/5">
                        <div>
                            <p className="text-2xl font-black text-white">99.9%</p>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Disponibilidad</p>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div>
                            <p className="text-2xl font-black text-white">SSL</p>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Cifrado Grado Médico</p>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            </div>
        </div>
    );
}