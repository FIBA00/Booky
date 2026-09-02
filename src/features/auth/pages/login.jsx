import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ! internal imports
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import Field from "../../../components/field.jsx";
import AuthLayout from "./authLayout.jsx";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters."),
  remember: z.boolean().optional(),
});

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });
  async function submit(data) {
    try {
      await signIn(data);
      toast.success("Welcome back to Booky.");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message || "We could not sign you in.");
    }
  }
  return (
    <AuthLayout quote="Come back to the page you left open.">
      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-library">
        Reader sign in
      </p>
      <h1 className="display mt-3 text-5xl">Good to see you.</h1>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        Sign in to continue to your library, rentals, and conversations.
      </p>
      <form onSubmit={handleSubmit(submit)} className="mt-8 space-y-5">
        <Field
          label="Email address"
          icon={Mail}
          register={register}
          name="email"
          error={errors.email}
        />
        <Field
          label="Password"
          icon={LockKeyhole}
          type={show ? "text" : "password"}
          register={register}
          name="password"
          error={errors.password}
        >
          <button
            type="button"
            onClick={() => setShow((state) => !state)}
            className="p-1 text-ink/45"
            aria-label="Show or hide password"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </Field>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-bold text-ink/65">
            <input
              type="checkbox"
              {...register("remember")}
              className="accent-library"
            />
            Remember me
          </label>
          <Link
            className="text-xs font-extrabold text-library"
            to="/forgot-password"
          >
            Forgot password?
          </Link>
        </div>
        <PrimaryButton icon={null} className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in to Booky"}
        </PrimaryButton>
      </form>
      <p className="mt-7 text-center text-sm text-ink/60">
        New here?{" "}
        <Link className="font-extrabold text-library" to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
