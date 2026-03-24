import React, { useState } from "react";
import { auth } from "../firebase/firebase.config";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { FcGoogle } from "react-icons/fc";
import img from "../assets/undraw_welcome_nk8k (1).svg";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      alert(`Signed In: ${userCredential.user.email}`);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      alert(`Signed in as: ${result.user.email}`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-base-200 text-base-content transition-all px-5 md:px-0">
      
      {/* Left Side */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-10">
        <h1 className="text-5xl font-bold text-primary mb-6 text-center">
          Welcome Back
        </h1>
        <img src={img} alt="Sign In Illustration" className="w-80 md:w-96" />
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 max-w-md bg-base-100 rounded-2xl shadow-lg p-10 border border-base-300">
        <h2 className="text-3xl font-bold text-primary mb-2 text-center">
          Sign In
        </h2>
        <p className="text-center text-base-content/70 mb-8">
          Access your OCR Portal account
        </p>

        <form onSubmit={handleSignIn} className="space-y-5">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="input input-bordered w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-base-content/60"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
            </div>
          </div>

          {/* Sign In Button */}
          <button type="submit" className="btn btn-primary w-full">
            Sign In
          </button>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="btn btn-outline w-full flex items-center justify-center gap-2"
          >
            <FcGoogle size={22} /> Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-base-content/70 mt-6">
          Don’t have an account?{" "}
          <span className="text-primary font-semibold cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
