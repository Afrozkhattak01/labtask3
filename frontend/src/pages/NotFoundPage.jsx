import { Link } from 'react-router';
import SplitPage from '../components/SplitPage';

export default function NotFoundPage() {
  return (
    <SplitPage title="Page not found">
      <p className="mb-4">This page doesn't exist, or the product is no longer sold.</p>
      <Link to="/" className="button">Back to the store</Link>
    </SplitPage>
  );
}
