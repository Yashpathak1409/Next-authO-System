"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-800 font-sans">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-md w-full p-8 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
        {!session ? (
          /* Sign In Screen */
          <div>
            <h1 className="text-2xl font-bold mb-2 text-slate-900">Sign In</h1>
            <p className="text-slate-500 mb-6 text-sm">Sign in to access your dashboard.</p>
            
            <button
              onClick={() => signIn("google")}
              className="w-full bg-white hover:bg-slate-100 text-slate-900 font-semibold py-3 px-6 rounded-lg border border-slate-300 transition duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        ) : (
          /* Logged In Dashboard Screen */
          <div>
            <h1 className="text-2xl font-bold mb-4 text-slate-900">Dashboard</h1>
            
            {session.user?.image && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={session.user.image}
                alt="User Profile"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-slate-200 object-cover"
              />
            )}
            
            <p className="font-semibold text-lg text-slate-800">{session.user?.name}</p>
            <p className="text-slate-500 text-sm mb-6">{session.user?.email}</p>
            
            <button
              onClick={() => signOut()}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
