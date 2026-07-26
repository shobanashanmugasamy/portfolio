/* ==========================================================
   ARTICLES DATA
   Portfolio of Shobana Shanmugasamy
========================================================== */

const articles = [

    /* ======================================================
       FEATURED REPORTING
    ====================================================== */

    {
        id: 1,

        slug: "bc-family-doctors-day",

        featured: true,

        publication: "Medium",

        beat: "Health",

        categories: ["Health", "Public Policy"],

        title: "May 19: B.C. Family Doctors Day — Reforms and Initiatives Bring Hope, but Challenges Remain",

        date: "2025-05-19",

        image: "assets/images/doctors.jpg",

        summary:
            "A solutions journalism feature examining British Columbia's family doctor shortage through policy analysis, interviews, and healthcare reform.",

        url: "https://medium.com/@shobanawillshine/may-19-b-c-family-doctors-day-reforms-and-initiatives-bring-hope-but-challenges-remain-4065675e4b64"
    },

    {
        id: 2,

        slug: "stanley-park-tree-removal",

        featured: true,

        publication: "The Ubyssey",

        beat: "Environment",

        categories: ["Environment & Wildlife"],

        title: "Stanley Park Tree Removal: Balancing Conservation and Public Safety",

        date: "2025-03-01",

        image: "assets/images/stanley-park.jpg",

        summary:
            "Field reporting examining the Stanley Park tree removal debate through interviews with scientists, city officials, and residents.",

        url: "https://medium.com/@shobanawillshine/vancouver-faces-push-back-on-accelerated-stanley-park-tree-removal-2fd17026eee7"
    },

    {
        id: 3,

        slug: "louisa-bridgman-accessibility",

        featured: true,

        publication: "North Shore News",

        beat: "Communities",

        categories: ["Communities", "Accessibility"],

        title: "North Vancouver Woman Earns Award for Her Courage Advocating for People with Disabilities",

        date: "2025-06-03",

        image: "assets/images/disability.jpg",

        summary:
            "A profile of disability advocate Louisa Bridgman highlighting accessibility challenges and community advocacy.",

        url: "https://www.nsnews.com/local-news/north-vancouver-woman-earns-award-for-her-courage-advocating-for-people-with-disabilites-10769264"
    },

    /* ======================================================
       NORTH SHORE NEWS
    ====================================================== */

    {
        id: 4,

        slug: "belle-isle-park-upgrade",

        featured: false,

        publication: "North Shore News",

        beat: "Communities",

        categories: ["Communities"],

        title: "North Vancouver's Belle Isle Park Gets a Major Upgrade",

        date: "2025-06-20",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/in-the-community/north-vancouvers-belle-isle-park-gets-a-major-upgrade-10877139"
    },

    {
        id: 5,

        slug: "cancer-detection-app",

        featured: false,

        publication: "North Shore News",

        beat: "Health",

        categories: ["Health", "Technology"],

        title: "North Vancouver Student's Cancer Detection App Finalist in Apple Developer Challenge",

        date: "2025-06-24",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-news/north-vancouver-students-cancer-detection-app-asasfagfasf-finalist-in-apple-developer-challenge-10885954"
    },

    {
        id: 6,

        slug: "girls-engineering-camp",

        featured: false,

        publication: "North Shore News",

        beat: "Education",

        categories: ["Education"],

        title: "North Vancouver Camp Aims to Help Girls Break into the Engineering World",

        date: "2025-05-26",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/in-the-community/north-vancouver-camp-aims-to-help-girls-break-into-the-engineering-world-10727412"
    },

    {
        id: 7,

        slug: "griffin-art-projects",

        featured: false,

        publication: "North Shore News",

        beat: "Arts & Culture",

        categories: ["Arts & Culture"],

        title: "North Van's Griffin Art Projects Celebrates 10 Years of Championing Local Arts Scene",

        date: "2025-06-10",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-arts/north-vans-griffin-art-projects-celebrates-10-years-of-championing-local-arts-scene-10818379"
    },

    {
        id: 8,

        slug: "literary-conference",

        featured: false,

        publication: "North Shore News",

        beat: "Arts & Culture",

        categories: ["Arts & Culture"],

        title: "Literary Conference Coming to North Vancouver Brings Authors and Publishers Together",

        date: "2025-05-20",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-arts/literary-conference-coming-to-north-vancouver-brings-authors-and-publishers-together-10693579"
    },
    {
        id: 9,

        slug: "north-shore-seniors-information",

        featured: false,

        publication: "North Shore News",

        beat: "Communities",

        categories: ["Communities"],

        title: "This One Stop Provides North Shore Seniors with All the Information They Need",

        date: "2025-05-29",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/in-the-community/this-one-stop-provides-north-shore-seniors-with-all-the-information-they-need-10741459"
    },

    {
        id: 10,

        slug: "robotics-world-championship",

        featured: false,

        publication: "North Shore News",

        beat: "Education",

        categories: ["Education", "Technology"],

        title: "West Vancouver Robotics Program Scores Well at World Championship",

        date: "2025-07-31",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-news/west-vancouver-robotics-program-scores-well-at-world-championship-11163094"
    },

    {
        id: 11,

        slug: "public-art-community-centre",

        featured: false,

        publication: "North Shore News",

        beat: "Arts & Culture",

        categories: ["Arts & Culture"],

        title: "Public Art Pieces Add Whimsy to New North Vancouver Community Centre",

        date: "2025-06-12",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-arts/public-art-pieces-add-whimsy-to-new-north-vancouver-community-centre-10829924"
    },

    {
        id: 12,

        slug: "outdoor-movie-series",

        featured: false,

        publication: "North Shore News",

        beat: "Arts & Culture",

        categories: ["Arts & Culture"],

        title: "North Vancouver Outdoor Movie Series Goes Sci-Fi This Year",

        date: "2025-06-13",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/local-arts/north-vancouver-outdoor-movie-series-goes-sci-fi-this-year-10831865"
    },

    {
        id: 13,

        slug: "north-shore-authors-collection",

        featured: false,

        publication: "North Shore News",

        beat: "Arts & Culture",

        categories: ["Arts & Culture"],

        title: "Calling All Writers: Applications Open for North Shore Authors Collection",

        date: "2025-06-06",

        image: "",

        summary: "",

        url: "https://www.nsnews.com/in-the-community/calling-all-writers-applications-open-for-north-shore-authors-collection-10791027"
    },

    /* ======================================================
       THE UBYSSEY
    ====================================================== */

    {
        id: 14,

        slug: "guangyu-wang",

        featured: false,

        publication: "The Ubyssey",

        beat: "Research",

        categories: ["Research"],

        title: "Dr. Guangyu Wang believes forests are for the people",

        date: "2025-04-01",

        image: "",

        summary: "",

        url: "https://ubyssey.ca/features/guangyu-wang/"
    },

    {
        id: 15,

        slug: "eli-puterman",

        featured: false,

        publication: "The Ubyssey",

        beat: "Health",

        categories: ["Health", "Research"],

        title: "Eli Puterman explores avenues to reduce stress — mentally and physically",

        date: "2025-04-15",

        image: "",

        summary: "",

        url: "https://ubyssey.ca/features/eli-puterman/"
    },

    {
        id: 16,

        slug: "water-together-documentary",

        featured: false,

        publication: "The Ubyssey",

        beat: "Environment",

        categories: ["Environment & Wildlife"],

        title: "Water, Together is empowering communities to be heroes in their water stories",

        date: "2025-04-20",

        image: "",

        summary: "",

        url: "https://ubyssey.ca/research/water-together-documentary/"
    },

    /* ======================================================
       MEDIUM
    ====================================================== */

    {
        id: 17,

        slug: "bc-family-doctors-day-medium",

        featured: false,

        publication: "Medium",

        beat: "Health",

        categories: ["Health", "Public Policy"],

        title: "May 19: B.C. Family Doctors Day — Reforms and Initiatives Bring Hope, but Challenges Remain",

        date: "2025-05-19",

        image: "",

        summary: "",

        url: "https://medium.com/@shobanawillshine/may-19-b-c-family-doctors-day-reforms-and-initiatives-bring-hope-but-challenges-remain-4065675e4b64"
    },
{
    id: 18,

    slug: "india-solar-milestones",

    featured: false,

    publication: "Medium",

    beat: "Environment",

    categories: ["Environment", "Energy", "Climate"],

    title: "India's Solar Milestones and Market Defences: Will the Bright Spell Continue?",

    date: "2025-06-01",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/indias-solar-milestones-and-market-defences-will-the-bright-spell-continue-1b63d746503e"
},

{
    id: 19,

    slug: "stanley-park-tree-removal",

    featured: false,

    publication: "Medium",

    beat: "Environment",

    categories: ["Environment", "Communities"],

    title: "Vancouver Faces Push Back on Accelerated Stanley Park Tree Removal",

    date: "2025-06-02",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/vancouver-faces-push-back-on-accelerated-stanley-park-tree-removal-2fd17026eee7"
},

{
    id: 20,

    slug: "from-ground-zero-review",

    featured: false,

    publication: "Medium",

    beat: "Arts & Culture",

    categories: ["Arts & Culture", "Film"],

    title: "Shortlisted Entry for 97th Academy Awards: 'From Ground Zero' — A Masterpiece That Moves Hearts and Minds",

    date: "2025-06-03",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/shortlisted-entry-for-97th-academy-awards-from-ground-zero-a-masterpiece-that-moves-hearts-and-d82a1ba94b13"
},

{
    id: 21,

    slug: "arctic-geopolitics",

    featured: false,

    publication: "Medium",

    beat: "Public Policy",

    categories: ["Public Policy", "Climate", "International Affairs"],

    title: "A Tangle of Geopolitics, Geo-economics and Climate Change: The Arctic Region",

    date: "2025-06-04",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/a-tangle-of-geo-politics-geo-economics-and-climate-change-arctic-region-07f5efc5a119"
},

{
    id: 22,

    slug: "us-immigration-election-2024",

    featured: false,

    publication: "Medium",

    beat: "Public Policy",

    categories: ["Public Policy", "Politics"],

    title: "U.S. Immigration and Elections 2024: A Closer Look",

    date: "2025-06-05",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/us-immigration-and-elections-2024-a-closer-look-8017a71b0664"
},

{
    id: 23,

    slug: "akbar-statecraft",

    featured: false,

    publication: "Medium",

    beat: "History",

    categories: ["History"],

    title: "Mughal Emperor Akbar: The Boy King Who Mastered the Game of Statecraft and Diplomacy",

    date: "2025-06-06",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/mughal-emperor-akbar-the-boy-king-who-mastered-the-game-of-statecraft-and-diplomacy-c18adb3e67cc"
},

{
    id: 24,

    slug: "one-planet-for-all",

    featured: false,

    publication: "Medium",

    beat: "Environment",

    categories: ["Environment", "Climate"],

    title: "One Planet for All",

    date: "2025-06-07",

    image: "",

    summary: "",

    url: "https://medium.com/@shobanawillshine/one-planet-for-all-70c2b70e5876"
},

];



/* ======================================================
   SORT
====================================================== */

articles.sort((a, b) => new Date(b.date) - new Date(a.date));



/* ======================================================
   DERIVED COLLECTIONS
====================================================== */

const featuredArticles = articles.filter(article => article.featured);

const archiveArticles = articles.filter(article => !article.featured);
