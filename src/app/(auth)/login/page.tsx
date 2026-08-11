"use client"
import React, { useState, useEffect, useTransition, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Lock, User, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { login, signup } from '@/app/auth/actions'

function LoginForm() {
  const searchParams = useSearchParams()
  const message = searchParams?.get('message')
  const mode = searchParams?.get('mode')
  
  const [isLogin, setIsLogin] = useState(mode !== 'signup')
  const [isPending, startTransition] = useTransition()

  // Mettre à jour si l'URL change (ex: redirection d'erreur)
  useEffect(() => {
    if (mode === 'signup') {
      setIsLogin(false)
    } else if (mode === 'login') {
      setIsLogin(true)
    }
  }, [mode])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    startTransition(() => {
      if (isLogin) {
        login(formData)
      } else {
        signup(formData)
      }
    })
  }

  return (
    <>
      {/* Toggle Switch */}
      <div className="flex bg-slate-100/80 rounded-full p-1 mb-8 relative">
        <div 
          className={cn(
            "absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-all duration-300 ease-out",
            isLogin ? "left-1" : "left-[calc(50%+3px)]"
          )}
        ></div>
        <button
          type="button"
          onClick={() => setIsLogin(true)}
          className={cn(
            "flex-1 py-2 text-sm font-medium z-10 transition-colors duration-300 rounded-full",
            isLogin ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
          )}
        >
          Se connecter
        </button>
        <button
          type="button"
          onClick={() => setIsLogin(false)}
          className={cn(
            "flex-1 py-2 text-sm font-medium z-10 transition-colors duration-300 rounded-full",
            !isLogin ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
          )}
        >
          S'inscrire
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className={cn(
          "space-y-4 overflow-hidden transition-all duration-500 ease-in-out",
          isLogin ? "max-h-[160px]" : "max-h-[250px]"
        )}>
          
          {/* Name Field (Signup only) */}
          <div 
            className={cn(
              "space-y-1 transition-all duration-500 ease-in-out transform",
              isLogin ? "opacity-0 -translate-y-4 h-0 overflow-hidden" : "opacity-100 translate-y-0 h-[70px]"
            )}
          >
            <label className="text-sm font-medium text-slate-700 pl-1">Nom de l'entreprise</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <Input 
                type="text" 
                name="companyName"
                placeholder="Mon Entreprise"
                className="pl-10 h-11 bg-white/50 border-slate-200/60 focus:bg-white transition-colors rounded-xl"
                required={!isLogin}
                disabled={isPending}
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 pl-1">Adresse e-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <Input 
                type="email" 
                name="email"
                placeholder="hello@exemple.com"
                className="pl-10 h-11 bg-white/50 border-slate-200/60 focus:bg-white transition-colors rounded-xl"
                required
                disabled={isPending}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center pl-1 pr-1">
              <label className="text-sm font-medium text-slate-700">Mot de passe</label>
              {isLogin && (
                <a href="#" className="text-xs text-sky-500 hover:text-sky-600 transition-colors font-medium">
                  Oublié ?
                </a>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <Input 
                type="password"
                name="password"
                placeholder="••••••••"
                className="pl-10 h-11 bg-white/50 border-slate-200/60 focus:bg-white transition-colors rounded-xl"
                required
                disabled={isPending}
              />
            </div>
          </div>
        </div>

        {message && (
          <div className="p-3 mt-2 rounded-xl bg-red-50/80 border border-red-100 flex items-start gap-2 animate-in fade-in zoom-in-95">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
            <p className="text-xs text-red-700 font-medium leading-relaxed">
              {message}
            </p>
          </div>
        )}

        <Button 
          type="submit" 
          disabled={isPending}
          className="w-full h-11 mt-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-medium text-base shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] group flex items-center justify-center gap-2"
        >
          {isPending ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              {isLogin ? "Connexion" : "Créer mon compte"}
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </>
          )}
        </Button>
      </form>
    </>
  )
}

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8FAFB] relative overflow-hidden selection:bg-sky-500/30">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sky-200/50 blur-[120px] mix-blend-multiply opacity-70 animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/50 blur-[120px] mix-blend-multiply opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>

      <div className="w-full max-w-md p-4 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        {/* Header Logo */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="h-12 w-12 rounded-2xl bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/30 mb-4 transform transition-transform hover:scale-105 duration-300">
            <span className="text-white text-2xl font-bold leading-none">b</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif italic tracking-tight">bloomFacture</h1>
        </div>

        {/* Card */}
        <div className="bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 overflow-hidden relative">
          <Suspense fallback={<div className="h-[300px] flex items-center justify-center"><div className="w-8 h-8 border-4 border-sky-500/30 border-t-sky-500 rounded-full animate-spin"></div></div>}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-sm text-slate-500 mt-8">
          En continuant, vous acceptez nos <a href="#" className="text-slate-700 hover:text-sky-500 underline underline-offset-2 transition-colors">Conditions d'utilisation</a> et notre <a href="#" className="text-slate-700 hover:text-sky-500 underline underline-offset-2 transition-colors">Politique de confidentialité</a>.
        </p>
      </div>
    </div>
  )
}
