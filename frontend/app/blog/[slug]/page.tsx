import Link from "next/link";
import { BOOKING_URL } from "@/app/lib/constants/booking";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowLeft, ArrowRight, Eye, BookOpen, Sparkles, Heart, Share2 } from "lucide-react";
import { sanitizeHtml } from "@/app/lib/sanitize";
import { howToSteps } from "@/app/lib/constants/how-to-steps";

// Fetch blog post by slug
async function getBlogPost(slug: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  const response = await fetch(`${supabaseUrl}/rest/v1/blogs?slug=eq.${slug}&status=eq.published`, {
    headers: {
      'apikey': supabaseAnonKey || '',
      'Authorization': `Bearer ${supabaseAnonKey || ''}`
    },
    cache: 'no-store'
  });
  
  if (!response.ok) {
    return null;
  }
  
  const data = await response.json();
  return data[0] || null;
}

// Fetch a few related guides for internal linking
async function getRelatedPosts(currentSlug: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const response = await fetch(`${supabaseUrl}/rest/v1/blogs?select=slug,title,excerpt&status=eq.published&order=published_at.desc&limit=8`, {
    headers: {
      'apikey': supabaseAnonKey || '',
      'Authorization': `Bearer ${supabaseAnonKey || ''}`
    },
    cache: 'no-store'
  });

  if (!response.ok) return [];
  const data = await response.json();
  return data.filter((post: { slug: string }) => post.slug !== currentSlug).slice(0, 3);
}

// Update view count
async function incrementViewCount(id: string, currentViews: number = 0) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  await fetch(`${supabaseUrl}/rest/v1/blogs?id=eq.${id}`, {
    method: 'PATCH',
    headers: {
      'apikey': supabaseAnonKey || '',
      'Authorization': `Bearer ${supabaseAnonKey || ''}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      views: currentViews + 1
    })
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };
  const postImage = post.image_url || post.featured_image || "/images/hero/hero-1.jpg";
  return {
    title: post.title,
    description: post.excerpt || `Read about ${post.title} at New Vision Dental Clinic.`,
    openGraph: {
      title: `${post.title} | New Vision Dental Clinic`,
      description: post.excerpt || `Read about ${post.title}.`,
      type: "article",
      publishedTime: post.published_at,
      images: [{ url: postImage }],
    },
    alternates: {
      canonical: `https://www.newvisiondentalclinic.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  
  if (!post) {
    notFound();
  }
  
  await incrementViewCount(post.id, post.views || 0);

  const relatedPosts = await getRelatedPosts(slug);

  const postImage = post.image_url || post.featured_image || "/images/hero/hero-1.jpg";
  const postImageUrl = postImage.startsWith("http") ? postImage : `https://www.newvisiondentalclinic.com${postImage}`;

  // FAQs written with class="faq-q" / class="faq-a" become FAQPage schema automatically.
  const faqMatches = Array.from(
    (post.content || "").matchAll(/<h3 class="faq-q">([\s\S]*?)<\/h3>\s*<p class="faq-a">([\s\S]*?)<\/p>/g)
  ) as RegExpMatchArray[];
  const faqPairs = faqMatches.map((match) => ({
    question: match[1].replace(/<[^>]+>/g, "").replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim(),
    answer: match[2].replace(/<[^>]+>/g, "").replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim(),
  }));

  const faqSchema = faqPairs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `https://www.newvisiondentalclinic.com/blog/${slug}#faq`,
    "mainEntity": faqPairs.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": { "@type": "Answer", "text": answer }
    }))
  } : null;

  const authorName = post.author || "Dr. Felix Govina";
  const authorIsClinic = !/^dr\./i.test(authorName);
  const authorSchema = authorIsClinic
    ? {
        "@type": "Organization",
        "name": "New Vision Dental Clinic",
        "url": "https://www.newvisiondentalclinic.com/about"
      }
    : {
        "@type": "Person",
        "name": authorName,
        "jobTitle": authorName.includes("Felix Govina") ? "Lead Dental Surgeon, BDS, MPH, MSc" : "Dental Surgeon",
        "url": "https://www.newvisiondentalclinic.com/about"
      };

  const howTo = howToSteps[slug] ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `https://www.newvisiondentalclinic.com/blog/${slug}#howto`,
    "name": howToSteps[slug].name,
    "description": howToSteps[slug].description,
    "step": howToSteps[slug].steps.map((text, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": `Step ${index + 1}`,
      "text": text
    }))
  } : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://www.newvisiondentalclinic.com/blog/${slug}#article`,
    "headline": post.title,
    "description": post.excerpt || post.title,
    "image": [postImageUrl],
    "datePublished": post.published_at || new Date().toISOString(),
    "dateModified": post.updated_at || post.published_at || new Date().toISOString(),
    "author": authorSchema,
    "reviewedBy": {
      "@type": "Person",
      "name": "Dr. Felix Govina",
      "jobTitle": "Lead Dental Surgeon, BDS, MPH, MSc",
      "url": "https://www.newvisiondentalclinic.com/about"
    },
    "publisher": {
      "@id": "https://www.newvisiondentalclinic.com/#organization"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.newvisiondentalclinic.com/blog/${slug}`
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.newvisiondentalclinic.com" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.newvisiondentalclinic.com/blog" },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://www.newvisiondentalclinic.com/blog/${slug}` }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {howTo && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }}
        />
      )}
      <main className="min-h-screen bg-[#F2F4F8] pt-[72px] md:pt-20 overflow-x-hidden">

      {/* Hero Section — blue gradient */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A4FAD] via-[#0D2A60] to-[#00C8E8]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8B830]/30 to-transparent" />
        <div className="absolute top-10 right-[20%] w-64 h-64 bg-[#E8B830]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 left-[15%] w-48 h-48 bg-[#E8B830]/6 rounded-full blur-[100px]" />

        <div className="relative w-full px-4 sm:px-6 lg:px-12 py-12 md:py-16">
          {/* Back link */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-[#E8B830] text-sm font-medium mb-6 transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag: string) => (
                <span key={tag} className="text-[11px] px-3 py-1 bg-white/10 text-white/80 rounded-full border border-white/10 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-[#E8B830]" />
              </div>
              <span>{post.author || 'Admin'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#E8B830]/60" />
              <span>{new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            {post.read_time && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E8B830]/60" />
                <span>{post.read_time}</span>
              </div>
            )}
            {post.views > 0 && (
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#E8B830]/60" />
                <span>{post.views} views</span>
              </div>
            )}
          </div>
          <p className="mt-4 text-xs text-white/50">
            Medically reviewed by Dr. Felix Govina, BDS, MPH, MSc — Lead Dental Surgeon · Updated {new Date(post.updated_at || post.published_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </section>

      {/* Featured Image — full width */}
      {post.featured_image && (
        <section className="w-full px-4 sm:px-6 lg:px-12 -mt-1">
          <div className="relative h-[300px] md:h-[450px] lg:h-[500px] w-full rounded-b-2xl md:rounded-b-3xl overflow-hidden shadow-2xl shadow-black/10">
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
              unoptimized={post.featured_image.includes('cloudinary')}
            />
          </div>
        </section>
      )}

      {/* Article Content — full width */}
      <section className="w-full py-12 md:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-4 gap-12">

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div 
                className="prose prose-lg max-w-none prose-headings:text-[#1A4FAD] prose-a:text-[#1A4FAD] prose-a:no-underline hover:prose-a:text-[#E8B830] prose-strong:text-[#1A4FAD] prose-img:rounded-xl prose-img:shadow-lg"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
              />

              {/* Share Section */}
              <div className="mt-12 pt-8 border-t border-[#E8B830]/15">
                <h3 className="text-lg font-bold text-[#1A4FAD] mb-4">Share this article</h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://www.newvisiondentalclinic.com/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#E8B830]/15 text-[#1A4FAD] rounded-full text-sm font-medium hover:bg-[#E8B830]/10 hover:border-[#E8B830]/30 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    Twitter
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://www.newvisiondentalclinic.com/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#E8B830]/15 text-[#1A4FAD] rounded-full text-sm font-medium hover:bg-[#E8B830]/10 hover:border-[#E8B830]/30 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    Facebook
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`https://www.newvisiondentalclinic.com/blog/${post.slug}`)}&title=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#E8B830]/15 text-[#1A4FAD] rounded-full text-sm font-medium hover:bg-[#E8B830]/10 hover:border-[#E8B830]/30 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="mt-10 pt-8 border-t border-[#E8B830]/15">
                  <h3 className="text-lg font-bold text-[#1A4FAD] mb-4">Related guides</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {relatedPosts.map((related: { slug: string; title: string; excerpt?: string }) => (
                      <Link
                        key={related.slug}
                        href={`/blog/${related.slug}`}
                        className="group block bg-white rounded-xl border border-[#E8B830]/15 p-4 hover:border-[#E8B830]/40 hover:shadow-md transition-all"
                      >
                        <span className="line-clamp-2 text-sm font-semibold text-[#1A4FAD] group-hover:text-[#E8B830] transition-colors">
                          {related.title}
                        </span>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs text-gray-500">
                          Read guide <ArrowRight className="w-3 h-3" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 pt-8 border-t border-[#E8B830]/15">
                <h3 className="text-lg font-bold text-[#1A4FAD] mb-4">2026 cost guides</h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm text-[#1A4FAD]">
                  {[
                    ["/blog/how-much-do-braces-cost-ghana", "Braces cost in Ghana"],
                    ["/blog/dental-clinic-price-list-ghana-2026", "Full dental price list"],
                    ["/blog/how-much-does-teeth-whitening-cost-ghana", "Teeth whitening cost"],
                    ["/blog/how-much-do-veneers-cost-ghana", "Veneers cost"],
                    ["/blog/tooth-extraction-cost-ghana", "Tooth extraction cost"],
                    ["/blog/how-much-do-dental-implants-cost-ghana", "Dental implant cost"]
                  ].map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex items-center gap-1 hover:text-[#E8B830] transition-colors">
                        <ArrowRight className="w-3 h-3 shrink-0" /> {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick Info Card */}
                <div className="bg-gray-50 rounded-2xl border border-[#E8B830]/15 p-6">
                  <h3 className="text-sm font-bold text-[#1A4FAD] uppercase tracking-wider mb-4">Article Info</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Author</span>
                      <span className="text-[#1A4FAD] text-sm font-semibold">{post.author || 'New Vision Dental Clinic'}</span>
                    </div>
                    <div className="h-px bg-gray-200" />
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Read Time</span>
                      <span className="text-[#1A4FAD] text-sm font-semibold">{post.read_time || '5 min'}</span>
                    </div>
                    <div className="h-px bg-gray-200" />
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Published</span>
                      <span className="text-[#1A4FAD] text-sm font-semibold">{new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>
                </div>

                {/* CTA Card */}
                <div className="bg-gradient-to-br from-[#1A4FAD] to-[#1A4FAD] rounded-2xl p-6 border border-[#E8B830]/15">
                  <Sparkles className="w-8 h-8 text-[#E8B830] mb-3" />
                  <h3 className="text-white font-bold mb-2">Need Dental Advice?</h3>
                  <p className="text-white/60 text-sm mb-4">Book a consultation with our expert dentists today.</p>
                  <Link href={BOOKING_URL} className="inline-flex items-center gap-2 px-5 py-3 bg-[#E8B830] text-[#1a0a10] rounded-full text-sm font-semibold hover:bg-[#E8B830] transition-colors">
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="bg-gray-50 rounded-2xl border border-[#E8B830]/15 p-6">
                    <h3 className="text-sm font-bold text-[#1A4FAD] uppercase tracking-wider mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag: string) => (
                        <span key={tag} className="text-xs px-3 py-1.5 bg-[#E8B830]/8 text-[#1A4FAD] rounded-full border border-[#E8B830]/10 font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A4FAD] via-[#0D2A60] to-[#00C8E8]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8B830]/30 to-transparent" />
        <div className="absolute top-10 left-[20%] w-48 h-48 bg-[#E8B830]/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-[25%] w-64 h-64 bg-[#E8B830]/6 rounded-full blur-[120px]" />

        <div className="relative w-full px-4 sm:px-6 lg:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
              Enjoyed This Article?
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              Discover more dental health tips and insights on our blog, or book a consultation to put your knowledge into action.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold btn-golden-shine shadow-lg shadow-[#E8B830]/25 hover:shadow-xl hover:shadow-[#E8B830]/40 transition-all duration-300 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  More Articles
                </span>
              </Link>
              <Link href={BOOKING_URL} className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300">
                <Calendar className="w-5 h-5" />
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
    </>
  );
}
