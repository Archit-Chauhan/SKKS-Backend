/**
 * The initial site content — REAL content extracted from skksvidyamandir.org,
 * shaped to match the approved design. Used to seed both `draft` and `published`.
 *
 * Field conventions:
 *  - Rich-text fields (hero.description, about.body, mission.quote, donate.intlText)
 *    hold sanitized HTML and are rendered with dangerouslySetInnerHTML.
 *  - Plain heading fields may contain a single *emphasis* pair, e.g.
 *    "keeps a child *in school*", which the UI renders as an <em> accent.
 *  - Repeatable items each carry a stable string `id` (used as the React/dnd-kit key).
 *  - Bank / account details are NOT here — they are hardcoded in the Donate
 *    component because they are sensitive and must not be editable via the CMS.
 */

const IMG = 'https://skksvidyamandir.org/images';

const defaultContent = {
  hero: {
    eyebrow: 'A not-for-profit village school',
    eyebrowDeva: 'सरस्वती विद्या मंदिर',
    title: "Educating rural India's *daughters*, since 2018.",
    description:
      '<p>In Village Kanauja near Muradnagar, Ghaziabad, we bring affordable, values-based education to children of the village — especially the girl child — funded entirely by the goodwill of donors.</p>',
    ctaPrimaryText: 'Support a child',
    ctaSecondaryText: 'Read our story',
    photoUrl: `${IMG}/SKKS_school_building.jpeg`,
    photoCaption: 'The school in Kanauja — four floors, sixteen rooms, built 2018.',
    stats: [
      { id: 'stat-students', num: '300+', label: 'Students enrolled' },
      { id: 'stat-staff', num: '25', label: 'Teachers & staff' },
      { id: 'stat-rooms', num: '16', label: 'Classrooms' },
      { id: 'stat-floors', num: '4', label: 'Floors, built 2018' },
    ],
  },

  about: {
    eyebrow: 'About the school',
    heading: "A village school built on *society's goodwill*.",
    photoUrl: `${IMG}/gallery_2.jpg`,
    photoTagDeva: 'समाज के सहयोग से',
    body:
      '<p>SKKS Saraswati Vidya Mandir stands in Village Kanauja near Muradnagar, Ghaziabad (Delhi NCR), U.P. — 25 km north of New Delhi. The school opened in January 2018 in a building of four floors and sixteen rooms. In its first academic year, 2018–19, three hundred students enrolled, and a team of twenty-five teachers and staff came together to teach them. Following a CBSE curriculum, it teaches classes from Nursery to Class VIII.</p>' +
      '<p>The school is <strong>strictly not-for-profit</strong> and supported by the community. Its management is a volunteer team of educationalists, chartered accountants, lawyers, engineers and social workers. The project runs entirely on donations — no government financial assistance is taken — under the guidance of Vidya Bharati Akhil Bhartiya Shiksha Sansthan.</p>',
    founderTag: 'Founded & run by a volunteer management trust.',
    founderNote: 'Founder & trustee details to be added by the school.',
  },

  mission: {
    eyebrow: 'Our mission',
    // Verbatim Vidya Bharati mission statement (kept exactly as on the source site).
    quote:
      '<p>To develop a National System of Education which would help building a generation of young men and women that is committed to Hindutva and infused with patriotic fervor; physically, vitally, mentally and spiritually fully developed; capable of successfully facing challenges of life; dedicated to the service of those of our brothers and sisters who dwell in villages, forests, caves and slums…</p>',
    quoteAttribution: 'The guiding mission of Vidya Bharati',
    principlesHeading: 'What we hold to',
    principles: [
      { id: 'pr-service', title: 'Selfless service.', body: 'Strictly not-for-profit — no dividends, only children.' },
      { id: 'pr-afford', title: 'Affordable to all.', body: 'Education within reach of every sector of society.' },
      { id: 'pr-culture', title: 'Rooted in culture.', body: 'Learning grounded in Indian culture and values.' },
      { id: 'pr-quality', title: 'Quality, uncompromised.', body: 'Modern teaching, with no shortcuts on standards.' },
      { id: 'pr-parents', title: 'Every parent, personally.', body: 'Direct, personal interaction with each family.' },
      { id: 'pr-governed', title: 'Guided by Vidya Bharati.', body: 'Governed within a trusted national framework.' },
    ],
    factsHeading: 'By the facts',
    factsMini: [
      { id: 'fact-idrf', value: 'Since 2018', label: 'IDRF partner' },
      { id: 'fact-girl', value: 'Girl child', label: 'Primary focus' },
      { id: 'fact-vb', value: 'Vidya Bharati', label: 'Governed by' },
      { id: 'fact-80g', value: '80G', label: 'Tax-deductible' },
      { id: 'fact-aid', value: 'Zero', label: 'Government aid' },
      { id: 'fact-rural', value: 'Rural U.P.', label: 'Kanauja, Ghaziabad' },
    ],
  },

  activities: {
    eyebrow: 'School life',
    heading: "Even a pandemic couldn't stop the celebrating.",
    lede:
      'These moments were held through 2020, many of them virtually — so learning, festivals and togetherness carried on regardless.',
    items: [
      {
        id: 'act-independence',
        featured: true,
        date: '15 August 2020 · Independence Day',
        title: 'Flags, poems and fancy dress — from home.',
        description:
          'Flag hoisting was held in the school premises with limited teachers and staff and every precaution in place. Students celebrated virtually, with online poem recitation, drawing and fancy-dress competitions.',
        photoUrl: `${IMG}/ind_day.png`,
      },
      {
        id: 'act-teachers',
        featured: false,
        date: "5 September 2020 · Teacher's Day",
        title: 'Gratitude, shared online.',
        description:
          'Students thanked their teachers with poems, drawings and songs shared over the internet. The teachers were felicitated in a brief ceremony.',
        photoUrl: `${IMG}/teachers_day.png`,
      },
      {
        id: 'act-yoga',
        featured: false,
        date: '21 June 2020 · Yoga Day',
        title: 'Asanas at home.',
        description:
          'Students performed yoga asanas from their homes and shared the performances online with the school fraternity.',
        photoUrl: `${IMG}/yoga_day.png`,
      },
      {
        id: 'act-childlabour',
        featured: false,
        date: 'Social awareness',
        title: '“No to Child Labour.”',
        description:
          'A poster-making competition carried a simple message — every child belongs in a classroom, never at work.',
        photoUrl: `${IMG}/social_activity.png`,
      },
      {
        id: 'act-earthday',
        featured: false,
        date: 'Environment',
        title: 'World Earth Day.',
        description:
          'Students marked Earth Day with green activities and awareness — learning to care for their village and its surroundings.',
        photoUrl: `${IMG}/environment.png`,
      },
    ],
  },

  gallery: {
    eyebrow: 'Gallery',
    heading: 'Moments from our classrooms.',
    lede: 'Everyday life at Kanauja — children learning, playing and growing up together.',
    images: [
      { id: 'g1', url: `${IMG}/gallery_1.jpg`, alt: 'Students gathered at the school', span: 'wide' },
      { id: 'g2', url: `${IMG}/gallery_2.jpg`, alt: 'Children in class', span: '' },
      { id: 'g3', url: `${IMG}/gallery_3.jpg`, alt: 'A classroom activity', span: 'tall' },
      { id: 'g4', url: `${IMG}/gallery_4.jpg`, alt: 'Students at the school', span: '' },
      { id: 'g5', url: `${IMG}/gallery_5.jpg`, alt: 'A school gathering', span: '' },
      { id: 'g6', url: `${IMG}/gallery_6.jpg`, alt: 'Children of the village school', span: 'wide' },
    ],
  },

  donate: {
    eyebrow: 'Support our children',
    heading: 'Your gift keeps a rural child *in school*.',
    lede:
      'SKKS runs on donations alone — no government aid. Give from within India (80G tax-deductible) or from abroad through IDRF.',
    // International / IDRF panel (editable). The India bank-transfer panel is
    // hardcoded in the Donate component (sensitive account details).
    intlHeading: 'Give in USD via IDRF',
    intlText:
      '<p>Donate through IDRF — the India Development and Relief Fund, a US 501(c)(3) non-profit. When giving, designate your gift to <strong>“SKKS Vidya Mandir, UP.”</strong></p>',
    intlDonateText: 'Donate via IDRF',
    intlDonateUrl: 'https://donatenow.networkforgood.org/IDRF?code=WebsIteDonatoOnline',
    intlAddress:
      'India Development and Relief Fund (IDRF)\n5821 Mossrock Drive\nNorth Bethesda, MD 20852, USA',
  },

  contact: {
    eyebrow: 'Get in touch',
    heading: 'Come and visit us in Kanauja.',
    address:
      'Village Kanauja, near Muradnagar,\nGhaziabad (Delhi NCR), U.P., India\n25 km north of New Delhi',
    phone: '', // placeholder — school to fill in via admin
    email: '', // placeholder — school to fill in via admin
  },

  footer: {
    description:
      'A not-for-profit village school educating rural children — especially the girl child — since 2018. Run entirely on donations, under the guidance of Vidya Bharati.',
    copyrightText: '© 2026 SKKS Saraswati Vidya Mandir · Not-for-profit · Donation-funded',
    governanceText: 'Governed by Vidya Bharati Akhil Bhartiya Shiksha Sansthan',
  },
};

module.exports = { defaultContent };
