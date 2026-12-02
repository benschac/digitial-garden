import { Tweet } from "react-tweet";

// https://x.com/benschac/status/2124952137583239171?a=8n7cpB2McCI8EVftEow&s=20
const tweetId = "2124952137583239171";
const tweetUrl = `https://x.com/benschac/status/${tweetId}`;

const TweetUnavailable = () => (
  <p className="my-4 text-sm text-[var(--blog-supporting-text)]">
    This post couldn’t load here. You can still read it on X below.
  </p>
);

export const ShortPosts = () => (
  <section aria-labelledby="short-posts-heading" className="min-w-0">
    <h2 id="short-posts-heading" className="m-0 text-xl font-medium">
      Short posts
    </h2>
    <div data-theme="light" data-prose-exclude>
      <Tweet
        id={tweetId}
        fetchOptions={{ next: { revalidate: 3600 } }}
        components={{ TweetNotFound: TweetUnavailable }}
      />
    </div>
    <a
      href={tweetUrl}
      className="text-sm underline underline-offset-4 hover:text-[var(--blog-accent)]"
    >
      Read this post on X
    </a>
  </section>
);
