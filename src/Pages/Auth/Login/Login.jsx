
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff,} from "lucide-react";
import Navbars from "../../../components/Navbar/Navbars";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div>
      <Navbars />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">

          {/* Login Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg mt-20">

            <div className="text-center mb-8">
              <h2 className=" text-xl md:text-2xl font-bold text-[#102a56] font-sub-heading-font">
                Welcome Back!
              </h2>
              <p className="text-gray-500 mt-2 text-xs md:text-sm font-regular-font">
                Login to access your Talent45 account.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2 text-gray-700 font-sub-heading-font">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 placeholder:font-regular-font outline-none focus:border-[#feb908] focus:ring-1 focus:ring-[#feb908]"
                />
              </div>

              {/* Password */}
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2 text-gray-700 font-sub-heading-font">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 placeholder:font-regular-font outline-none focus:border-[#feb908] focus:ring-1 focus:ring-[#feb908]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember and Forgot Password */}
              <div className="flex justify-between items-center mb-6 text-sm">
                <label className="flex items-center gap-2 text-gray-600 font-sub-heading-font">
                  <input type="checkbox" className="accent-[#feb908]" />
                  Remember me
                </label>

                <Link to="/forgot-password" className="text-[#102a56] font-semibold font-regular-font hover:text-[#feb908]">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full bg-[#102a56] text-white py-3 rounded-lg font-semibold font-regular-font hover:bg-[#feb908] hover:text-[#102a56] transition duration-300"
              >
                Login
              </button>

            </form>

            <p className="text-center text-sm text-gray-600 mt-7 font-sub-heading-font">
              Don't have an account?{" "}
              <Link to="/register" className="text-[#102a56] font-bold hover:text-[#feb908]">
                Create Account
              </Link>
            </p>

          </div>

          <p className="text-center text-xs text-gray-400 mt-6 font-regular-font">
            © {new Date().getFullYear()} Talent45. All rights reserved.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
