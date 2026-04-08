import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../lib/api";
import { toast } from "react-hot-toast";

const LoginPage = () => {
  const queryClient = useQueryClient();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // ✅ LOGIN MUTATION ADD KIYA
  const { mutate: loginMutation, isPending } = useMutation({
    mutationFn: login,

    onSuccess: () => {
      toast.success("Login successful ✅");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Login failed ❌");
    },
  });

  const handleLogin = (e) => {
    e.preventDefault();

    console.log(loginData); // debug

    if (!loginData.email || !loginData.password) {
      toast.error("Email aur password required hai");
      return;
    }

    loginMutation(loginData); // ✅ ACTUAL LOGIN CALL
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#140c18] p-4">
      <div className="flex w-full max-w-5xl bg-[#1c1320] rounded-xl overflow-hidden shadow-xl border border-purple-500/30">

        {/* LEFT SIDE LOGIN FORM */}
        <div className="w-full lg:w-1/2 p-8 text-white">

          <div className="flex items-center gap-2">
            <span className="text-3xl">🫧</span>
            <span className="text-2xl font-bold text-cyan-400">BloopCall</span>
          </div>

          <h2 className="text-xl font-semibold mb-1">Welcome Back</h2>
          <p className="text-sm text-gray-400 mb-6">
            Sign in to your account to continue your language journey
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* ✅ EMAIL FIX */}
            <div>
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="email"
                placeholder="hello@example.com"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
              />
            </div>

            {/* ✅ PASSWORD FIX */}
            <div>
              <label className="text-sm text-gray-300">Password</label>
              <input
                type="password"
                placeholder="********"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
              />
            </div>

            {/* ✅ BUTTON FIX */}
            <button
              type="submit"
              disabled={isPending}
              className="btn w-full bg-purple-500 border-none hover:bg-purple-600 text-white font-semibold"
            >
              {isPending ? "Signing In..." : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <span className="text-purple-400 cursor-pointer">
                Create one
              </span>
            </p>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-900 to-purple-700 items-center justify-center p-10 text-center text-white">
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
              alt="video call"
              className="w-56 mx-auto mb-6"
            />

            <h3 className="text-lg font-semibold mb-2">
              Connect with language partners worldwide
            </h3>

            <p className="text-sm opacity-80">
              Practice conversations, make friends, and improve your language
              skills together.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;