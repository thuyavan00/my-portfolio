import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { posts, findPost, rule } from "./blog";

// In-app link: a real <a href> (so it can be opened in a new tab or copied),
// but a plain click is routed client-side via `navigate`.
const NavLink = ({ to, navigate, className, children }) => (
  <a
    href={to}
    className={className}
    onClick={(e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      e.preventDefault();
      navigate(to);
    }}
  >
    {children}
  </a>
);

const Prompt = ({ children }) => (
  <div className="whitespace-pre">
    <span className="term-accent">{"  $ "}</span>
    {children}
  </div>
);

export const BlogList = ({ navigate }) => (
  <div className="leading-relaxed">
    <div>&nbsp;</div>
    <Prompt>ls -lt ~/blog</Prompt>
    <div>&nbsp;</div>
    {posts.length === 0 ? (
      <div className="whitespace-pre term-muted">
        {"  (empty) - no posts yet"}
      </div>
    ) : (
      <div className="space-y-5">
        {posts.map((post) => (
          <div key={post.slug} className="pl-4">
            <div className="flex flex-wrap gap-x-4">
              <span className="term-meta">{post.date}</span>
              <NavLink
                to={`/blog/${post.slug}`}
                navigate={navigate}
                className="term-link term-heading"
              >
                {post.title}
              </NavLink>
              {post.draft && <span className="term-muted">[draft]</span>}
            </div>
            {post.description && (
              <div className="pl-4 sm:pl-[calc(10ch+1rem)]">
                {post.description}
              </div>
            )}
            {post.tags.length > 0 && (
              <div className="pl-4 sm:pl-[calc(10ch+1rem)] term-label">
                {post.tags.map((t) => `#${t}`).join("  ")}
              </div>
            )}
          </div>
        ))}
      </div>
    )}
    <div>&nbsp;</div>
  </div>
);

export const BlogPost = ({ slug, navigate }) => {
  const post = findPost(slug);
  const back = (
    <NavLink to="/blog" navigate={navigate} className="term-link">
      {"← cd ~/blog"}
    </NavLink>
  );

  if (!post) {
    return (
      <div className="leading-relaxed">
        <div>&nbsp;</div>
        <Prompt>cat ~/blog/{slug}.md</Prompt>
        <div className="whitespace-pre term-meta">
          {`  cat: ~/blog/${slug}.md: No such file or directory`}
        </div>
        <div>&nbsp;</div>
        <div className="pl-4">{back}</div>
      </div>
    );
  }

  return (
    <article className="leading-relaxed">
      <div>&nbsp;</div>
      <Prompt>cat ~/blog/{post.slug}.md</Prompt>
      <div>&nbsp;</div>
      <div className="pl-4">
        <h1 className="term-heading text-lg">{post.title}</h1>
        <div className="term-meta">
          {[post.date, post.tags.map((t) => `#${t}`).join(" ")]
            .filter(Boolean)
            .join(" | ")}
          {post.draft && <span className="term-muted"> [draft]</span>}
        </div>
      </div>
      <div className="whitespace-pre term-rule overflow-hidden">{rule}</div>
      <div className="term-prose pl-4 max-w-3xl">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // Links inside posts open externally; same-site paths stay in-app.
            a: ({ href = "", children }) =>
              href.startsWith("/") ? (
                <NavLink to={href} navigate={navigate} className="term-link">
                  {children}
                </NavLink>
              ) : (
                <a
                  href={href}
                  className="term-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              ),
          }}
        >
          {post.body}
        </ReactMarkdown>
      </div>
      <div className="whitespace-pre term-rule overflow-hidden">{rule}</div>
      <div className="pl-4">{back}</div>
      <div>&nbsp;</div>
    </article>
  );
};
