import { Link, useLocation, useNavigate } from 'react-router';
import SplitPage from '../components/SplitPage';
import Field from '../components/Field';
import FormError from '../components/FormError';
import { useAuth } from '../context/AuthContext';
import { useSubmit } from '../lib/useSubmit';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  // The page that asked for a login, if there was one.
  const { state } = useLocation();

  const { handleSubmit, error, busy } = useSubmit(async (details) => {
    await signup(details);
    navigate(state?.from ?? '/', { replace: true });
  });

  return (
    <SplitPage title="Create your account">
      <form onSubmit={handleSubmit}>
        <Field className="mb-4" id="signup-name" label="Full name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} />
        <Field className="mb-4" id="signup-email" label="Email address" name="email" type="email" autoComplete="email" required />
        <Field className="mb-1" id="signup-password" label="Password" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
        <div className="form-text mb-4">At least 8 characters.</div>
        <div className="form-check mb-4">
          <input className="form-check-input" type="checkbox" id="signup-terms" required />
          <label className="form-check-label" htmlFor="signup-terms">
            I agree to the terms and privacy policy
          </label>
        </div>
        <FormError message={error} />
        <button type="submit" className="button w-100" disabled={busy}>
          Sign up
        </button>
      </form>
      <p className="mt-4 mb-0">
        Already have an account? <Link to="/login" state={state}>Log in</Link>
      </p>
    </SplitPage>
  );
}
