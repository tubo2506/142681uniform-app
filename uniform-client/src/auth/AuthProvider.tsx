import { PropsWithChildren, useEffect } from 'react';
import { bootstrapAuth } from './auth';

export default function AuthProvider({ children }: PropsWithChildren) {
  useEffect(() => { bootstrapAuth(); }, []);
  return children as any;
}
