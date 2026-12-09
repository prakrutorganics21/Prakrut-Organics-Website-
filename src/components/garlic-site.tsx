import { PackagingFinder } from "./packaging-finder";
import prakrutLogo from "@/assets/prakrut-logo-transparent.webp";
import garlicSectionArt from "@/assets/garlic-section-background.webp";
import { GarlicJourneyHero } from "./garlic-journey/GarlicJourneyHero";
import { GarlicSeparation, journeySteps } from "./garlic-separation";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useMatchRoute, useSearch } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { business, whatsappUrl } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  blogPosts,
  editorialPages,
  galleryItems,
  headerNavItems,
  productCatalog,
  industries,
  faqs,
  sitePhotos,
  qualityDocuments,
} from "@/lib/garlic-content";

const { clovesPhoto, wholesalePhoto } = sitePhotos;

type EditorialPageData = (typeof editorialPages)[keyof typeof editorialPages];
type Product = (typeof productCatalog)[number];
type Article = (typeof blogPosts)[number];

function SiteLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      to="/"
      className={footer ? "brand-mark footer-brand" : "brand-mark"}
      aria-label="Prakrut Organics home"
    >
      <img src={prakrutLogo} alt="" width={624} height={400} />
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const matchRoute = useMatchRoute();
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <SiteLogo />
        <nav
          id="main-navigation"
          onKeyDown={(event) => {
            if (
              menuOpen &&
              event.key === "Escape" &&
              event.currentTarget.contains(event.target as Node)
            ) {
              setMenuOpen(false);
              document.getElementById("menu-toggle")?.focus();
            }
          }}
          className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {headerNavItems.map((item) =>
            "items" in item ? (
              <DropdownMenu key={item.label} modal={false}>
                <DropdownMenuTrigger
                  className="site-nav-dropdown"
                  data-active={item.items.some(({ to }) => matchRoute({ to }))}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={12}
                  className="site-nav-dropdown-menu"
                >
                  {item.items.map(({ label, to }) => (
                    <DropdownMenuItem key={to} asChild onSelect={() => setMenuOpen(false)}>
                      <Link to={to}>{label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <Button asChild size="sm" className="header-cta">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Bulk inquiry <ArrowUpRight />
            </Link>
          </Button>
        </nav>
        <Button
          id="menu-toggle"
          aria-controls="main-navigation"
          className="menu-toggle"
          variant="ghost"
          size="icon"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div>
          <SiteLogo footer />
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link to="/about">Our story</Link>
          <Link to="/products">Products</Link>
          <Link to="/processing">Processing</Link>
          <Link to="/quality">Quality</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">For business</span>
          <Link to="/industries">Industries</Link>
          <Link to="/blogs">Journal</Link>
          <Link to="/contact">Bulk inquiry</Link>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Prakrut Organics</span>
      </div>
    </footer>
  );
}

function SiteFrame({ children, homepage = false }: { children: ReactNode; homepage?: boolean }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
      <SiteInquiryPopup homepage={homepage} />
    </>
  );
}

function ActionLink({
  to,
  children,
  variant = "default",
}: {
  to: string;
  children: ReactNode;
  variant?: "default" | "outline" | "secondary";
}) {
  return (
    <Button asChild variant={variant} size="lg" className="site-button">
      <Link to={to}>
        {children}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
    </div>
  );
}

function ProductTile({ product }: { product: Product }) {
  return (
    <article className="product-tile">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="product-image-link"
        aria-label={`View ${product.title}`}
      >
        <img src={product.image} alt={product.alt} width={1792} height={1024} loading="lazy" />
        <span className="tile-arrow">
          <ArrowUpRight />
        </span>
      </Link>
      <div className="product-tile-copy">
        <h3>{product.title}</h3>
        <p>{product.short}</p>
        <Link className="text-link" to="/products/$slug" params={{ slug: product.slug }}>
          View details <ArrowRight />
        </Link>
        <Link
          className="text-link text-link-secondary"
          to="/contact"
          search={{ product: product.slug }}
        >
          Bulk inquiry
        </Link>
      </div>
    </article>
  );
}

function JourneyTimeline() {
  return (
    <section className="journey-section section-pad garlic-background">
      <div className="wrap">
        <SectionHeading title="From Bulb to Business" />
        <GarlicSeparation />
        <ol className="journey-steps">
          {journeySteps.map((step, index) => (
            <li key={step}>
              <span className="journey-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <SiteFrame homepage>
      <main>
        <GarlicJourneyHero />
        <section id="story" className="story-section section-pad">
          <div className="wrap story-grid">
            <div className="story-photo-stack">
              <img
                className="story-photo-main"
                src={galleryItems[1].image}
                alt="Garlic crop at harvest"
                width={1792}
                height={1024}
                loading="lazy"
              />
              <img
                className="story-photo-small"
                src={galleryItems[2].image}
                alt="Selected whole garlic cloves"
                width={1792}
                height={1024}
                loading="lazy"
              />
            </div>
            <div className="story-copy">
              <h2>How Prakrut Organics works</h2>
              <p>
                We source premium red garlic bulbs, separate whole cloves using specialised
                machinery, then prepare products for the needs of commercial buyers.
              </p>
              <ActionLink to="/about" variant="outline">
                Discover our story
              </ActionLink>
            </div>
            <img
              className="story-artwork"
              src={garlicSectionArt}
              alt=""
              width={800}
              height={638}
              loading="lazy"
            />
          </div>
        </section>
        <section className="products-section section-pad garlic-background">
          <div className="wrap">
            <SectionHeading title="Our products" />
            <div className="product-grid">
              {productCatalog.map((product) => (
                <ProductTile key={product.slug} product={product} />
              ))}
            </div>
            <div className="section-end-link">
              <ActionLink to="/products" variant="outline">
                Explore all products
              </ActionLink>
            </div>
          </div>
        </section>
        <PackagingFinder />
        <JourneyTimeline />
        <section className="difference-section section-pad">
          <div className="wrap difference-grid">
            <div className="difference-title">
              <h2>What to include in a bulk inquiry</h2>
              <ActionLink to="/contact" variant="outline">
                Start an inquiry
              </ActionLink>
            </div>
            <div className="difference-list">
              <p>
                <span>01</span>Product format and quantity
              </p>
              <p>
                <span>02</span>Packaging and labelling preferences
              </p>
              <p>
                <span>03</span>Delivery location and timing
              </p>
              <p>
                <span>04</span>Any quality documents you need
              </p>
            </div>
          </div>
        </section>
        <section className="infrastructure-section">
          <img
            src={galleryItems[3].image}
            alt="Specialised machinery separating garlic bulbs"
            width={1792}
            height={1024}
            loading="lazy"
          />
          <div className="infrastructure-copy">
            <h2>Inside the processing line</h2>
            <ActionLink to="/processing">Explore our process</ActionLink>
          </div>
        </section>
        <section className="industry-section section-pad garlic-background">
          <div className="wrap">
            <SectionHeading title="Who we serve" />
            <div className="industry-grid">
              <IndustryTiles />
            </div>
          </div>
        </section>
        <section className="quality-band">
          <img
            src={galleryItems[4].image}
            alt="Garlic clove inspection"
            width={1792}
            height={1024}
            loading="lazy"
          />
          <div>
            <h2>Quality checks and documentation</h2>
            <ActionLink to="/quality" variant="outline">
              Our quality approach
            </ActionLink>
          </div>
        </section>
        <section className="gallery-preview section-pad garlic-background">
          <div className="wrap">
            <div className="section-heading-row">
              <SectionHeading title="Gallery" />
              <ActionLink to="/gallery" variant="outline">
                Visit the gallery
              </ActionLink>
            </div>
            <GalleryImages items={galleryItems} />
          </div>
        </section>
        <section className="journal-section section-pad garlic-background">
          <div className="wrap">
            <div className="section-heading-row">
              <SectionHeading title="From the journal" />
              <ActionLink to="/blogs" variant="outline">
                View all articles
              </ActionLink>
            </div>
            <div className="journal-grid">
              {blogPosts.slice(0, 3).map((article) => (
                <BlogTile key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
        <FaqSection />
        <InquiryBand />
      </main>
    </SiteFrame>
  );
}

function PageBanner({
  eyebrow,
  title,
  text,
  image,
  alt,
  breadcrumb = "",
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  breadcrumb?: string;
}) {
  return (
    <section className="page-banner">
      <img
        className="page-banner-image"
        src={image}
        alt={alt}
        width={1792}
        height={1024}
        fetchPriority="high"
      />
      <div className="page-banner-shade" />
      <div className="page-banner-copy wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          {breadcrumb && (
            <>
              <Link to={eyebrow === "Our products" ? "/products" : "/blogs"}>{eyebrow}</Link>
              {breadcrumb !== title && <span aria-hidden="true">/</span>}
            </>
          )}
          <span aria-current="page" className={breadcrumb === title ? "sr-only" : undefined}>
            {breadcrumb || eyebrow}
          </span>
        </nav>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function InquiryBand() {
  return (
    <section className="inquiry-band">
      <div className="wrap inquiry-band-inner">
        <div>
          <h2>Planning a bulk order?</h2>
        </div>
        <div className="inquiry-actions">
          <ActionLink to="/contact" variant="outline">
            Request a quotation
          </ActionLink>
          {whatsappUrl && (
            <Button asChild variant="outline" size="lg" className="site-button">
              <a href={whatsappUrl}>WhatsApp inquiry</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function EditorialPage({ page }: { page: EditorialPageData }) {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow={page.label}
        title={page.title}
        text={page.intro}
        image={page.image}
        alt={page.alt}
      />
      <main className="editorial-page">
        <section className="section-pad garlic-background">
          <div className="wrap">
            <SectionHeading title={page.sectionTitle} />
            <div className="editorial-list">
              {page.sections.map(([title, text], index) => (
                <article key={title}>
                  <span className="editorial-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>
        {page.label === "Quality assurance" && (
          <section className="wrap quality-note garlic-background">
            <div>
              <h2>Quality documents</h2>
              {qualityDocuments.length ? (
                <ul>
                  {qualityDocuments.map(({ title, href }) => (
                    <li key={href}>
                      <a className="text-link" href={href}>
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Ask about documentation for your planned order.</p>
              )}
            </div>
            <Check aria-hidden="true" />
          </section>
        )}
        {page.label === "Industries we serve" && (
          <div className="wrap industry-page-grid">
            <IndustryTiles />
          </div>
        )}
        {page.label === "Processing & technology" && (
          <>
            <JourneyTimeline />
            <section className="wrap section-pad garlic-background">
              <SectionHeading title="Separation, inspection and packing" />
              <div className="gallery-preview-grid">
                {galleryItems.slice(3, 6).map(({ title, image, alt }) => (
                  <Link to="/gallery" key={title} className="gallery-preview-item">
                    <img src={image} alt={alt} loading="lazy" />
                    <span>{title}</span>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
        <InquiryBand />
      </main>
    </SiteFrame>
  );
}

function ProductsPage() {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow="Our products"
        title="Commercial garlic range"
        text="Whole red garlic, separated cloves and commercial packaging options for business buyers."
        image={sitePhotos.packagingPhoto}
        alt="Garlic and unbranded packaging"
      />
      <main className="section-pad garlic-background">
        <div className="wrap">
          <div className="product-grid">
            {productCatalog.map((product) => (
              <ProductTile key={product.slug} product={product} />
            ))}
          </div>
          <InquiryBand />
        </div>
      </main>
    </SiteFrame>
  );
}

function ProductDetailPage({ product }: { product: Product }) {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow="Our products"
        title={product.title}
        text={product.short}
        image={product.image}
        alt={product.alt}
        breadcrumb={product.title}
      />
      <main className="section-pad garlic-background">
        <div className="wrap detail-grid">
          <img
            className="detail-photo"
            src={product.image}
            alt={product.alt}
            width={1792}
            height={1024}
            fetchPriority="high"
          />
          <div className="detail-copy">
            <h2>Product details</h2>
            <p>{product.description}</p>
            <dl>
              <div>
                <dt>Product format</dt>
                <dd>{product.format}</dd>
              </div>
              <div>
                <dt>Packaging</dt>
                <dd>{product.packaging}</dd>
              </div>
            </dl>
            <Button asChild size="lg" className="site-button">
              <Link to="/contact" search={{ product: product.slug }}>
                Ask about this product
              </Link>
            </Button>
          </div>
        </div>
        <div className="wrap product-caveat">
          Contact us to confirm product grade, pack size and current availability.
        </div>
      </main>
    </SiteFrame>
  );
}

function BlogTile({ article }: { article: Article }) {
  return (
    <article className="blog-tile">
      <Link to="/blogs/$slug" params={{ slug: article.slug }} className="blog-image">
        <img src={article.image} alt={article.alt} width={1792} height={1024} loading="lazy" />
        <ArrowUpRight />
      </Link>
      <h3>
        <Link to="/blogs/$slug" params={{ slug: article.slug }}>
          {article.title}
        </Link>
      </h3>
      <p>{article.summary}</p>
      <Link className="text-link" to="/blogs/$slug" params={{ slug: article.slug }}>
        Read article <ArrowRight />
      </Link>
    </article>
  );
}

function BlogsPage() {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow="Blogs"
        title="Notes on garlic and supply."
        text="Practical reading for people who buy, handle and distribute garlic."
        image={wholesalePhoto}
        alt="Garlic crates and cartons ready for distribution"
      />
      <main className="section-pad garlic-background">
        <div className="wrap">
          <div className="blog-grid">
            {blogPosts.map((article) => (
              <BlogTile key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}

function BlogDetailPage({ article }: { article: Article }) {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow="The journal"
        title={article.title}
        text={article.summary}
        image={article.image}
        alt={article.alt}
        breadcrumb={article.title}
      />
      <main className="section-pad garlic-background">
        <article className="wrap article-body">
          <div className="article-meta">
            Red Root Journal <span>·</span> Garlic & supply
          </div>
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ActionLink to="/blogs" variant="outline">
            Back to all articles
          </ActionLink>
        </article>
        <section className="section-pad article-related garlic-background">
          <div className="wrap">
            <SectionHeading title="Related articles" />
            <div className="journal-grid">
              {blogPosts
                .filter((post) => post.slug !== article.slug)
                .slice(0, 3)
                .map((post) => (
                  <BlogTile key={post.slug} article={post} />
                ))}
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

function IndustryTiles() {
  return industries.map(({ name, image, position }) => (
    <Link
      key={name}
      to="/contact"
      search={{ industry: name }}
      className="industry-tile"
      aria-label={`Inquire about garlic supply for ${name}`}
    >
      <img
        src={image}
        alt=""
        style={{ objectPosition: position }}
        width={1792}
        height={1024}
        loading="lazy"
      />
      <span>
        {name}
        <ArrowUpRight aria-hidden="true" />
      </span>
    </Link>
  ));
}

function FaqSection() {
  return (
    <section className="section-pad garlic-background">
      <div className="wrap faq-section">
        <h2>Frequently asked questions</h2>
        {faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function GalleryImages({ items }: { items: readonly (typeof galleryItems)[number][] }) {
  const [selected, setSelected] = useState<(typeof galleryItems)[number] | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item) => (
          <Button
            key={item.title}
            variant="ghost"
            className="gallery-item"
            aria-label={`View ${item.title}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(item);
            }}
          >
            <img src={item.image} alt={item.alt} width={1792} height={1024} loading="lazy" />
            <span>
              {item.title}
              <ArrowUpRight aria-hidden="true" />
            </span>
          </Button>
        ))}
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="gallery-dialog"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          {selected && (
            <>
              <DialogTitle>{selected.title}</DialogTitle>
              <img src={selected.image} alt={selected.alt} width={1792} height={1024} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function GalleryPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(galleryItems.map((item) => item.category))];
  const items =
    category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);

  return (
    <SiteFrame>
      <PageBanner
        eyebrow="Gallery"
        title="A closer look at the journey."
        text="A visual look at garlic harvesting, processing, packaging and distribution."
        image={clovesPhoto}
        alt="Close-up of naturally skin-on garlic cloves"
      />
      <main className="section-pad garlic-background">
        <div className="wrap">
          <div className="filter-row" role="group" aria-label="Filter gallery">
            {categories.map((item) => (
              <Button
                key={item}
                variant={category === item ? "default" : "outline"}
                size="sm"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <GalleryImages items={items} />
        </div>
      </main>
    </SiteFrame>
  );
}

function ContactPage() {
  return (
    <SiteFrame>
      <PageBanner
        eyebrow="Contact us"
        title="Let’s talk garlic supply."
        text="Share your order requirements or get in touch about commercial supply."
        image={sitePhotos.inquiryPhoto}
        alt="Garlic and commercial packaging materials"
      />
      <main className="section-pad garlic-background">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <h2>Bulk inquiry</h2>
            <div className="contact-channels">
              {business.phone && <a href={`tel:${business.phone}`}>Call {business.phone}</a>}
              {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
              {whatsappUrl && <a href={whatsappUrl}>WhatsApp inquiry</a>}
              {business.address && <address>{business.address}</address>}
              {business.mapEmbedUrl && (
                <iframe src={business.mapEmbedUrl} title="Business location" loading="lazy" />
              )}
            </div>
          </div>
          <InquiryForm />
        </div>
      </main>
    </SiteFrame>
  );
}

function SiteInquiryPopup({ homepage }: { homepage: boolean }) {
  const [open, setOpen] = useState(false);
  const [whatsappFallback, setWhatsappFallback] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!homepage) return;
    if (sessionStorage.getItem("prakrut-inquiry-popup")) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("prakrut-inquiry-popup", "shown");
      setOpen(true);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [homepage]);

  return (
    <>
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          className="floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle aria-hidden="true" />
        </a>
      ) : (
        <button
          ref={launcher}
          type="button"
          className="floating-whatsapp"
          aria-label="WhatsApp inquiry"
          onClick={() => {
            sessionStorage.setItem("prakrut-inquiry-popup", "shown");
            setWhatsappFallback(true);
            setOpen(true);
          }}
        >
          <MessageCircle aria-hidden="true" />
        </button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="homepage-inquiry-dialog"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            event.currentTarget instanceof HTMLElement && event.currentTarget.focus();
          }}
          onCloseAutoFocus={(event) => {
            if (whatsappFallback) {
              event.preventDefault();
              launcher.current?.focus();
            }
          }}
        >
          <div className="homepage-inquiry-photo">
            <img
              src={sitePhotos.bulkInquiryPhoto}
              alt="Garlic bulbs and cloves spilling from a burlap sack"
              width={1200}
              height={1799}
            />
          </div>
          <div className="homepage-inquiry-content">
            <DialogTitle>Request a bulk inquiry</DialogTitle>
            <DialogDescription>
              {whatsappFallback
                ? "WhatsApp contact details are pending. You can prepare an inquiry below."
                : "Tell us what garlic products and quantities your business needs."}
            </DialogDescription>
            {open && <InquiryFields initialProduct="" industry="" popup />}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function InquiryForm() {
  const { product: productSlug, industry, quantityKg, packaging } = useSearch({ from: "/contact" });
  const initialProduct = productCatalog.find(({ slug }) => slug === productSlug)?.title ?? "";
  return (
    <InquiryFields
      key={JSON.stringify([productSlug, industry, quantityKg, packaging])}
      initialProduct={initialProduct}
      industry={industry ?? ""}
      quantityKg={quantityKg ?? ""}
      packaging={packaging ?? ""}
    />
  );
}

function InquiryFields({
  initialProduct,
  industry,
  quantityKg = "",
  packaging = "",
  popup = false,
}: {
  initialProduct: string;
  industry: string;
  quantityKg?: number | "";
  packaging?: string;
  popup?: boolean;
}) {
  const fieldPrefix = useId();
  const [draft, setDraft] = useState("");
  const draftStatus = useRef<HTMLDivElement>(null);
  const requiredMarker = popup ? "" : " *";

  useEffect(() => {
    if (popup && draft) draftStatus.current?.scrollIntoView({ block: "start" });
  }, [draft, popup]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = [
      ["Full name", "fullName"],
      ["Company", "companyName"],
      ["Phone", "mobile"],
      ["Email", "email"],
      ["Business type", "businessType"],
      ["City and state", "cityState"],
      ["Product", "product"],
      ["Quantity (kg)", "quantityKg"],
      ["Packaging", "packaging"],
      ["Message", "message"],
    ] as const;
    setDraft(
      fields
        .map(([label, key]) => `${label}: ${String(data.get(key) ?? "").trim() || "—"}`)
        .join("\n"),
    );
  };
  return (
    <form className="inquiry-form" onSubmit={submit} onChange={() => setDraft("")}>
      <div className="inquiry-form-fields">
        <div className="form-grid">
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-full-name`}>Full name{requiredMarker}</Label>
            <Input
              id={`${fieldPrefix}-full-name`}
              name="fullName"
              autoComplete="name"
              required={!popup}
            />
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-company-name`}>Company name{requiredMarker}</Label>
            <Input
              id={`${fieldPrefix}-company-name`}
              name="companyName"
              autoComplete="organization"
              required={!popup}
            />
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-mobile-number`}>Mobile number *</Label>
            <Input
              id={`${fieldPrefix}-mobile-number`}
              name="mobile"
              type="tel"
              autoComplete="tel"
              pattern="(?=(?:\D*\d){8,15}\D*$)[+]?[0-9 \(\)\-]{8,24}"
              title="Enter a phone number with 8 to 15 digits, including the country code if applicable."
              required
            />
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-email-address`}>Email address{requiredMarker}</Label>
            <Input
              id={`${fieldPrefix}-email-address`}
              name="email"
              type="email"
              autoComplete="email"
              required={!popup}
            />
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-business-type`}>Business type{requiredMarker}</Label>
            <select
              id={`${fieldPrefix}-business-type`}
              name="businessType"
              defaultValue={industry}
              required={!popup}
            >
              <option value="" disabled={!popup}>
                Choose a business type
              </option>
              {[...industries.map(({ name }) => name), "Food business", "Other"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-city-state`}>City and state{requiredMarker}</Label>
            <Input
              id={`${fieldPrefix}-city-state`}
              name="cityState"
              autoComplete="address-level2"
              required={!popup}
            />
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-product-requirement`}>
              Product requirement{requiredMarker}
            </Label>
            <select
              id={`${fieldPrefix}-product-requirement`}
              name="product"
              defaultValue={initialProduct}
              required={!popup}
            >
              <option value="" disabled={!popup}>
                Select a product
              </option>
              {productCatalog.map((item) => (
                <option key={item.slug}>{item.title}</option>
              ))}
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="form-field">
            <Label htmlFor={`${fieldPrefix}-required-quantity`}>
              Quantity (kg){requiredMarker}
            </Label>
            <Input
              id={`${fieldPrefix}-required-quantity`}
              name="quantityKg"
              defaultValue={quantityKg}
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              required={!popup}
            />
          </div>
          <div className="form-field form-field-wide">
            <Label htmlFor={`${fieldPrefix}-packaging-requirement`}>Packaging requirement</Label>
            <Input
              id={`${fieldPrefix}-packaging-requirement`}
              name="packaging"
              defaultValue={packaging}
              placeholder="Share your preferred format or size"
            />
          </div>
          <div className="form-field form-field-wide">
            <Label htmlFor={`${fieldPrefix}-additional-message`}>Additional message</Label>
            <Textarea
              id={`${fieldPrefix}-additional-message`}
              name="message"
              rows={4}
              placeholder="Anything else we should know?"
            />
          </div>
        </div>
        {draft && (
          <div className="form-status" role="status" ref={draftStatus}>
            <Label htmlFor={`${fieldPrefix}-inquiry-draft`}>Inquiry draft</Label>
            <Textarea id={`${fieldPrefix}-inquiry-draft`} readOnly value={draft} rows={6} />
            {whatsappUrl && (
              <a
                className="text-link"
                href={`${whatsappUrl}?text=${encodeURIComponent(draft)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp draft
              </a>
            )}
            {business.email ? (
              <a
                className="text-link"
                href={`mailto:${business.email}?subject=Garlic%20supply%20inquiry&body=${encodeURIComponent(draft)}`}
              >
                Open email draft
              </a>
            ) : (
              !whatsappUrl && <p>Sending will be available once a business contact is confirmed.</p>
            )}
          </div>
        )}
      </div>
      <Button type="submit" size="lg" className="site-button">
        {popup ? "Submit inquiry" : "Prepare inquiry"} <ArrowUpRight />
      </Button>
    </form>
  );
}

export function HomeRouteContent() {
  return <HomePage />;
}
export function EditorialRouteContent({ page }: { page: EditorialPageData }) {
  return <EditorialPage page={page} />;
}
export function ProductsRouteContent() {
  return <ProductsPage />;
}
export function ProductRouteContent({ product }: { product: Product }) {
  return <ProductDetailPage product={product} />;
}
export function BlogsRouteContent() {
  return <BlogsPage />;
}
export function BlogRouteContent({ article }: { article: Article }) {
  return <BlogDetailPage article={article} />;
}
export function GalleryRouteContent() {
  return <GalleryPage />;
}
export function ContactRouteContent() {
  return <ContactPage />;
}
