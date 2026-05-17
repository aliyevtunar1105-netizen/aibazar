'use client';

import { signOut } from 'next-auth/react';

export function SignOutButton() {
  return (
    <button
      className="dash-signout"
      onClick={() => signOut({ callbackUrl: '/' })}
      type="button"
    >
      <span>⎋</span> Çıxış
    </button>
  );
}
