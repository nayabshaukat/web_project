
'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

/** Initiate anonymous sign-in (non-blocking) with error feedback. */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance).catch((error) => {
    toast({
      variant: "destructive",
      title: "Anonymous Access Error",
      description: error.message,
    });
  });
}

/** Initiate email/password sign-up (non-blocking) with error feedback. */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  if (!email || !password) {
    toast({
      variant: "destructive",
      title: "Missing Information",
      description: "Please provide both an email and a password to create your account.",
    });
    return;
  }
  createUserWithEmailAndPassword(authInstance, email, password).catch((error) => {
    toast({
      variant: "destructive",
      title: "Sign Up Failed",
      description: error.message,
    });
  });
}

/** Initiate email/password sign-in (non-blocking) with error feedback. */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  if (!email || !password) {
    toast({
      variant: "destructive",
      title: "Missing Information",
      description: "Please enter your credentials to enter the boutique.",
    });
    return;
  }
  signInWithEmailAndPassword(authInstance, email, password).catch((error) => {
    toast({
      variant: "destructive",
      title: "Access Denied",
      description: error.message,
    });
  });
}
