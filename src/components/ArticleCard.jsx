import Link from "next/link";

export default function ArticleCard({ date, title, text, href }) {
  return (
    <article>
      <p>{date}</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <Link href={href}>Read more <span aria-hidden="true">›</span></Link>
    </article>
  );
}
