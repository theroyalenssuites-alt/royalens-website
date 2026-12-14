"use client";

import { useState, useEffect } from "react";
import { Calendar, ArrowRight, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
}

function getDailyPosts(): BlogPost[] {
  const today = new Date();
  const fmt = (offsetDays: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() - offsetDays);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return [
    {
      id: 1,
      title: "Why Corporate Teams Prefer Serviced Apartments Over Hotels in Sector 51, Gurugram",
      category: "Corporate Stays",
      date: fmt(0),
      readTime: "3 min read",
      excerpt:
        "Discover how separate living rooms, modular kitchens, and consolidated GST billing make extended business stays more productive and cost-effective.",
      content:
        "For consulting, IT, and project teams visiting Gurugram for 30 days or more, traditional hotel rooms often feel cramped. Serviced apartments at Plot 152, Sector 51 offer dedicated work desks, high-speed fiber Wi-Fi, and full kitchens—helping executives maintain their daily routine while giving HR teams predictable monthly GST invoicing.",
      image: "/images/royalens/royalens-7.png",
    },
    {
      id: 2,
      title: "Staying Near Artemis Hospital & Mall Fifty One: A Guide for Visiting Executives",
      category: "Location & Connectivity",
      date: fmt(1),
      readTime: "4 min read",
      excerpt:
        "Explore the connectivity advantages of Sector 51—minutes from Golf Course Extension Road, Sohna Road, and HUDA City Centre Metro.",
      content:
        "Location is one of the biggest productivity drivers during a business trip. Situated next to Mall Fifty One and close to Artemis Hospital, The Royalens Suites provides quick access to major corporate corridors including Cyber City, Sohna Road, and Golf Course Extension Road.",
      image: "/images/royalens/royalens-3.png",
    },
    {
      id: 3,
      title: "How HR & Relocation Teams Streamline Employee Onboarding with Monthly Suite Contracts",
      category: "HR & Relocation",
      date: fmt(2),
      readTime: "3 min read",
      excerpt:
        "Zero brokerage, 1-month security deposit, and 24x7 front-desk support—how B2B corporate housing simplifies employee relocations.",
      content:
        "Relocating new hires or leadership to Gurugram requires dependable temporary housing. With standardized 30-day minimum contracts, daily housekeeping, and 100% power backup, companies can onboard employees smoothly without dealing with residential brokers.",
      image: "/images/royalens/royalens-2.png",
    },
  ];
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(getDailyPosts());
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("royalens_cms_posts");
      if (raw) {
        const cmsPosts = JSON.parse(raw).filter((p: { status: string }) => p.status === "published");
        if (cmsPosts.length > 0) {
          setPosts(
            cmsPosts.map((p: { id: string; title: string; category: string; updatedAt: string; content: string; featuredImage: string; featuredAlt?: string; metaDescription?: string }, idx: number) => ({
              id: idx + 1,
              title: p.title,
              category: p.category,
              date: new Date(p.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
              readTime: "3 min read",
              excerpt: p.metaDescription || p.content.slice(0, 140) + (p.content.length > 140 ? "..." : ""),
              content: p.content,
              image: p.featuredImage || "/images/royalens/royalens-7.png",
              imageAlt: p.featuredAlt || p.title,
            }))
          );
        }
      }
    } catch {}
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Daily Corporate Insights
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] underline decoration-[#A8653E] decoration-2 underline-offset-8 sm:text-5xl">
          The Royalens Blog
        </h1>
        <p className="mt-4 text-base text-[#3D3833]">
          Daily updates on corporate housing, Gurugram connectivity, and executive stay best practices.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.id} delay={i * 0.06}>
            <article className="flex h-full flex-col overflow-hidden rounded-sm border border-[#1C1A17]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A8653E]/60 hover:shadow-md">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#1C1A17]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs text-[#A8653E] font-semibold">
                  <span>{post.category}</span>
                  <span className="inline-flex items-center gap-1 text-gray-500 font-normal">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                </div>
                <h2 className="mt-2.5 font-serif text-xl font-semibold text-[#1C1A17] leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3D3833] flex-1">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1A17] hover:text-[#A8653E]"
                >
                  Read Article <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-sm bg-white p-6 sm:p-8 shadow-xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A8653E]">
              {activePost.category} • {activePost.date}
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#1C1A17]">
              {activePost.title}
            </h2>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="mt-4 w-full h-56 object-cover rounded-sm"
            />
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#3D3833]">
              {activePost.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
