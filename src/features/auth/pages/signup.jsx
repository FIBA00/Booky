import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ! internal imports
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import Field from "../../../components/field.jsx";
import AuthLayout from "./authLayout.jsx";

const registerSchema = z
  .object({
    name: z.string().min(2, "Share your name."),
    username: z.string().min(3, "Use at least 3 characters."),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirm: z.string(),
    terms: z.boolean().refine(Boolean, "Please accept the terms to continue."),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords do not match.",
    path: ["confirm"],
  });

export default function RegisterPage() {
  const { register: createAccount } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(registerSchema) });

  async function submit(data) {
    try {
      await createAccount(data);
      toast.success("Your Booky desk is ready.");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message || "We could not create your account.");
    }
  }
  return (
    <AuthLayout quote="Your next reading room is already waiting.">
      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-library">
        Create your desk
      </p>
      <h1 className="display mt-3 text-5xl">Begin a good habit.</h1>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        Make a home for every book you find and every conversation that follows.
      </p>
      <form
        onSubmit={handleSubmit(submit)}
        className="mt-8 grid gap-5 sm:grid-cols-2"
      >
        <Field
          label="Your name"
          icon={UserRound}
          register={register}
          name="name"
          error={errors.name}
        />
        <Field
          label="Username"
          icon={UserRound}
          register={register}
          name="username"
          error={errors.username}
        />
        <div className="sm:col-span-2">
          <Field
            label="Email address"
            icon={Mail}
            register={register}
            name="email"
            error={errors.email}
          />
        </div>
        <Field
          label="Password"
          icon={LockKeyhole}
          type="password"
          register={register}
          name="password"
          error={errors.password}
        />
        <Field
          label="Confirm password"
          icon={LockKeyhole}
          type="password"
          register={register}
          name="confirm"
          error={errors.confirm}
        />
        <label className="sm:col-span-2 flex items-start gap-2 text-xs leading-5 text-ink/60">
          <input
            type="checkbox"
            {...register("terms")}
            className="mt-1 accent-library"
          />
          I agree to Booky’s terms and understand that account access is
          governed by the platform’s privacy policy.
        </label>
        {errors.terms && (
          <p className="-mt-4 text-xs font-semibold text-sienna sm:col-span-2">
            {errors.terms.message}
          </p>
        )}
        <PrimaryButton
          icon={null}
          className="sm:col-span-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating your desk…" : "Create Booky account"}
        </PrimaryButton>
      </form>
      <p className="mt-7 text-center text-sm text-ink/60">
        Already reading with us?{" "}
        <Link className="font-extrabold text-library" to="/login">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
