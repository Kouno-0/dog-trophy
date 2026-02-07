import { useState } from 'react';
import { signUp, signIn, logOut } from '@/features/auth/services/authService';

export function useAuth() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (email: string, password: string, displayName: string) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await signUp(email, password, displayName);
    } catch (e: any) {
      setError(getErrorMessage(e.code));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await signIn(email, password);
    } catch (e: any) {
      setError(getErrorMessage(e.code));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogOut = async () => {
    try {
      await logOut();
    } catch (e: any) {
      setError(getErrorMessage(e.code));
    }
  };

  return { isSubmitting, error, handleSignUp, handleSignIn, handleLogOut, setError };
}

function getErrorMessage(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'このメールアドレスは既に登録されています';
    case 'auth/invalid-email':
      return 'メールアドレスの形式が正しくありません';
    case 'auth/weak-password':
      return 'パスワードは6文字以上にしてください';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'メールアドレスまたはパスワードが正しくありません';
    case 'auth/too-many-requests':
      return 'しばらく時間を置いてから再度お試しください';
    default:
      return 'エラーが発生しました。もう一度お試しください';
  }
}
