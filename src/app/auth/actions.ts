"use server"

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    let errorMessage = 'Email ou mot de passe incorrect'
    if (error.message.includes('Email not confirmed')) {
      errorMessage = 'Veuillez confirmer votre adresse email avant de vous connecter.'
    } else if (error.message.includes('Invalid login credentials')) {
      errorMessage = 'Email ou mot de passe incorrect.'
    }
    redirect('/login?message=' + encodeURIComponent(errorMessage))
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }
  
  const companyName = formData.get('companyName') as string

  // 1. Sign up the user
  const { data: authData, error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        companyName: companyName
      }
    }
  })

  if (error) {
    let errorMessage = error.message
    if (error.message.includes('User already registered')) {
      errorMessage = 'Cet email est déjà utilisé.'
    } else if (error.message.includes('Password should be at least')) {
      errorMessage = 'Le mot de passe doit faire au moins 6 caractères.'
    } else if (error.message.toLowerCase().includes('rate limit')) {
      errorMessage = "Limite de création atteinte (sécurité anti-spam Supabase). Astuce : Désactive 'Confirm email' dans ton dashboard Supabase (Authentication > Providers > Email) pour tester sans limite."
    }
    redirect('/login?mode=signup&message=' + encodeURIComponent(errorMessage))
  }

  // We no longer create the company here because the user is not authenticated yet.
  // AppContext will create the company on first login.

  // Depending on email confirmation settings, session might be null.
  if (!authData.session) {
    redirect('/login?message=' + encodeURIComponent('Compte créé avec succès ! Veuillez vérifier votre boîte mail pour confirmer votre compte.'))
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
