import { useState } from "react";
import InputField from "./InputField";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div
            className="w-screen h-screen flex items-center justify-center"
            style={{
                background: "linear-gradient(to bottom right, #A86E50A3, #508AA8A3)" // 64% opacity
            }}
        >
            <div
                className="flex gap-12 rounded-lg shadow-lg"
                style={{
                    width: "978px",
                    height: "623px",
                    padding: "64px 56px",
                    background: "linear-gradient(to bottom right, #508AA8, #A86E50)", // reversed gradient, 100% opacity
                    boxShadow: "-16px 16px 8px rgba(0,0,0,0.25)"
                }}
            >
                {/* Left Side (Form) */}
                <div className="flex flex-col flex-1">
                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-[48px] font-bold font-[Montserrat] text-[#f0f0f0]">
                            Log In
                        </h1>
                        <p className="text-[16px] font-[Lato] text-[#f0f0f0] mt-1">
                            Welcome back! Please enter your details to login.
                        </p>
                    </div>

                    {/* Inputs */}
                    <div className="flex flex-col gap-6">
                        <InputField
                            label="Email"
                            type="email"
                            placeholder="abc@example.com"
                            icon={
                                <img
                                    src="/assets/icons/login-mail.svg"
                                    alt="Email"
                                    className="w-5 h-5"
                                />
                            }
                        />

                        <InputField
                            label="Password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            icon={
                                <img
                                    src={showPassword ? "/assets/icons/login-eye-closed.svg" : "/assets/icons/login-eye.svg"}
                                    alt="Show/Hide Password"
                                    className="w-5 h-5 cursor-pointer"
                                    onClick={() => setShowPassword(!showPassword)}
                                />
                            }
                        />

                    </div>

                    {/* Forgot Password */}
                    <a
                        href="#"
                        className="text-[11px] font-[Poppins] text-[#06B0C3] mt-4"
                    >
                        forgot password ?
                    </a>

                    {/* Button */}
                    <button
                        className="mt-4 bg-[#673AB7] text-[#f0f0f0] font-poppins font-semibold text-[24px] rounded-md w-full h-[52px]
             hover:bg-[#5e34b0] hover:shadow-lg transition-all duration-200"
                    >
                        Log In
                    </button>

                </div>

                {/* Right Side (Image) */}
                <div className="flex justify-center items-center">
                    <img
                        src="/assets/images/library.jpg" // put your image inside /public/assets/
                        alt="Library"
                        style={{
                            width: "394px",
                            height: "495px",
                            borderRadius: "16px"
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
