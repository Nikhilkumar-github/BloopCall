import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";

const SignUpPage = () => {

  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const response = await axiosInstance.post("/auth/signup", signupData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  const handleChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    mutate();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#140c18] p-4">

      <div className="flex w-full max-w-6xl bg-[#1c1320] rounded-xl overflow-hidden shadow-xl border border-purple-500/30">

        {/* LEFT SIDE FORM */}
        <div className="w-full lg:w-1/2 p-8 text-white">

          {/* Logo */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-3xl">🫧</span>
            <span className="text-2xl font-bold text-cyan-400">
              BloopCall
            </span>
          </div>

          <h2 className="text-xl font-semibold mb-1">
            Create an Account
          </h2>

          <p className="text-sm text-gray-400 mb-6">
            Join LangConnect and start your language learning journey.
          </p>

          <form onSubmit={handleSignUp} className="space-y-4">

            {/* FULL NAME */}
            <div>
              <label className="text-sm text-gray-300">Full Name</label>

              <input
                type="text"
                name="fullName"
                value={signupData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-300">Email</label>

              <input
                type="email"
                name="email"
                value={signupData.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-300">Password</label>

              <input
                type="password"
                name="password"
                value={signupData.password}
                onChange={handleChange}
                placeholder="********"
                className="input input-bordered w-full bg-[#24182a] border-[#3a2742]"
              />

              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 6 characters long
              </p>
            </div>

            {/* TERMS */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                className="checkbox checkbox-sm checkbox-secondary"
              />

              <span>
                I agree to the{" "}
                <span className="text-purple-400">terms of service</span> and{" "}
                <span className="text-purple-400">privacy policy</span>
              </span>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isPending}
              className="btn w-full bg-purple-500 border-none hover:bg-purple-600 text-white font-semibold"
            >
              {isPending ? "Creating..." : "Create Account"}
            </button>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-400 text-sm">{error.message}</p>
            )}

            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-purple-400 hover:underline"
              >
                Sign in
              </Link>
            </p>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-900 to-purple-700 items-center justify-center p-10 text-center text-white">

          <div>

            <img
              src="/Chatting-rafiki.png"
              alt="Language connection"
              className="w-80 mx-auto mb-6"
            />

            <h3 className="text-lg font-semibold mb-2">
              Connect with language partners worldwide
            </h3>

            <p className="text-sm opacity-80">
              Practice conversations, make friends, and improve
              your language skills together.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
};

export default SignUpPage;