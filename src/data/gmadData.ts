import { CommunityEvent, CommunityProject, HeroSlide, TeamMember } from '../types';

export const GMAD_IMAGES = {
  portraitLeft: '/src/assets/images/hero_volunteer_portrait_left_1796935150190.jpg',
  portraitRight: '/src/assets/images/hero_volunteer_portrait_right_1796935150895.jpg',
  communityGarden: '/src/assets/images/mosaic_community_garden_1796935150475.jpg',
  youthMentorship: '/src/assets/images/focus_youth_mentorship_1796935151370.jpg',
  neighborhoodCare: '/src/assets/images/focus_neighborhood_care_1796935151561.jpg',
  civicGathering: '/src/assets/images/split_civic_gathering_1796935151801.jpg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'growing-together',
    focusLabel: 'Community Movement',
    headline: 'Growing to Make a Difference',
    subtitle:
      'Neighbors uniting across local chapters to build urban gardens, mentor youth, and strengthen neighborhood resilience.',
    ctaLabel: 'Explore Community Projects',
    targetPage: 'projects',
  },
  {
    id: 'youth-impact',
    focusLabel: 'Youth & Mentorship',
    headline: 'Empowering the Next Generation',
    subtitle:
      'Saturday workshops pairing local engineers, designers, and educators with students building real neighborhood solutions.',
    ctaLabel: 'View Upcoming Events',
    targetPage: 'events',
  },
  {
    id: 'local-action',
    focusLabel: 'Volunteer Network',
    headline: 'Every Hand Shapes Our Neighborhood',
    subtitle:
      'Over 1,400 volunteers contributing practical skills each season to food hubs, green spaces, and civic cleanups.',
    ctaLabel: 'Join a Chapter Today',
    targetPage: 'contact',
  },
];

export const COMMUNITY_PROJECTS: CommunityProject[] = [
  {
    id: 'eastside-urban-greenhouse',
    title: 'Eastside Cedar Garden & Greenhouse',
    category: 'Sustainability',
    district: 'Eastside District',
    status: 'Active',
    summary:
      'Transforming three vacant corner lots into 42 raised cedar beds and a solar-heated winter propagation house.',
    description:
      'Launched in spring 2026 by 65 neighborhood volunteers, the Eastside Cedar Garden supplies fresh greens year-round to local families and serves as an outdoor classroom for elementary science classes.',
    impactMetric: '4,800 lbs harvested in 2026',
    volunteersCount: 64,
    volunteersNeeded: 80,
    hoursLogged: 1920,
    coordinator: 'Maya Lin-Okafor',
    schedule: 'Saturdays · 9:00 AM – 1:00 PM',
    image: GMAD_IMAGES.communityGarden,
    imageAlt: 'Volunteers building cedar garden beds in the Eastside Community Garden',
    highlights: [
      '42 wheelchair-accessible raised cedar beds built from reclaimed timber',
      'Rainwater catchment barrels capturing 3,200 gallons per month',
      'Zero-cost weekly harvest stand open every Sunday morning',
    ],
  },
  {
    id: 'saturday-code-design-lab',
    title: 'Saturday Youth Code & Design Lab',
    category: 'Youth & Education',
    district: 'Central Library Annex',
    status: 'Active',
    summary:
      'Weekly hands-on mentorship pairing local technologists and architects with high school students.',
    description:
      'Students spend 12-week cohorts designing civic tools, neighborhood transit maps, and community websites alongside practicing mentors, graduating with portfolio projects and paid summer internships.',
    impactMetric: '118 students mentored this year',
    volunteersCount: 28,
    volunteersNeeded: 35,
    hoursLogged: 1340,
    coordinator: 'Hannah Mercer',
    schedule: 'Saturdays · 10:30 AM – 2:00 PM',
    image: GMAD_IMAGES.youthMentorship,
    imageAlt: 'Mentor guiding teenagers with laptops and design sketches around an oak table',
    highlights: [
      '1:4 mentor-to-student ratio with loaned laptops provided free of charge',
      '94% cohort completion rate across three annual terms',
      '19 local tech and design employers offering summer apprenticeships',
    ],
  },
  {
    id: 'good-neighbor-food-hub',
    title: 'Good Neighbor Mobile Produce Hub',
    category: 'Food Security',
    district: 'Harbor & South Ward',
    status: 'Active',
    summary:
      'Connecting regional family farms directly with neighborhood pop-up pantries every Wednesday and Saturday.',
    description:
      'Our volunteer logistics team collects surplus organic harvests from six county farms and distributes curated fresh produce crates across three transit-accessible community hubs.',
    impactMetric: '1,250 households served monthly',
    volunteersCount: 52,
    volunteersNeeded: 60,
    hoursLogged: 2480,
    coordinator: 'Michael Vance',
    schedule: 'Wednesdays & Saturdays · 8:00 AM – 12:00 PM',
    image: GMAD_IMAGES.neighborhoodCare,
    imageAlt: 'Volunteers packing fresh organic vegetables into wooden crates at the food hub',
    highlights: [
      'Direct partnerships with 6 regional sustainable farms within 40 miles',
      'Zero single-use plastic packaging—reusable wooden and canvas crates',
      'Culturally diverse staple produce selected with resident advisory boards',
    ],
  },
  {
    id: 'harmony-creek-revitalization',
    title: 'Harmony Creek Trail & Pocket Parks',
    category: 'Civic Action',
    district: 'Westgate Corridor',
    status: 'Active',
    summary:
      'Restoring 2.4 miles of creekfront walkway with native shade trees, seating benches, and solar path lighting.',
    description:
      'Working alongside municipal arborists, GMAD volunteers clear invasive brush, install permeable stone paths, and host monthly family stewardship walks along Harmony Creek.',
    impactMetric: '340 native trees planted',
    volunteersCount: 91,
    volunteersNeeded: 100,
    hoursLogged: 3110,
    coordinator: 'David Morales',
    schedule: '1st & 3rd Sundays · 9:30 AM – 1:30 PM',
    image: GMAD_IMAGES.civicGathering,
    imageAlt: 'Neighbors and families gathered on sunlit stone steps for neighborhood kickoff',
    highlights: [
      '340 drought-tolerant oaks, redbuds, and sycamores planted and tagged',
      '18 custom cedar resting benches crafted by local woodworking volunteers',
      '82% reduction in stormwater runoff along the lower creek bank',
    ],
  },
  {
    id: 'senior-digital-bridge',
    title: 'Senior Tech & Companionship Circle',
    category: 'Youth & Education',
    district: 'Oakridge Commons',
    status: 'Upcoming',
    summary:
      'Intergenerational drop-in clinics helping older residents navigate telehealth, transit apps, and digital banking.',
    description:
      'Trained high school and college volunteers host relaxed coffee mornings at Oakridge Commons, pairing practical one-on-one digital guidance with neighborhood storytelling.',
    impactMetric: 'Launching January 2027 · 40 spots open',
    volunteersCount: 16,
    volunteersNeeded: 30,
    hoursLogged: 210,
    coordinator: 'Amara Mensah',
    schedule: 'Tuesdays · 10:00 AM – 12:00 PM',
    highlights: [
      'Printed large-type quick-reference guides tailored for each resident',
      'Dedicated scam-prevention and privacy checkups at every session',
      'Bilingual support available in English, Spanish, and Mandarin',
    ],
  },
  {
    id: 'winter-coat-warmth-network',
    title: 'Neighborhood Winter Warmth Exchange',
    category: 'Food Security',
    district: 'Northside Station',
    status: 'Completed',
    summary:
      'Annual community drive collecting, repairing, and distributing insulated winter coats and thermal kits.',
    description:
      'In November 2026, local tailors and GMAD volunteers repaired zippers, cleaned donated outerwear, and hosted a welcoming pop-up fitting boutique for families across Northside.',
    impactMetric: '920 winter kits distributed',
    volunteersCount: 48,
    volunteersNeeded: 48,
    hoursLogged: 860,
    coordinator: 'Elena Rostova',
    schedule: 'Completed November 2026',
    highlights: [
      '920 insulated coats, boots, and wool sets distributed free of charge',
      '14 volunteer seamstresses repaired 210 donated garments to like-new quality',
      'Remaining inventory transferred to two partner family shelters',
    ],
  },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-dec-12',
    title: 'Saturday Youth Code & Design Showcase',
    date: '2026-12-12',
    startTime: '10:30 AM',
    endTime: '1:30 PM',
    location: 'Central Library Annex, Room 2B',
    district: 'Central District',
    category: 'Youth Workshop',
    description:
      'Fall cohort students present their neighborhood mapping apps and community websites to parents, mentors, and local civic partners.',
    host: 'Hannah Mercer',
    spotsTotal: 45,
    spotsTaken: 34,
    projectId: 'saturday-code-design-lab',
  },
  {
    id: 'evt-dec-16',
    title: 'Midweek Fresh Produce Sorting & Packing',
    date: '2026-12-16',
    startTime: '8:30 AM',
    endTime: '11:30 AM',
    location: 'Good Neighbor Hub, 412 Elm St',
    district: 'Harbor Ward',
    category: 'Food Drive',
    description:
      'Morning volunteer shift unloading farm crates, assembling 200 family produce boxes, and prepping afternoon mobile deliveries.',
    host: 'Michael Vance',
    spotsTotal: 24,
    spotsTaken: 17,
    projectId: 'good-neighbor-food-hub',
  },
  {
    id: 'evt-dec-19',
    title: 'Winter Greenhouse Frame Build',
    date: '2026-12-19',
    startTime: '9:00 AM',
    endTime: '1:00 PM',
    location: 'Eastside Cedar Garden, 18th & Pine',
    district: 'Eastside District',
    category: 'Volunteer Build',
    description:
      'Join our carpentry and gardening crew to assemble polycarbonate cold-frames and mulch winter beds. Gloves, tools, and hot cider provided.',
    host: 'Maya Lin-Okafor',
    spotsTotal: 35,
    spotsTaken: 26,
    projectId: 'eastside-urban-greenhouse',
  },
  {
    id: 'evt-dec-22',
    title: 'Year-End Chapter Town Hall & Potluck',
    date: '2026-12-22',
    startTime: '6:00 PM',
    endTime: '8:30 PM',
    location: 'Oakridge Community Hall',
    district: 'Oakridge Commons',
    category: 'Town Hall',
    description:
      'Open community gathering reviewing 2026 neighborhood milestones, transparent budget reports, and voting on 2027 project proposals.',
    host: 'Amara Mensah',
    spotsTotal: 120,
    spotsTaken: 88,
  },
  {
    id: 'evt-dec-27',
    title: 'Harmony Creek Winter Stewardship Walk',
    date: '2026-12-27',
    startTime: '10:00 AM',
    endTime: '12:30 PM',
    location: 'Westgate Trailhead Steps',
    district: 'Westgate Corridor',
    category: 'Volunteer Build',
    description:
      'Family-friendly trail inspection, young tree stake reinforcement, and litter sweep along the 2.4-mile Harmony Creek path.',
    host: 'David Morales',
    spotsTotal: 40,
    spotsTaken: 19,
    projectId: 'harmony-creek-revitalization',
  },
  {
    id: 'evt-jan-09',
    title: '2027 Volunteer Orientation & Coffee',
    date: '2027-01-09',
    startTime: '9:30 AM',
    endTime: '11:00 AM',
    location: 'GMAD Central Hub, 210 Market Ave',
    district: 'Central District',
    category: 'Town Hall',
    description:
      'New to GMAD? Meet chapter coordinators, tour our tool library, and match your interests with active winter projects.',
    host: 'Amara Mensah',
    spotsTotal: 50,
    spotsTaken: 21,
  },
  {
    id: 'evt-jan-12',
    title: 'Senior Digital Bridge Kickoff Clinic',
    date: '2027-01-12',
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    location: 'Oakridge Commons Lounge',
    district: 'Oakridge Commons',
    category: 'Youth Workshop',
    description:
      'Inaugural intergenerational tech clinic pairing student volunteers with older neighbors for smartphone and telehealth setup.',
    host: 'Amara Mensah',
    spotsTotal: 30,
    spotsTaken: 18,
    projectId: 'senior-digital-bridge',
  },
  {
    id: 'evt-jan-16',
    title: 'Harbor Ward Winter Pantry Distribution',
    date: '2027-01-16',
    startTime: '8:00 AM',
    endTime: '12:00 PM',
    location: 'Good Neighbor Hub, 412 Elm St',
    district: 'Harbor Ward',
    category: 'Food Drive',
    description:
      'Saturday fresh harvest market and home-delivery dispatch serving 300 local households.',
    host: 'Michael Vance',
    spotsTotal: 28,
    spotsTaken: 14,
    projectId: 'good-neighbor-food-hub',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'amara-mensah',
    name: 'Amara Mensah',
    role: 'Executive Director & Co-Founder',
    chapter: 'Central Chapter',
    bio: 'Former urban planner with 12 years leading grassroots neighborhood land trusts and civic partnerships.',
    initials: 'AM',
  },
  {
    id: 'david-morales',
    name: 'David Morales',
    role: 'Director of Civic Infrastructure',
    chapter: 'Westgate Chapter',
    bio: 'Civil engineer overseeing trail builds, creek restoration, and shared municipal tool libraries.',
    initials: 'DM',
  },
  {
    id: 'maya-lin-okafor',
    name: 'Maya Lin-Okafor',
    role: 'Urban Agriculture Lead',
    chapter: 'Eastside Chapter',
    bio: 'Master gardener and community organizer coordinating 42 raised beds and youth ecology workshops.',
    initials: 'ML',
  },
  {
    id: 'michael-vance',
    name: 'Michael Vance',
    role: 'Food Systems Coordinator',
    chapter: 'Harbor Chapter',
    bio: 'Connects six regional sustainable farms with three neighborhood distribution hubs every week.',
    initials: 'MV',
  },
];

export const CORE_PILLARS = [
  {
    number: '01.',
    title: 'Neighborhood-Led Design',
    description:
      'Every GMAD project begins with a listening session on local blocks. Residents set priorities, co-design spaces, and steward outcomes long after launch.',
  },
  {
    number: '02.',
    title: 'Practical Youth Mentorship',
    description:
      'We pair high schoolers with carpenters, coders, growers, and civic planners so young neighbors build tangible skills alongside trusted mentors.',
  },
  {
    number: '03.',
    title: 'Circular Local Sustainability',
    description:
      'From reclaimed cedar garden beds to surplus farm produce hubs, we build closed-loop systems that keep resources circulating within our wards.',
  },
  {
    number: '04.',
    title: 'Radical Transparency',
    description:
      'Volunteer hours, farm weights, and chapter budgets are published openly at every quarterly town hall so every supporter sees real impact.',
  },
];
