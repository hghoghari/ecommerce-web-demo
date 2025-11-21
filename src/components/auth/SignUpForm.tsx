import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import { useLoading } from "../ui/loader/LoadingContext";
import { EyeClosedIcon, EyeIcon } from "lucide-react";
import { toast } from "react-toastify";
import { signUp } from "../../service/apis/AuthService";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { isLoading, setLoading } = useLoading();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      password: formData.get("password"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      role: "buyer",
    };

    try {
      setLoading(true);

      const response: any = await signUp(payload);

      if (response.success) {
        toast.success("Registration successful!");
        localStorage.setItem("ecomToken", response.data.token);

        navigate("/dashboard");
      }
      else {
        toast.error(response.message);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar select-none">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white sm:text-title-md">
              Sign Up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Create your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-5">

              <div>
                <Label>First Name *</Label>
                <Input name="firstName" required placeholder="Enter first name" />
              </div>

              <div>
                <Label>Last Name *</Label>
                <Input name="lastName" required placeholder="Enter last name" />
              </div>

              <div>
                <Label>Email *</Label>
                <Input name="email" type="email" required placeholder="Enter email" />
              </div>

              <div>
                <Label>Password *</Label>
                <div className="relative">
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter password"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeIcon className="size-5 text-gray-500" />
                    ) : (
                      <EyeClosedIcon className="size-5 text-gray-500" />
                    )}
                  </span>
                </div>
              </div>

              <div>
                <Label>Phone</Label>
                <Input name="phone" placeholder="Enter phone number" />
              </div>

              <div>
                <Label>Address</Label>
                <Input name="address" placeholder="Enter address" />
              </div>

              <button
                disabled={isLoading}
                className="flex w-full justify-center px-4 py-3 bg-brand-500 text-white rounded-lg"
              >
                {isLoading ? "Signing Up..." : "Sign Up"}
              </button>
            </div>
          </form>

          <div className="mt-5 text-center">
            <p className="text-sm text-gray-700 dark:text-gray-400">
              Already have an account?{" "}
              <Link to="/signin" className="text-brand-500">
                Sign In
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
