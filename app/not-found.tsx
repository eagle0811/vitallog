import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
      <div className="text-6xl font-bold text-primary">404</div>
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          ページが見つかりません
        </h2>
        <p className="mt-2 text-sm text-muted">
          お探しのページは存在しないか、移動した可能性があります。
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        <Home className="h-4 w-4" />
        ホームに戻る
      </Link>
    </div>
  );
}
