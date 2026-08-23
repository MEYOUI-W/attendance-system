import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaUserGraduate } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Login() {
    const [isShow, setIsShow] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                data
            );

            console.log(response.data);
            if (response.data.token) {
                localStorage.setItem(
                    "token",
                    response.data.token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user)
                );

                navigate("/Home" ,{replace: true});
            }

        } catch (error) {
            console.error(error);

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("ไม่สามารถเชื่อมต่อ Server ได้");
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-[400px] h-[380px] bg-white rounded-lg shadow-lg flex flex-col justify-center items-center gap-4"
            >
                {/* Header */}
                <div className="w-[80%] flex justify-between items-center gap-2">
                    <div className="flex gap-2 items-center p-2 bg-white text-gray-500 rounded-lg">
                        <div className="flex p-2 rounded-[4px] shadow bg-white text-sky-500">
                            <FaUserGraduate size={24} />
                        </div>

                        <div>
                            <h1 className="font-bold text-[16px] text-sky-500">
                                TRACK
                            </h1>
                            <p className="text-[10px] text-sky-500">
                                University Check-in
                            </p>
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-sky-500">
                        Login
                    </h1>
                </div>

                {/* Username / Email */}
                <div className="w-[80%]">
                    <input
                        type="text"
                        placeholder="Username | email"
                        className="w-full h-[40px] border border-gray-300 rounded-lg p-2"
                        {...register("identifier", {
                            required: "กรุณากรอก Username หรือ Email",
                        })}
                    />

                    {errors.identifier && (
                        <p className="text-red-500 text-[11px] mt-1">
                            {errors.identifier.message}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div className="w-[80%]">
                    <div className="w-full h-[40px] border border-gray-300 rounded-lg flex justify-between items-center">
                        <input
                            type={isShow ? "text" : "password"}
                            placeholder="Password"
                            className="w-[90%] h-full p-2 rounded-bl-lg rounded-tl-lg "
                            {...register("password", {
                                required: "กรุณากรอกรหัสผ่าน",
                                minLength: {
                                    value: 8,
                                    message: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",
                                },
                            })}
                        />

                        <span
                            onClick={() => setIsShow((prev) => !prev)}
                            className="cursor-pointer px-2 text-gray-300 hover:text-sky-500 transition"
                        >
                            {isShow ? (
                                <FiEye size={18} />
                            ) : (
                                <FiEyeOff size={18} />
                            )}
                        </span>
                    </div>

                    {errors.password && (
                        <p className="text-red-500 text-[11px] mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Forgot Password */}
                <div className="w-[80%] flex justify-end">
                    <span className="text-[12px] text-gray-500 hover:text-sky-500 cursor-pointer">
                        ลืมรหัสผ่านใช่ไหม ?
                    </span>
                </div>

                {/* Sign Up */}
                <div className="w-[80%] flex justify-end">
                    <span className="text-[12px] text-gray-500 hover:text-sky-500 cursor-pointer">
                        คุณยังไม่มีบัญชี ?{" "}
                        <span className="text-sky-500 font-bold">
                            Sign Up
                        </span>
                    </span>
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    className="w-[80%] h-[40px] bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;