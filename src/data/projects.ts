import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Desert Solitude',
    category: 'landscapes',
    year: '2024',
    slug: 'desert-solitude',
    // Photo by Zain Creations on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1733496637708-9470e9c8cfe2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjB8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'An exploration of the stark beauty and quiet majesty of the American Southwest. This series captures the interplay of light, shadow, and ancient geological formations that define the desert landscape.',
    client: 'National Geographic',
    camera: 'Hasselblad X2D 100C',
    location: 'Arizona & Utah',
    images: [
      {
        id: '1-1',
        // Photo by Joe Dudeck on Unsplash
        src: 'https://images.unsplash.com/photo-1610142004358-e4e987e4c5af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjF8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Desert canyon at golden hour',
        aspectRatio: 'landscape'
      },
      {
        id: '1-2',
        // Photo by Giorgio Fouarge on Unsplash
        src: 'https://images.unsplash.com/photo-1705321217071-b1b6672fa23c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjF8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Sand dunes in morning light',
        aspectRatio: 'portrait'
      },
      {
        id: '1-3',
        // Photo by Astroby krishna on Unsplash
        src: 'https://images.unsplash.com/photo-1727319384541-8b96ca1526e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjF8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Rock formations under starry sky',
        aspectRatio: 'landscape'
      },
      {
        id: '1-4',
        // Photo by Ilker Ozmen on Unsplash
        src: 'https://images.unsplash.com/photo-1725986951716-75fb278ecaec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjJ8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Desert vista at sunset',
        aspectRatio: 'square'
      }
    ]
  },
  {
    id: '2',
    title: 'Urban Portraits',
    category: 'portraits',
    year: '2024',
    slug: 'urban-portraits',
    // Photo by Bradley Andrews on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1761069234906-a7c77124f641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjJ8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'A portrait series celebrating the diversity and character of city dwellers. Each subject was photographed in their favorite urban location, revealing the intimate connection between people and their environment.',
    client: 'The New York Times Magazine',
    camera: 'Canon EOS R5',
    location: 'New York City',
    images: [
      {
        id: '2-1',
        // Photo by ali mahmoodi on Unsplash
        src: 'https://images.unsplash.com/photo-1559123988-ebd5228736b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjJ8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Portrait of young man in urban setting',
        aspectRatio: 'portrait'
      },
      {
        id: '2-2',
        // Photo by mouad bouallayel on Unsplash
        src: 'https://images.unsplash.com/photo-1628173422874-0d18ff5bfb83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjN8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Professional portrait in natural light',
        aspectRatio: 'portrait'
      },
      {
        id: '2-3',
        // Photo by Ivan Lenin on Unsplash
        src: 'https://images.unsplash.com/photo-1581329318020-a226e3713ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjN8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Candid street portrait',
        aspectRatio: 'square'
      },
      {
        id: '2-4',
        // Photo by Elric Pxl on Unsplash
        src: 'https://images.unsplash.com/photo-1651464416004-60ae4e4846d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjR8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Portrait with city backdrop',
        aspectRatio: 'portrait'
      }
    ]
  },
  {
    id: '3',
    title: 'Architectural Visions',
    category: 'architecture',
    year: '2023',
    slug: 'architectural-visions',
    // Photo by E Vos on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1758543437543-6d61ca0fd530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjR8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Modern architecture captured through a minimalist lens. This series focuses on geometric forms, materiality, and the interplay of structure with natural light.',
    client: 'Architectural Digest',
    camera: 'Sony A7R V',
    location: 'International',
    images: [
      {
        id: '3-1',
        // Photo by Zulfugar Karimov on Unsplash
        src: 'https://images.unsplash.com/photo-1762344682624-176d89eb3bfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjR8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Modern glass building facade',
        aspectRatio: 'portrait'
      },
      {
        id: '3-2',
        // Photo by Jason Leung on Unsplash
        src: 'https://images.unsplash.com/photo-1690927324729-bcf7d2b3ecac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjV8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Architectural interior with natural light',
        aspectRatio: 'landscape'
      },
      {
        id: '3-3',
        // Photo by Declan Sun on Unsplash
        src: 'https://images.unsplash.com/photo-1752756351017-bbe91e0439a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjV8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Geometric concrete structure',
        aspectRatio: 'square'
      },
      {
        id: '3-4',
        // Photo by Alessandro Ricossa on Unsplash
        src: 'https://images.unsplash.com/photo-1748940644273-47564655923f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NjV8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Contemporary building at dusk',
        aspectRatio: 'landscape'
      }
    ]
  },
  {
    id: '4',
    title: 'Customer Tuning Project',
    category: 'design',
    year: '2020',
    slug: 'customer-tuning',
    coverImage: 'https://static.wixstatic.com/media/50b2d9_fce3469a4e52468f8732abbaf562b64d~mv2.png/v1/fill/w_1600,h_632,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%2013.png',
    description: 'A pre-development project at Siemens Healthineers enabling CT customers to install components and complete CT calibration on their own — reducing service-engineer travel during the pandemic.',
    client: 'Shanghai Siemens Healthineers, CTC R&D',
    location: 'Shanghai, CN',
    images: [],
    caseStudy: {
      role: 'UX Research & Design Intern',
      duration: '20 weeks (Aug 2020 – Dec 2020)',
      team: 'Shanghai Siemens Healthineers, CTC R&D',
      tools: 'Miro, Adobe XD, Adobe Pr, Procreate',
      outcomes: [
        'Reduced average phantom installation time from 25 mins to 15 mins',
        'Increased one-time success rate to over 90%',
      ],
      description:
        'Provided users with clear guidance to install all components and complete CT calibration, enabling timely upgrades under pandemic travel restrictions and saving SH significant travel costs.',
      blocks: [
        { type: 'heading', level: 2, text: 'The Problem and Situation' },
        { type: 'paragraph', text: 'CT tuning calibrates a CT scanner and its system to ensure the quality and accuracy of its images. Tuning usually follows a system upgrade or component replacement (e.g. CT tube), with frequency ranging from approximately six months to two years.' },
        { type: 'paragraph', text: 'Tuning requires a corresponding quality-checking instrument called the SH Phantom. The whole process was operated by a Siemens customer service engineer who travels to the customer site.' },
        { type: 'callout', title: 'Siemens Healthineers', text: 'During the pandemic it was difficult for service engineers to travel; quarantine and travel costs raised the price of every service call.' },
        { type: 'callout', title: 'The Customers', text: 'CT became a key COVID diagnostic tool with greater workload, but customers struggled to get timely calibration and updates from on-site engineers.' },
        { type: 'quote', text: 'We developed a product that enables users to tune their own CTs — making sure customers can keep their CT upgraded and tuned timely during the pandemic, while cutting business-travel costs tremendously for SH.' },

        { type: 'heading', level: 2, text: 'Tackling the Problem' },
        { type: 'paragraph', text: 'To get a holistic perspective we interviewed Project Managers, CT Technicians and CT Research Scientists, and worked across three workstreams:' },
        { type: 'list', items: [
          'Simplify component installation and provide intelligible step-by-step instructions to customers.',
          'Collaborate with industrial designers to iterate the Phantom holder so it is easier to comprehend and install.',
          'Collaborate with algorithm engineers and developers to design the upgrade-program interface, then run usability tests and iterate.',
        ] },

        { type: 'heading', level: 2, text: 'Research' },
        { type: 'list', items: [
          'Competitive Analysis — collected tuning information from GE, Philips and United Imaging.',
          'Contextual Inquiries — observed technologists\' day-to-day work environment and tasks.',
          'User Interviews — 5 interviews with in-house technologists to understand the tuning process.',
          'Industry Site Visits — visited collaborative hospitals in Shanghai & Changshu, observed SH CTs in their working environment and how equipment was stored.',
        ] },
        { type: 'images', columns: 2, items: [
          { src: 'https://static.wixstatic.com/media/50b2d9_147709ea68f1464b80aaf517374a1e58~mv2.png/v1/fill/w_900,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/image%2011.png', alt: 'Research insight 1' },
          { src: 'https://static.wixstatic.com/media/50b2d9_c5c3a13244624116808160448a11b161~mv2.png/v1/fill/w_900,h_500,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/image%2012.png', alt: 'Research insight 2' },
        ] },
        { type: 'heading', level: 3, text: 'Insights' },
        { type: 'paragraph', text: 'What we learned about the current tuning process: technologists rely on engineer expertise, the existing interface was designed for SH engineers (not customers), and engineers know the process so the UI lacks instructions.' },
        { type: 'paragraph', text: 'What users face when tuning on their own: they may not know the process or how tuning works, and components may not be in the same room as the CT.' },
        { type: 'paragraph', text: 'What we needed to provide: a detailed, IKEA-like assembly manual; mobile-first instructions so users can read while operating the CT; and clear progress indication of steps and current stage.' },

        { type: 'heading', level: 2, text: 'Solution Details' },
        { type: 'heading', level: 3, text: 'Pain Points' },
        { type: 'list', items: [
          'Heavy memory load remembering Phantom and Holder numbers.',
          'Phantom is too heavy to hold — no spare hand for the tablet.',
          'Hard to estimate tuning time in advance.',
          'Each tuning is a re-learning process; intervals can be several months.',
        ] },
        { type: 'heading', level: 3, text: 'User Goals' },
        { type: 'list', items: [
          'Gather the right components in one go.',
          'Correctly install the Phantom without a Siemens Healthineers customer engineer.',
        ] },
        { type: 'heading', level: 3, text: 'Storyboard' },
        { type: 'image', width: 'wide', src: 'https://static.wixstatic.com/media/50b2d9_6252a37c92f34d7db0d482666693dcaa~mv2.png/v1/fill/w_1400,h_1083,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/storyboard-template-1%201.png', alt: 'Storyboard for the customer tuning flow' },
        { type: 'heading', level: 3, text: 'User Flow' },
        { type: 'image', width: 'wide', src: 'https://static.wixstatic.com/media/50b2d9_e2d16de9c622427cb420954aef6fc7b0~mv2.png/v1/fill/w_1400,h_1316,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/image%209.png', alt: 'User flow diagram' },

        { type: 'heading', level: 2, text: 'Prototypes & Iterations' },
        { type: 'heading', level: 3, text: 'Usability Test & Feedback' },
        { type: 'images', columns: 2, items: [
          { src: 'https://static.wixstatic.com/media/50b2d9_8cc2f4a2c9514a64a1b9d6f8f252b209~mv2.png/v1/fill/w_900,h_858,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_4096%201.png', alt: 'Usability testing photo' },
          { src: 'https://static.wixstatic.com/media/50b2d9_6098dea25f2042de9ab701309a964899~mv2.png/v1/fill/w_900,h_429,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/image%2013.png', alt: 'Usability test summary' },
        ] },
        { type: 'paragraph', text: 'We conducted usability tests with four groups of inner and real users, from CT researchers at SH to CT technologists in cooperative hospitals. Participants performed the full tuning flow — collecting components, installing the Phantom, and running the automatic Phantom check. We recorded behavior and timing, and asked participants to think aloud.' },
        { type: 'link', label: 'More details on the usability tests', href: 'https://drive.google.com/file/d/1_LC7UFeXRydiGvu55hdGjyD0PJ5Wv1RA/view?usp=sharing' },

        { type: 'heading', level: 3, text: '01 — Components page' },
        { type: 'paragraph', text: 'Memory load when locating the correct part was high. Some users assumed the phantom number and the holder number should match, and only paid attention to the Phantom number.' },
        { type: 'quote', text: '“It\'s hard for me to remember the Phantom and Holder numbers.” / “I didn\'t even notice the two numbers were different — I assumed the matching Phantom and Holder would have the same number.”' },
        { type: 'comparison',
          before: { src: 'https://static.wixstatic.com/media/50b2d9_835df3212b064b4d83be5b9a44ab3545~mv2.png/v1/fill/w_900,h_643,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/50b2d9_835df3212b064b4d83be5b9a44ab3545~mv2.png', alt: 'Components page — before' },
          after: { src: 'https://static.wixstatic.com/media/50b2d9_881fa89b90614172b78e022166fdd4a7~mv2.png/v1/fill/w_900,h_643,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/iteration%2001-%2002.png', alt: 'Components page — after' },
        },

        { type: 'heading', level: 3, text: '02 — Winged screw guidance' },
        { type: 'paragraph', text: 'The winged screw should only be fastened when the Phantom is tilted; otherwise it should be left loose. Users found the required loosening operation counterintuitive.' },
        { type: 'quote', text: '“I thought I should fasten the winged screw. I have no idea how it works but I assume every component should be fastened to its tightest.”' },
        { type: 'paragraph', text: 'We added a dedicated page emphasizing not to fasten the winged screw, with clear visual cues for the correct state.' },
      ],
    },
  },
  {
    id: '5',
    title: 'Mountain Stories',
    category: 'documentary',
    year: '2023',
    slug: 'mountain-stories',
    // Photo by Eva Šumah on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1742260765447-239ed006350a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njh8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Documentary series following mountain communities and their relationship with the changing alpine environment. A year-long project documenting life at altitude.',
    client: 'Personal Project',
    camera: 'Fujifilm GFX 100 II',
    location: 'Swiss Alps',
    images: [
      {
        id: '5-1',
        // Photo by Marek Piwnicki on Unsplash
        src: 'https://images.unsplash.com/photo-1680287327539-9467451a8b81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njh8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Mountain landscape at dawn',
        aspectRatio: 'landscape'
      },
      {
        id: '5-2',
        // Photo by Wang John on Unsplash
        src: 'https://images.unsplash.com/photo-1621765808360-5b2ea25d147a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njl8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Alpine village in winter',
        aspectRatio: 'landscape'
      },
      {
        id: '5-3',
        // Photo by Peter Robbins on Unsplash
        src: 'https://images.unsplash.com/photo-1721960778604-6a814f039347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njl8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Mountain peaks in fog',
        aspectRatio: 'portrait'
      },
      {
        id: '5-4',
        // Photo by FETHI BOUHAOUCHINE on Unsplash
        src: 'https://images.unsplash.com/photo-1654362248566-6804dbcc5bdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njl8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Sunrise over mountain range',
        aspectRatio: 'landscape'
      }
    ]
  },
  {
    id: '6',
    title: 'Coastal Light',
    category: 'landscapes',
    year: '2022',
    slug: 'coastal-light',
    // Photo by Max Kukurudziak on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1669908752972-e04c3b65e855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1Njl8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'The ever-changing mood of the coastline captured through different seasons and weather conditions. A meditation on light, water, and time.',
    location: 'Pacific Northwest',
    camera: 'Nikon Z9',
    images: [
      {
        id: '6-1',
        // Photo by Stefanie Jockschat on Unsplash
        src: 'https://images.unsplash.com/photo-1619508126123-3586ee993858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzB8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Ocean waves at sunset',
        aspectRatio: 'landscape'
      },
      {
        id: '6-2',
        // Photo by Vladimir Shubarin on Unsplash
        src: 'https://images.unsplash.com/photo-1566303060899-999a74200af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzB8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Rocky coastline in morning mist',
        aspectRatio: 'landscape'
      },
      {
        id: '6-3',
        // Photo by Panchanok Juntanarach on Unsplash
        src: 'https://images.unsplash.com/photo-1762686185418-2bffbb8d8fea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzB8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Beach at golden hour',
        aspectRatio: 'landscape'
      },
      {
        id: '6-4',
        // Photo by Emma Watson on Unsplash
        src: 'https://images.unsplash.com/photo-1594927058779-aa4c1b5804a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzF8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Coastal cliffs in dramatic light',
        aspectRatio: 'portrait'
      }
    ]
  },
  {
    id: '7',
    title: 'Studio Sessions',
    category: 'portraits',
    year: '2022',
    slug: 'studio-sessions',
    // Photo by Kyle Loftus on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1616267624976-b45d3a7bac73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzF8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Controlled studio portraiture emphasizing form, light, and expression. Classic approach to contemporary subjects.',
    client: 'Various Editorial',
    camera: 'Hasselblad H6D-100c',
    location: 'New York Studio',
    images: [
      {
        id: '7-1',
        // Photo by Kyle Loftus on Unsplash
        src: 'https://images.unsplash.com/photo-1616267624976-b45d3a7bac73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzF8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Studio portrait with dramatic lighting',
        aspectRatio: 'portrait'
      },
      {
        id: '7-2',
        // Photo by Robert Piosik on Unsplash
        src: 'https://images.unsplash.com/photo-1551536548-4de53e534e3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzJ8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Classic portrait in soft light',
        aspectRatio: 'portrait'
      },
      {
        id: '7-3',
        // Photo by Bench Accounting on Unsplash
        src: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzJ8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Portrait with minimalist background',
        aspectRatio: 'square'
      },
      {
        id: '7-4',
        // Photo by Vitaly Gariev on Unsplash
        src: 'https://images.unsplash.com/photo-1758521233019-e53cb9ce77b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzJ8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Contemporary studio portrait',
        aspectRatio: 'portrait'
      }
    ]
  },
  {
    id: '8',
    title: 'City Lights',
    category: 'editorial',
    year: '2022',
    slug: 'city-lights',
    // Photo by Michael Wu on Unsplash
    coverImage: 'https://images.unsplash.com/photo-1582210413269-f0bf6d13f58f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzN8&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Urban nightscapes and the electric energy of city life after dark. Long exposures and ambient light create a dreamlike quality.',
    client: 'Adobe Creative Cloud',
    camera: 'Sony A7S III',
    location: 'Tokyo & New York',
    images: [
      {
        id: '8-1',
        // Photo by Li Zhang on Unsplash
        src: 'https://images.unsplash.com/photo-1617293134227-0ec282f3ed89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzN8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'City street at night with neon lights',
        aspectRatio: 'landscape'
      },
      {
        id: '8-2',
        // Photo by Clay LeConey on Unsplash
        src: 'https://images.unsplash.com/photo-1643124859906-b5f7ef3e210d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzN8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Urban skyline at dusk',
        aspectRatio: 'landscape'
      },
      {
        id: '8-3',
        // Photo by Lutz Stallknecht on Unsplash
        src: 'https://images.unsplash.com/photo-1761870033405-d1474ec5dae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzR8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Night photography of city architecture',
        aspectRatio: 'portrait'
      },
      {
        id: '8-4',
        // Photo by stable pattern on Unsplash
        src: 'https://images.unsplash.com/photo-1701012292510-83de4283ef1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDA2OTF8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjI3Njk1NzR8&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Downtown at night with light trails',
        aspectRatio: 'landscape'
      }
    ]
  }
];

// Helper function to get project by slug
export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

// Helper function to get projects by category
export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
};

// Helper function to get featured projects (first 4)
export const getFeaturedProjects = (): Project[] => {
  return projects.slice(0, 4);
};

// Helper function to get next/previous project
export const getAdjacentProjects = (currentSlug: string): { prev: Project | null; next: Project | null } => {
  const currentIndex = projects.findIndex(p => p.slug === currentSlug);
  
  return {
    prev: currentIndex > 0 ? projects[currentIndex - 1] : null,
    next: currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null
  };
};
