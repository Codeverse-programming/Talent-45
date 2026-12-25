
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, } from "lucide-react";
import Navbars from "../../../components/Navbar/Navbars";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log(formData);
  };

  return (
    <div>
      <Navbars />
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-lg">

        {/* Registration Card */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg mt-20">

          <div className="text-center mb-8">
            <h2 className=" text-xl md:text-2xl font-bold text-[#102a56] font-sub-heading-font">
              Create Your Account
            </h2>

            <p className="text-gray-500 mt-2 text-xs md:text-sm font-regular-font">
              Join Talent45 and discover exciting career opportunities.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2 text-gray-700 font-sub-heading-font">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-300 rounded-lg font-regular-font px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>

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
                className="w-full border border-gray-300 rounded-lg px-4 py-3 font-regular-font outline-none focus:border-[#feb908]"
              />
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2 text-gray-700 font-sub-heading-font">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full border border-gray-300 rounded-lg px-4 font-regular-font py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2 font-sub-heading-font text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  className="w-full border border-gray-300 rounded-lg px-4 font-regular-font py-3 pr-12 outline-none focus:border-[#feb908]"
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

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="block text-sm font-semibold font-sub-heading-font mb-2 text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                minLength={8}
                className="w-full border border-gray-300 rounded-lg px-4 font-regular-font py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            {/* Terms */}
            <div className="mb-6">
              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-[#feb908]"
                />

                <span className=" font-regular-font">
                  I agree to the{" "}
                  <Link to="/terms" className="text-[#102a56] font-semibold">
                    Terms and Conditions
                  </Link>{" "}
                  and Privacy Policy.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#102a56] text-white py-3 rounded-lg font-regular-font font-semibold hover:bg-[#feb908] hover:text-[#102a56] transition duration-300"
            >
              Create Account
            </button>

          </form>

          <p className="text-center text-sm text-gray-600 mt-7 font-sub-heading-font">
            Already have an account?{" "}
            <Link to="/login" className="text-[#102a56] font-bold hover:text-[#feb908]">
              Login
            </Link>
          </p>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Talent45. All rights reserved.
        </p>

      </div>
    </div>
    </div>
  );
}

export default Register;
