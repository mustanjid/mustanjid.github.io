import {defineCollection, reference, z} from 'astro:content';

// Sveltia CMS saves cleared optional fields as '' (e.g. `pdfUrl: ''`). Without this, '' fails .url()/.date()/enum
// checks and breaks the whole build. optional(...) turns '' into "not set".
const blank = (value: unknown) => (value === '' || value === null ? undefined : value);
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(blank, schema.optional());

// "Link preview image" chosen in the CMS for anything that can be shared (see src/og.ts shareImageSource).
const sharePreview = optional(z.object({
    source: z.enum(['cover', 'logo', 'custom']).default('cover'),
    image: optional(z.string()),
}));

const authors = defineCollection({
    type: 'content',
    schema: z.object({
        name: z.string(),
        avatar: optional(z.string()),
        occupation: optional(z.string()),
        company: optional(z.string()),
        email: z.string().email(),
        twitter: optional(z.string().url()),
        linkedin: optional(z.string().url()),
        github: optional(z.string().url()),
        layout: optional(z.string().url()),
    }),
});

const blog = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        titleBn: optional(z.string()),
        bengaliAvailable: z.boolean().default(false),
        date: z.coerce.date(),
        tags: z.array(reference('tags')).default(['default']),
        lastmod: optional(z.coerce.date()),
        draft: z.boolean().default(false),
        summary: optional(z.string()),
        summaryBn: optional(z.string()),
        images: optional(z.string()),
        sharePreview,
        // author slugs; not validated as references, so deleting an author in the CMS can never break a post
        authors: z.array(z.string()).default(['default']),
        // TODO: Add support for tags-and-list layout
        layout: z.enum(['list', 'tags-and-list']).default('list'),
        bibliography: optional(z.string()),
        canonicalUrl: optional(z.string()), // Maybe remove later, as Astro provide a better solution for canonical urls
        // Add related posts
        related: z.array(reference('blog')).default([]),
        // LinkedIn sharing (used by the optional auto-post workflow)
        linkedin: optional(z.boolean()),
        linkedinText: optional(z.string()),
        linkedinPosted: optional(z.boolean()),
    }),
});

const tags = defineCollection({
    type: 'content',
    schema: z.object({
        name: z.string(),
        description: optional(z.string()),
        // TODO: Add support for images and layout
        // image: z.string().optional(),
        // layout: z.string().optional(),
    }),
});

// Project categories are created and ordered in the CMS (Project categories). A project's `kind` is the slug of one.
const projectCategories = defineCollection({
      type: 'content',
      schema: z.object({
          name: z.string().min(1),
          order: z.number().default(100),   // lower number = its tab comes first
          // Research categories feed the Research page and the homepage "current research" slot.
          research: z.boolean().default(false),
      }),
});

const momentCategories = defineCollection({
      type: 'content',
      schema: z.object({
          name: z.string().min(1),
      }),
});

const research = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        // Where the paper stands. Change this as it moves through the pipeline.
        status: z.enum(['published', 'accepted', 'under-review', 'submitted', 'preprint', 'in-preparation']),
        publicationType: optional(z.enum(['thesis', 'journal', 'conference'])),
        citation: optional(z.string()),
        authors: z.string(),                 // free text, e.g. "A. Name, B. Name, You"
        venue: optional(z.string()),        // journal/conference; leave empty while under review if you prefer
        publisher: optional(z.string()),
        citationDetails: optional(z.string()),
        date: optional(z.coerce.date()),     // publication date, or submission date for pending work
        doi: optional(z.string()),
        pdfUrl: optional(z.string().url()),
        url: optional(z.string().url()),    // publisher page
        preprintUrl: optional(z.string().url()), // arXiv / bioRxiv / SSRN
        codeUrl: optional(z.string().url()),
        datasetUrl: optional(z.string().url()),
        projectUrl: optional(z.string().url()),
        image: optional(z.string()),
        sharePreview,
        summary: optional(z.string()),      // 1-2 plain-language sentences
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        // slug of a Project category (src/content/project-categories)
        kind: z.string().min(1).default('development'),
        stage: optional(z.enum(['idea', 'plan', 'in-progress', 'demo', 'shipped'])),
        order: z.number().default(100),      // lower number = shown first ("latest")
        draft: z.boolean().default(false),
        featured: z.boolean().default(false), // the featured project is the homepage "current project" card
        date: optional(z.coerce.date()),
        description: z.string(),
        imgSrc: optional(z.string()),
        sharePreview,
        projectdesc: optional(z.string()),  // README / notes link
        srccode: optional(z.string()),      // source code / repository link
        url: optional(z.string()),          // live demo link
        paper: optional(reference('research')), // related publication
        areas: z.array(z.string()).default([]),
        stack: z.array(z.string()).default([]),
        ongoing: z.boolean().default(false), // show in the home page "Ongoing projects" section
        facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        // Optional richer details for the project modal and page (all editable in /admin).
        role: optional(z.string()),          // e.g. "Lead engineer", "Solo"
        team: optional(z.string()),          // e.g. "3 people"
        timeline: optional(z.string()),      // e.g. "Jan 2026 – present"
        highlights: z.array(z.string()).default([]), // key outcomes, one line each
        gallery: z.array(z.object({ image: z.string(), caption: optional(z.string()) })).default([]),
        videoUrl: optional(z.string()),      // demo video (YouTube / Loom / mp4)
        docsUrl: optional(z.string()),       // documentation / write-up
        links: z.array(z.object({ label: z.string(), url: z.string() })).default([]), // any other links (dataset, slides, registry...)
    }),
});

const home = defineCollection({
    type: 'content',
    schema: z.object({
        tagline: z.array(z.string()).default([]),
    }),
});

export const collections = {blog, authors, tags, research, projects, home, 'moment-categories': momentCategories, 'project-categories': projectCategories};
