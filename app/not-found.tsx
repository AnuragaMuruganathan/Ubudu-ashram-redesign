import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="not-found-mark">ॐ</p>
        <h1>This path leads elsewhere.</h1>
        <p>The page you requested is not part of this ashram journey.</p>
        <Link className="button button-gold" href="/">
          Return home <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
