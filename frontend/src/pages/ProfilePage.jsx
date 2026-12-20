import { useState } from 'react';
import Field from '../components/Field';
import FormError from '../components/FormError';
import { useAuth } from '../context/AuthContext';
import { changePassword } from '../lib/api';
import { useSubmit } from '../lib/useSubmit';

export default function ProfilePage() {
  return (
    <>
      <h1 className="title-xl mb-5">Profile</h1>
      <div className="profile-forms">
        <DetailsForm />
        <PasswordForm />
      </div>
    </>
  );
}

function DetailsForm() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);

  const { handleSubmit, error, busy } = useSubmit(async ({ name }) => {
    setSaved(false);
    await updateProfile({ name });
    setSaved(true);
  });

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="title-sm mb-4">Your details</h2>
      <Field className="mb-4" id="profile-name" label="Full name" name="name" autoComplete="name" required minLength={2} maxLength={100} defaultValue={user.name} />
      <Field className="mb-4" id="profile-email" label="Email address (can't be changed)" type="email" value={user.email} readOnly />
      <FormError message={error} />
      {saved && <div className="notice mb-4" role="status">Your name is saved.</div>}
      <button type="submit" className="button" disabled={busy}>Save name</button>
    </form>
  );
}

function PasswordForm() {
  const { withToken } = useAuth();
  const [saved, setSaved] = useState(false);

  const { handleSubmit, error, busy } = useSubmit(async (passwords, form) => {
    setSaved(false);
    await withToken((token) => changePassword(passwords, token));
    form.reset();
    setSaved(true);
  });

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="title-sm mb-4">Change password</h2>
      <Field className="mb-4" id="current-password" label="Current password" name="currentPassword" type="password" autoComplete="current-password" required maxLength={128} />
      <Field className="mb-1" id="new-password" label="New password" name="newPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
      <div className="form-text mb-4">
        At least 8 characters. Your other devices will be logged out.
      </div>
      <FormError message={error} />
      {saved && <div className="notice mb-4" role="status">Your password is changed.</div>}
      <button type="submit" className="button" disabled={busy}>Change password</button>
    </form>
  );
}
