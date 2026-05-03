import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { CaseStudy, CaseStudyBlock } from '@/types';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface CaseStudyContentProps {
  caseStudy: CaseStudy;
}

/**
 * Renders a structured UX case study using the site's design tokens.
 * Stays inside the same typography + spacing system as the rest of the
 * portfolio detail page so it feels native, not pasted-in.
 */
export function CaseStudyContent({ caseStudy }: CaseStudyContentProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-12 md:space-y-16">
      <CaseStudyMeta caseStudy={caseStudy} />
      <div className="space-y-10 md:space-y-14">
        {caseStudy.blocks.map((block, idx) => (
          <ScrollReveal key={idx} delay={Math.min(idx * 0.04, 0.2)}>
            <Block block={block} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

function CaseStudyMeta({ caseStudy }: { caseStudy: CaseStudy }) {
  const items: { label: string; value?: string | string[] }[] = [
    { label: 'Role', value: caseStudy.role },
    { label: 'Duration', value: caseStudy.duration },
    { label: 'Team', value: caseStudy.team },
    { label: 'Tools', value: caseStudy.tools },
    { label: 'Outcomes', value: caseStudy.outcomes },
  ];

  return (
    <motion.dl
      className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-b border-border py-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {items
        .filter((i) => i.value && (Array.isArray(i.value) ? i.value.length : true))
        .map((item) => (
          <div key={item.label} className="space-y-1.5">
            <dt className="text-xs font-light tracking-[0.18em] uppercase text-muted-foreground">
              {item.label}
            </dt>
            <dd className="font-light text-foreground">
              {Array.isArray(item.value) ? (
                <ul className="space-y-1">
                  {item.value.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
    </motion.dl>
  );
}

function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case 'heading': {
      const level = block.level ?? 2;
      const className =
        level === 2
          ? 'text-3xl md:text-4xl font-light tracking-wide'
          : level === 3
          ? 'text-xl md:text-2xl font-light tracking-wide text-foreground'
          : 'text-lg font-light tracking-wide uppercase text-muted-foreground';
      const Tag = (`h${level}` as unknown) as keyof JSX.IntrinsicElements;
      return <Tag className={className}>{block.text}</Tag>;
    }
    case 'paragraph':
      return (
        <p className="text-base md:text-lg font-light leading-relaxed text-foreground/90">
          {block.text}
        </p>
      );
    case 'list':
      return (
        <ul className="space-y-2 pl-5 list-disc marker:text-muted-foreground text-base md:text-lg font-light leading-relaxed text-foreground/90">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="border-l-2 border-foreground/30 pl-6 italic text-lg md:text-xl font-light leading-relaxed text-foreground/90">
          {block.text}
        </blockquote>
      );
    case 'callout':
      return (
        <div className="rounded-sm border border-border bg-muted/40 px-6 py-5 space-y-2">
          {block.title && (
            <p className="text-xs font-light tracking-[0.18em] uppercase text-muted-foreground">
              {block.title}
            </p>
          )}
          <p className="font-light leading-relaxed text-foreground/90">{block.text}</p>
        </div>
      );
    case 'image': {
      const widthClass =
        block.width === 'full'
          ? 'w-screen relative left-1/2 right-1/2 -mx-[50vw]'
          : block.width === 'wide'
          ? 'w-full'
          : 'max-w-2xl mx-auto';
      return (
        <figure className={widthClass}>
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="w-full h-auto rounded-sm bg-muted"
          />
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-muted-foreground font-light">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    case 'images': {
      const cols = block.columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
      return (
        <div className={`grid grid-cols-1 ${cols} gap-4 md:gap-6`}>
          {block.items.map((img, i) => (
            <figure key={i} className="space-y-2">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto rounded-sm bg-muted object-cover"
              />
              {img.caption && (
                <figcaption className="text-sm text-muted-foreground font-light">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      );
    }
    case 'comparison':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {(['before', 'after'] as const).map((key) => {
            const img = block[key];
            return (
              <figure key={key} className="space-y-2">
                <p className="text-xs font-light tracking-[0.18em] uppercase text-muted-foreground">
                  {key}
                </p>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto rounded-sm bg-muted"
                />
              </figure>
            );
          })}
        </div>
      );
    case 'link':
      return (
        <a
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-light tracking-wide text-foreground border-b border-foreground/30 hover:border-foreground transition-colors"
        >
          {block.label}
          <ExternalLink className="size-4" />
        </a>
      );
    default:
      return null;
  }
}
