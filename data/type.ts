export interface SiteMetadata {
  title: string;
  description: string;
}

export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
}

export interface HeaderVariant {
  logo: string;
  logoAlt: string;
  logoHref: string;
  links: NavLink[];
  button: string;
  buttonHref: string;
}

export interface HeaderSection {
  variants: {
    NocturneHeader1: HeaderVariant;
  };
}

export interface BannerVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

export interface BannerSection {
  variants: {
    NocturneBanner1: BannerVariant;
  };
}

export interface AboutImageItem {
  src: string;
  alt: string;
}

export interface AboutVariant {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  images: AboutImageItem[];
}

export interface AboutSection {
  variants: {
    NocturneAbout1: AboutVariant;
  };
}

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  price: string;
  volume: string;
  notes: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface ProductsVariant {
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  subtitle: string;
  addToCartLabel: string;
  addedToCartLabel: string;
  wishlistLabel: string;
  inquireLabel: string;
  notesLabel: string;
  closeModalLabel: string;
  prevLabel: string;
  nextLabel: string;
  pageLabelPrefix: string;
  perPage: number;
  items: ProductItem[];
}

export interface ProductsSection {
  variants: {
    NocturneProducts1: ProductsVariant;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface GalleryVariant {
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  subtitle: string;
  allCategoryLabel: string;
  categories: string[];
  ctaText: string;
  ctaHref: string;
  openLightboxLabel: string;
  closeLightboxLabel: string;
  prevLightboxLabel: string;
  nextLightboxLabel: string;
  items: GalleryItem[];
}

export interface GallerySection {
  variants: {
    NocturneGallery1: GalleryVariant;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  fragrance: string;
  quote: string;
  rating: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialVariant {
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
  selectLabelPrefix: string;
  ratingLabelPrefix: string;
  items: TestimonialItem[];
}

export interface TestimonialSection {
  variants: {
    NocturneTestimonial1: TestimonialVariant;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQVariant {
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  subtitle: string;
  helpEyebrow: string;
  helpTitle: string;
  helpDescription: string;
  ctaText: string;
  ctaHref: string;
  items: FAQItem[];
}

export interface FAQSection {
  variants: {
    NocturneFAQ1: FAQVariant;
  };
}

export interface ContactDetailItem {
  id: string;
  icon: string;
  label: string;
  value: string;
  subtext: string;
  href: string;
}

export interface ContactFormConfig {
  title: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  subjectLabel: string;
  subjectOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successTitle: string;
  successMessage: string;
  resetText: string;
}

export interface ContactVariant {
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  subtitle: string;
  hoursLabel: string;
  hoursValue: string;
  details: ContactDetailItem[];
  form: ContactFormConfig;
}

export interface ContactSection {
  variants: {
    NocturneContact1: ContactVariant;
  };
}

export interface FooterLinkItem {
  name: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface FooterSocialItem {
  name: string;
  icon: string;
  href: string;
}

export interface FooterNewsletterConfig {
  eyebrow: string;
  description: string;
  placeholder: string;
  buttonText: string;
  successMessage: string;
}

export interface FooterBottomBar {
  copyright: string;
  backToTopLabel: string;
  links: FooterLinkItem[];
}

export interface FooterVariant {
  logo: string;
  logoAlt: string;
  logoHref: string;
  tagline: string;
  description: string;
  newsletter: FooterNewsletterConfig;
  columns: FooterColumn[];
  social: FooterSocialItem[];
  bottomBar: FooterBottomBar;
}

export interface FooterSection {
  variants: {
    NocturneFooter1: FooterVariant;
  };
}

export interface NocturneSections {
  Header: HeaderSection;
  Banner: BannerSection;
  About: AboutSection;
  Products: ProductsSection;
  Gallery: GallerySection;
  Testimonial: TestimonialSection;
  FAQ: FAQSection;
  Contact: ContactSection;
  Footer: FooterSection;
}

export interface NocturneBrandContent {
  metadata: SiteMetadata;
  sections: NocturneSections;
}

export interface SiteContent {
  Nocturne: NocturneBrandContent;
}
