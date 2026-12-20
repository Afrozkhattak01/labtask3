import { Link, useLocation, useNavigate } from 'react-router';
import SplitPage from '../components/SplitPage';
import Field from '../components/Field';
import FormError from '../components/FormError';
import { useAuth } from '../context/AuthContext';
import { useSubmit } from '../lib/useSubmit';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  // The page that asked for a login, if there was one.
  const { state } = useLocation();

  const { handleSubmit, error, busy } = useSubmit(
    async ({ email, password, remember }) => {
      await login({ email, password }, Boolean(remember));
      navigate(state?.from ?? '/', { replace: true });
    },
  );

  return (
    <SplitPage title="Welcome back">
      <form onSubmit={handleSubmit}>
        <Field className="mb-4" id="login-email" label="Email address" name="email" type="email" autoComplete="email" required />
        <Field className="mb-4" id="login-password" label="Password" name="password" type="password" autoComplete="current-password" required />
        <div className="form-check mb-4">
          <input className="form-check-input" type="checkbox" id="login-remember" name="remember" />
          <label className="form-check-label" htmlFor="login-remember">
            Keep me signed in
          </label>
        </div>
        <FormError message={error} />
        <button type="submit" className="button w-100" disabled={busy}>
          Log in
        </button>
      </form>
      <p className="mt-4 mb-0">
        New here? <Link to="/signup" state={state}>Create an account</Link>
      </p>
    </SplitPage>
  );
}
