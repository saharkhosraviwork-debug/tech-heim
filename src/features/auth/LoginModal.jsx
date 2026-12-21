"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { Mail, LockKeyhole, UserRound, Eye, EyeOff } from "lucide-react";

import Modal from "@/components/ui/Modal";
import ResultModal from "./ResultModal";
import useAuthStore from "@/stores/auth_store";

export default function LoginModal({ isOpen, onClose }) {
  const login = useAuthStore((state) => state.login);

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState("success");

  const loginForm = useForm();
  const registerForm = useForm();

  // ورود کاربر
  function handleLogin(data) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const currentUser = users.find(
      (user) =>
        user.email === data.email.trim().toLowerCase() &&
        user.password === data.password,
    );

    // اطلاعات ورود اشتباه است
    if (!currentUser) {
      loginForm.setError("root", {
        type: "manual",
        message: "Email or password is incorrect.",
      });

      return;
    }

    // ورود موفق
    login({
      fullName: currentUser.fullName,
      email: currentUser.email,
    });

    setResultType("success");
    setShowResult(true);
    onClose();
  }

  // ثبت نام کاربر
  function handleRegister(data) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === data.registerEmail.trim().toLowerCase(),
    );

    // ایمیل قبلاً ثبت شده است
    if (existingUser) {
      registerForm.setError("registerEmail", {
        type: "manual",
        message: "This email is already registered.",
      });

      return;
    }

    // ساخت کاربر جدید
    const newUser = {
      fullName: data.fullName.trim(),
      email: data.registerEmail.trim().toLowerCase(),
      password: data.registerPassword,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    setResultType("success");
    setShowResult(true);
    onClose();
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="w-full px-5 lg:px-8">
          {/* تب های ورود و ثبت نام */}
          <div className="flex border-b border-gray-300">
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={`w-1/2 cursor-pointer border-b-2 pb-2 text-[13px] lg:text-[16px] ${
                activeTab === "login"
                  ? "border-hover text-hover"
                  : "border-transparent text-gray-400"
              }`}
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`w-1/2 cursor-pointer border-b-2 pb-2 text-[13px] lg:text-[16px] ${
                activeTab === "register"
                  ? "border-hover text-hover"
                  : "border-transparent text-gray-400"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* فرم ورود */}
          {activeTab === "login" ? (
            <div className="pt-6">
              <h2 className="mb-6 text-center text-[20px] font-semibold text-black lg:text-[26px]">
                Log in to Tech Heim
              </h2>

              <form
                onSubmit={loginForm.handleSubmit(handleLogin)}
                className="space-y-3"
              >
                {/* ایمیل */}
                <div>
                  <div className="flex items-center gap-3 rounded-[8px] border border-gray-300 px-2">
                    <Mail size={20} className="text-gray-400" />

                    <input
                      type="email"
                      placeholder="E-mail"
                      {...loginForm.register("email", {
                        required: "Email is required.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email.",
                        },
                      })}
                      className="w-full py-2 text-[16px] outline-none"
                    />
                  </div>

                  {loginForm.formState.errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                {/* رمز عبور */}
                <div>
                  <div className="flex items-center gap-3 rounded-[8px] border border-gray-300 px-3">
                    <LockKeyhole size={20} className="text-gray-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      {...loginForm.register("password", {
                        required: "Password is required.",
                      })}
                      className="w-full py-2 text-[16px] outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <Eye size={20} className="text-gray-400" />
                      ) : (
                        <EyeOff size={20} className="text-gray-400" />
                      )}
                    </button>
                  </div>

                  {loginForm.formState.errors.password && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                {/* خطای ورود */}
                {loginForm.formState.errors.root && (
                  <p className="text-[12px] text-red-600">
                    {loginForm.formState.errors.root.message}
                  </p>
                )}

                <div className="text-right">
                  <button
                    type="button"
                    className="cursor-pointer text-[12px] text-hover"
                  >
                    Forgot Password?
                  </button>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-[14px] text-gray-500">
                  <input type="checkbox" />
                  Keep me logged in
                </label>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-[8px] bg-hover py-2 text-[16px] text-white hover:bg-hover"
                >
                  Log In
                </button>
              </form>

              <SocialButtons />

              <p className="mt-6 text-center text-[12px] text-gray-400">
                Don't have an account?
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className="ml-2 text-blue-600"
                >
                  Sign up
                </button>
              </p>
            </div>
          ) : (
            /* فرم ثبت نام */
            <div className="pt-6">
              <h2 className="mb-6 text-center text-[26px] font-semibold text-black">
                Create your account
              </h2>

              <form
                onSubmit={registerForm.handleSubmit(handleRegister)}
                className="space-y-3"
              >
                {/* نام کامل */}
                <div>
                  <div className="flex items-center gap-3 rounded-[8px] border border-gray-300 px-3">
                    <UserRound size={18} className="text-gray-400" />

                    <input
                      type="text"
                      placeholder="Full Name"
                      {...registerForm.register("fullName", {
                        required: "Full name is required.",
                        validate: (value) =>
                          value.trim() !== "" || "Full name cannot be empty.",
                      })}
                      className="w-full py-2 text-[14px] outline-none"
                    />
                  </div>

                  {registerForm.formState.errors.fullName && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {registerForm.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* ایمیل */}
                <div>
                  <div className="flex items-center gap-3 rounded-[8px] border border-gray-300 px-3">
                    <Mail size={18} className="text-gray-400" />

                    <input
                      type="email"
                      placeholder="E-mail"
                      {...registerForm.register("registerEmail", {
                        required: "Email is required.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email.",
                        },
                      })}
                      className="w-full py-2 text-[14px] outline-none"
                    />
                  </div>

                  {registerForm.formState.errors.registerEmail && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {registerForm.formState.errors.registerEmail.message}
                    </p>
                  )}
                </div>

                {/* رمز عبور */}
                <div>
                  <div className="flex items-center gap-3 rounded-[8px] border border-gray-300 px-3">
                    <LockKeyhole size={18} className="text-gray-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      {...registerForm.register("registerPassword", {
                        required: "Password is required.",
                        minLength: {
                          value: 8,
                          message: "Password must be at least 8 characters.",
                        },
                      })}
                      className="w-full py-2 text-[14px] outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <Eye size={18} className="text-gray-400" />
                      ) : (
                        <EyeOff size={18} className="text-gray-400" />
                      )}
                    </button>
                  </div>

                  {registerForm.formState.errors.registerPassword && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {registerForm.formState.errors.registerPassword.message}
                    </p>
                  )}
                </div>

                {/* قوانین و مقررات */}
                <div>
                  <label className="flex items-center gap-2 text-[12px] text-gray-500">
                    <input
                      type="checkbox"
                      {...registerForm.register("termsAccepted", {
                        required: "You must accept the terms.",
                      })}
                    />

                    <span>
                      I agree to all
                      <a href="#" className="ml-1 text-hover underline">
                        Terms & Conditions
                      </a>
                    </span>
                  </label>

                  {registerForm.formState.errors.termsAccepted && (
                    <p className="mt-1 text-[12px] text-red-600">
                      {registerForm.formState.errors.termsAccepted.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-[8px] bg-hover py-2 text-[14px] text-white"
                >
                  Create Account
                </button>
              </form>

              <SocialButtons />

              <p className="mt-6 text-center text-[12px] text-gray-400">
                Already have an account?
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="ml-2 cursor-pointer text-blue-600"
                >
                  Sign in
                </button>
              </p>
            </div>
          )}
        </div>
      </Modal>

      {/* پیام نتیجه ورود یا ثبت نام */}
      <ResultModal
        isOpen={showResult}
        onClose={() => setShowResult(false)}
        type={resultType}
      />
    </>
  );
}

// دکمه های ورود با شبکه های اجتماعی
function SocialButtons() {
  return (
    <div className="mt-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />

        <span className="text-[12px] text-gray-500">Or continue with</span>

        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-hover py-1 text-[14px] text-hover"
        >
          <span className="text-[18px] font-bold">G</span>
          Google
        </button>

        <button
          type="button"
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-blue-500 py-2 text-[14px] text-hover"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-hover font-bold text-white">
            f
          </span>
          Facebook
        </button>
      </div>
    </div>
  );
}
