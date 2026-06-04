import { useSession, signIn, signOut } from "next-auth/react";

export default function LoginComponent() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="text-center space-y-6">
        
        <div className="bg-green-100 text-green-700 p-4 rounded-xl">
          <h2 className="font-bold text-lg">You are logged in</h2>
          <p className="text-sm break-all">
            Signed in as: {session.user.email}
          </p>
        </div>

        <button
          onClick={() => signOut()}
          className="
            w-full
            bg-red-500
            hover:bg-red-600
            text-white
            font-semibold
            py-3
            rounded-xl
            transition
            duration-300
            hover:scale-105
          "
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="text-center space-y-6">

      <div className="bg-gray-100 p-6 rounded-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome Back
        </h2>

        <p className="text-gray-500">
          Sign in to continue shopping
        </p>
      </div>

      <button
        onClick={() => signIn("google")}
        className="
          w-full
          bg-gradient-to-r
          from-blue-600
          to-purple-600
          hover:from-blue-700
          hover:to-purple-700
          text-white
          font-semibold
          py-3
          rounded-xl
          transition
          duration-300
          hover:scale-105
          shadow-lg
        "
      >
        Sign in with Google
      </button>

      <p className="text-xs text-gray-400">
        Secure login powered by NextAuth
      </p>

    </div>
  );
}