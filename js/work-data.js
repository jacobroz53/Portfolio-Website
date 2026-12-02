/* =============================================================================
   WORK DATA  —  js/work-data.js
   This is the only file you touch to add, edit, or reorder work tiles.
   Nothing here requires editing index.html.

   ---------------------------------------------------------------------------
   COPY-PASTE TEMPLATE for a new tile (drop it inside copywriting[] or passion[]):

     {
       id: 'unique-slug',                 // any unique string, lowercase-with-dashes
       eyebrow: 'Category or format',     // small label at the top of the tile
       title: 'The project name',         // tile headline
       summary: 'One or two lines that make someone want to click.',
       footnote: 'Year · Format',         // small text bottom-left of the tile
       placeholder: true,                 // true shows a [PLACEHOLDER] chip — set false for real work
       tags: ['Tag one', 'Tag two'],      // optional; shown as pills in the detail sheet
       meta: [                            // optional; the key/value table in the sheet
         { label: 'Role',  value: 'Copywriter' },
         { label: 'Year',  value: '2026' }
       ],
       body: [                            // the detail sheet's paragraphs, in order
         'First paragraph.',
         { heading: 'The problem' },      // an object with `heading` renders a small section label
         'Paragraph under that heading.',
         { list: ['Bullet one', 'Bullet two'] },  // an object with `list` renders a bulleted list
         { caption: {                            // a writing sample, shown as a card
             school: 'Label above the sample',   //   small uppercase label (optional)
             image: 'img/collegiate/uof-1.jpg',  // optional photo for the post
             alt: 'What the photo shows.',        // required whenever image is set
             text: 'The caption itself.',
             featured: 'Product line, if there was one.',   // optional
             tags: '#hash #tags',                           // optional
             note: 'An aside under the sample.'             // optional
         } },
         { asset: {                              // a visual deliverable, full width
             image: 'img/collegiate/email-1.jpg',
             alt: 'What the asset shows.',
             label: 'Email banner',              // optional
             note: 'A line about the thinking.'  // optional
         } }
       ],

       // OPTIONAL: split a project across channels, which renders as tabs inside
       // the window. Each section takes the same block types as `body` above.
       // The first section is the one shown when the window opens.
       sections: [
         { id: 'email', label: 'Email', blocks: [ ...same block types as body... ] },
         { id: 'web',   label: 'Web',   blocks: [ ...same block types as body... ] }
       ],

       excerpt: {                         // optional pull-out block for actual sample copy
         label: 'Sample copy',
         lines: ['Subject line: ...', 'Body: ...']
       },
       link: null                         // or { label: 'Read the full case study', href: 'https://...' }
     },
   ---------------------------------------------------------------------------
   NOTE: tiles render in the order they appear below. Newest first is a good habit.
   ============================================================================= */

const WORK_DATA = {

  /* ===================== TAB 1 — COPYWRITING (default) ===================== */
  copywriting: [
    /* ---- REAL PROJECT: Foster Grant Collegiate social captions ----
       Caption blocks below use { caption: {...} } — see the template at the top
       of this file. To add more, copy any one of them. ---- */
    {
      id: 'foster-grant-collegiate',
      eyebrow: 'Foster Grant®',
      title: 'The Collegiate Collection',
      summary: 'A college sunglasses line in fifteen school colourways, launched across email, social and retail.',
      footnote: '15 schools · 3 channels',
      placeholder: false,

      /* The campaign's own key art, used on the tile. */
      media: {
        image: 'img/collegiate/key-art.jpg',
        alt: 'Foster Grant Collegiate Collection key art, set on a football field'
      },

      /* Campaign artwork at the top of the detail window, plus an accent sampled
         from the turf in it. Both optional — leave them out and a project gets
         the plain header. */
      hero: {
        image: 'img/collegiate/key-art.jpg',
        alt: 'Foster Grant Collegiate Collection campaign artwork, set on a football field'
      },
      accent: '#475724',

      tags: ['Instagram', 'Brand voice', 'Campaign', 'Consumer'],
      meta: [
        { label: 'Client', value: 'Foster Grant®' },
        { label: 'Role', value: 'Copywriter' },
        { label: 'Line', value: '15 schools, 2 frames' },
        { label: 'Channels', value: 'Email · Social · Web' }
      ],
      body: [
        'Foster Grant’s Collegiate line is one pair of sunglasses in fifteen school colourways. I wrote the launch voice across every channel it appeared in.',

        { heading: 'The problem' },
        'The efficient way to write this is one caption, recoloured fifteen times. It is also the way to get scrolled past. College fans do not respond to school-agnostic enthusiasm — they respond to their own vocabulary, and they can tell inside four words whether you have it.',

        { heading: 'The approach' },
        'Every caption is built on something only that fanbase would say out loud. Florida gets the Chomp. Arkansas gets a Hog Call loud enough to annoy a roommate. Wisconsin gets Jump Around at Camp Randall. LSU gets a whole sentence respelled in Cajun. The product appears in all fifty, but it is never what the caption is about.',
      ],

      /* ---- Channels. Each becomes a tab inside the project window. -------- */
      sections: [

        {
          id: 'email',
          label: 'Email',
          blocks: [
            'Two sends: one introducing the collection, one built for College Colors Day. Small formats, where a headline has about three words to earn the click.',

            { asset: {
              image: 'img/collegiate/email-2.jpg',
              alt: 'Collegiate Collection email banner reading “Are You Game-Day Ready?” over a football field',
              label: 'Collection launch',
              note: 'The headline asks a question the reader answers by clicking. “Anywhere, anytime” is doing the quiet work underneath — widening the product past Saturday afternoon, so it isn’t something you buy for one day a week.'
            } },

            { asset: {
              image: 'img/collegiate/email-1.jpg',
              alt: 'College Colors Day email banner reading “Warning: may cause extreme team spirit”',
              label: 'College Colors Day',
              note: 'Borrowing the form of a product warning label lets the enthusiasm land as a joke instead of a boast. Written sincerely — “show your team spirit!” — the same sentiment is unreadable.'
            } }
          ]
        },

        {
          id: 'social',
          label: 'Social',
          blocks: [
            'Fifty captions across fifteen schools and two frame styles. Every post followed one structure — hook, featured-product line, four hashtags — tight enough to hand to a social team, loose enough that no two read alike.',
            'Twenty-three of them, shown as delivered.',

        { caption: {
          school: 'Florida · Way',
          image: 'img/collegiate/uof-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Florida Gator Way sunglasses',
          text: 'notebooks: closed. Gator sunnies: on. Chomp chomp!!! 🐊',
          featured: 'Foster Grant® Collegiate Florida Gator Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGators #GatorNation #CollegeStudent',
          note: 'Shipped with a context note for the reviewers: “chomp” is something they say down there.'
        } },
        { caption: {
          school: 'Michigan State · Way',
          image: 'img/collegiate/msu-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Michigan State Spartans Way sunglasses',
          text: 'Sunnies on, laptop off, brain already at Spartan Stadium. Go Green!!! 💚🤍',
          featured: 'Foster Grant® Collegiate Michigan State Spartans Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGreen #SpartanNation #CollegeStudent'
        } },
        { caption: {
          school: 'Florida · Shield',
          image: 'img/collegiate/uof-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Florida Gator Shield sunglasses',
          text: 'Shield frames on, inside voice off, Gator mode activated. Let’s Go Gators!!! 🐊',
          featured: 'Foster Grant® Collegiate Florida Gator Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGators #GatorNation #GameDay'
        } },
        { caption: {
          school: 'Arkansas · Shield',
          image: 'img/collegiate/ark-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Arkansas Razorbacks Shield sunglasses',
          text: 'Roommate: “can you keep it down, I’m studying.” Me, mid-Hog Call: absolutely not 🐗',
          featured: 'Foster Grant® Collegiate Arkansas Razorbacks Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #WooPigSooie #Razorbacks #CollegeStudent'
        } },
        { caption: {
          school: 'Michigan · Way',
          image: 'img/collegiate/uom-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate University of Michigan Wolverines Way sunglasses',
          text: 'My GPA: on the rise. My Michigan pride: already maxed out. Go Blue!!! 〽️💛💙',
          featured: 'Foster Grant® Collegiate University of Michigan Wolverines Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoBlue #MichiganWolverines #CampusLife'
        } },
        { caption: {
          school: 'Alabama · Way',
          image: 'img/collegiate/alb-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Alabama Way sunglasses',
          text: 'Alabama shades on = Roll Tide to the barista, Roll Tide to my professor, Roll Tide to my group chat. There’s no off switch 🐘❤️',
          featured: 'Foster Grant® Collegiate Alabama Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #RollTide #BamaNation #CollegeStudent'
        } },
        { caption: {
          school: 'Florida · Way',
          image: 'img/collegiate/uof-3.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Florida Gator Way sunglasses',
          text: 'Gator sunnies on = I’m doing the Chomp at anyone who says hi. Sorry in advance 🐊',
          featured: 'Foster Grant® Collegiate Florida Gator Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGators #GatorNation #CollegeLife'
        } },
        { caption: {
          school: 'Wisconsin · Way',
          image: 'img/collegiate/wis-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Wisconsin Badgers Way sunglasses',
          text: 'Regular me: can’t dance. Badger sunnies me: Jump Around champion of Camp Randall 🦡❤️',
          featured: 'Foster Grant® Collegiate Wisconsin Badgers Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #OnWisconsin #Badgers #CampusLife'
        } },
        { caption: {
          school: 'Michigan State · Way',
          image: 'img/collegiate/msu-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Michigan State Spartans Way sunglasses',
          text: 'It’s 45° in East Lansing and I’ve still got Michigan State sunglasses on. That’s called having PRIORITIES 💚🤍',
          featured: 'Foster Grant® Collegiate Michigan State Spartans Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGreen #SpartanNation #CampusLife'
        } },
        { caption: {
          school: 'Kentucky · Way',
          image: 'img/collegiate/ken-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Kentucky Wildcat Way sunglasses',
          text: 'Regular me: “I’m not a morning person.” Kentucky sunglasses me: tailgate spot claimed by 8am 💙',
          featured: 'Foster Grant® Collegiate Kentucky Wildcat Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCats #BBN #CollegeStudent'
        } },
        { caption: {
          school: 'Texas A&M · Way',
          image: 'img/collegiate/tam-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Texas A&M Aggies Way sunglasses',
          text: 'Maroon frames, white temples, and a Howdy for literally everyone. The Aggie starter pack 👍',
          featured: 'Foster Grant® Collegiate Texas A&M Aggies Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GigEm #AggieNation #CollegeLife'
        } },
        { caption: {
          school: 'Kentucky · Way',
          image: 'img/collegiate/ken-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Kentucky Wildcat Way sunglasses',
          text: 'Midterm done, sunnies on, Kroger Field next. Now that’s what a good week 💙🤍',
          featured: 'Foster Grant® Collegiate Kentucky Wildcat Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCats #BigBlueNation #CampusLife'
        } },
        { caption: {
          school: 'LSU · Way',
          image: 'img/collegiate/lsu-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate LSU Tiger Way sunglasses',
          text: 'Me after one semester at LSU: “don’teaux forgeteaux your sunglasseaux.” My mom: “are you okay??” 💜💛',
          featured: 'Foster Grant® Collegiate LSU Tiger Way Unisex Sunglasses 😎',
          tags: '#FosterGrant #GeauxTigers #LSU #CollegeStudent'
        } },
        { caption: {
          school: 'Houston · Shield',
          image: 'img/collegiate/hou-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Houston Cougars Shield sunglasses',
          text: 'Homework done. Reward: Houston sun, red-gold shield, zero plans until kickoff ❤️🤍',
          featured: 'Foster Grant® Collegiate Houston Cougars Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCoogs #CoogNation #GameDay'
        } },
        { caption: {
          school: 'Wisconsin · Shield',
          image: 'img/collegiate/wis-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Wisconsin Badgers Shield sunglasses',
          text: 'Shield on = Badger mode activated. Side effects include losing your voice by halftime 🦡❤️',
          featured: 'Foster Grant® Collegiate Wisconsin Badgers Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #OnWisconsin #Badgers #CollegeLife'
        } },
        { caption: {
          school: 'Texas · Shield',
          image: 'img/collegiate/txs-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Texas Longhorns Shield sunglasses',
          text: 'They say everything’s bigger in Texas. This shield frame included. Hook ’em!!! 🤘🧡',
          featured: 'Foster Grant® Collegiate Texas Longhorns Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #HookEm #Longhorns #GameDay'
        } },
        { caption: {
          school: 'Houston · Shield',
          image: 'img/collegiate/hou-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Houston Cougars Shield sunglasses',
          text: 'Wearing my shades on the 50-yard line. Main character behavior. Go Coogs!!! 🐾',
          featured: 'Foster Grant® Collegiate Houston Cougars Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCoogs #UHCougars #CampusLife'
        } },
        { caption: {
          school: 'Michigan State · Shield',
          image: 'img/collegiate/msu-3.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Michigan State Spartans Shield sunglasses',
          text: 'Every Spartan needs a shield. mine just happens to have mirrored lenses. Go Green!!! 💚',
          featured: 'Foster Grant® Collegiate Michigan State Spartans Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGreen #MSU #GameDay'
        } },
        { caption: {
          school: 'Kentucky · Shield',
          image: 'img/collegiate/ken-3.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Kentucky Wildcat Shield sunglasses',
          text: 'Smiling this big because the shield matches the shirt and the shirt matches Kroger Field 💙🤍',
          featured: 'Foster Grant® Collegiate Kentucky Wildcat Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCats #BBN #CampusLife'
        } },
        { caption: {
          school: 'Michigan State · Shield',
          image: 'img/collegiate/msu-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Michigan State Spartans Shield sunglasses',
          text: 'Ancient Spartans carried shields into battle. I wear mine with a bracelet stack and a smile 💚✨',
          featured: 'Foster Grant® Collegiate Michigan State Spartans Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGreen #SpartanNation #CollegeLife'
        } },
        { caption: {
          school: 'Michigan · Shield',
          image: 'img/collegiate/uom-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate University of Michigan Wolverines Shield sunglasses',
          text: 'Putting on the gold shield frames like it’s a crown. Ann Arbor royalty 〽️💛',
          featured: 'Foster Grant® Collegiate University of Michigan Wolverines Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoBlue #UMich #CampusLife'
        } },
        { caption: {
          school: 'Arkansas · Shield',
          image: 'img/collegiate/ark-2.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Arkansas Razorbacks Shield sunglasses',
          text: 'Ozark sunsets are red and gold too. Guess the sunnies just get it 🌅🐗',
          featured: 'Foster Grant® Collegiate Arkansas Razorbacks Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #WooPigSooie #Razorbacks #GameDay'
        } },
        { caption: {
          school: 'Georgia · Shield',
          image: 'img/collegiate/geo-1.jpg',
          alt: 'Model wearing Foster Grant® Collegiate Georgia Bulldogs Shield sunglasses',
          text: 'Red sleeves, red shield, chin up. DawgNation doesn’t do shy 🐶❤️',
          featured: 'Foster Grant® Collegiate Georgia Bulldogs Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoDawgs #DawgNation #CollegeLife'
        } }
          ]
        },

        {
          id: 'web',
          label: 'Web',
          blocks: [
            'Product copy for FosterGrant.com and Walmart. Every listing has to carry the same mandated block — scratch and impact resistant, 100% UVA-UVB protection — and it appears almost word for word in all ten. So the only room left to write is at the edges.',
            'Which is where the school goes. Death Valley opens the LSU listing and “Geaux Tigers” closes it; Houston opens on “Whose house?”; Arkansas signs off with a Hog Call. One compliance spine, ten different front doors.',

            { product: {
              name: 'Foster Grant® Collegiate LSU Tiger Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-lsu-shield.jpg',
              alt: 'Foster Grant® Collegiate purple LSU Tiger shield sunglasses with gold mirrored lens',
              text: 'Make every day feel like a Saturday in Death Valley! These Foster Grant® Collegiate LSU Tiger Shield Unisex Sunglasses hit hard with a bold frame, purple-to-gold mirrored shield lens, and full wraparound coverage. Scratch and impact resistant lenses take everything the day throws down, and the mirror coating brings the shine. Bring the noise like the loudest house in college football and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready. Geaux Tigers.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Houston Cougars Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-hou-shield.jpg',
              alt: 'Foster Grant® Collegiate white Houston Cougars shield sunglasses with red-gold mirrored lens',
              text: 'Whose house? Coogs’ house! These Foster Grant® Collegiate Houston Cougars Shield Unisex Sunglasses hit hard with a clean white frame and a striking red-gold mirrored shield lens. Scratch and impact resistant lenses are built to keep up, and the bold look carries the quality Foster Grant is known for. Rep the Cougars from kickoff to the final whistle, and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready. Go Coogs.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Wisconsin Badgers Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-wis-shield.jpg',
              alt: 'Foster Grant® Collegiate red Wisconsin Badgers shield sunglasses with gold mirrored lens',
              text: 'Camp Randall, it’s go time! These Foster Grant® Collegiate Wisconsin Badgers Shield Unisex Sunglasses hit hard with a sleek red frame and full-coverage red-to-gold mirrored shield lens. Scratch and impact resistant lenses are built to keep up, and the sporty shape carries the quality Foster Grant is known for. Strap them on, bring that Jump Around energy wherever you go and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready. On, Wisconsin.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Auburn Tigers Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-aub-shield.jpg',
              alt: 'Foster Grant® Collegiate navy Auburn Tigers shield sunglasses with orange-gold mirrored lens',
              text: 'Auburn through and through! These Foster Grant® Collegiate Auburn Tigers Shield Unisex Sunglasses mean business. Navy frame, orange-gold mirrored shield lens, full wraparound coverage. Scratch and impact resistant lenses take the hits, the mirror coating brings the shine, and 100% UVA-UVB lens protection from the sun’s harmful rays has you covered. War Eagle. All in. Foster Grant.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Arkansas Razorbacks® Way Unisex Sunglasses',
              image: 'img/collegiate/pdp-ark-way.jpg',
              alt: 'Foster Grant® Collegiate red and white Arkansas Razorbacks Way sunglasses with mirrored lenses',
              text: 'Bleed Razorback® red every day with these Foster Grant® Collegiate Arkansas Razorbacks® Way Unisex Sunglasses. Red front, white arms, warm mirrored lenses. Built to back you up. Scratch and impact resistant lenses take whatever the day throws at them, and the mirror coating brings the shine. Pull them on, call the Hogs loud and proud, and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Florida Gator Way Unisex Sunglasses',
              image: 'img/collegiate/pdp-uof-way.jpg',
              alt: 'Foster Grant® Collegiate orange and blue Florida Gator Way sunglasses with blue mirrored lenses',
              text: 'Saturdays in The Swamp, all year long! These Foster Grant® Collegiate Florida Gator Way Unisex Sunglasses show up with a bright orange front, bold blue temples, and cool blue-mirrored lenses. Scratch and impact resistant lenses keep this classic shape ready for whatever the day throws down, and the mirror coating brings the shine. Carry that Gator pride from campus to the water’s edge and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. It’s a new era. Foster Grant has you game-day ready. Go Gators.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Kentucky Wildcat Way Unisex Sunglasses',
              image: 'img/collegiate/pdp-ken-way.jpg',
              alt: 'Foster Grant® Collegiate blue and white Kentucky Wildcat Way sunglasses with mirrored lenses',
              text: 'Big Blue Nation, this one’s for you! These Foster Grant® Collegiate Kentucky Wildcat Way Unisex Sunglasses come ready with a blue front, clean white temples, and crisp mirrored lenses. Scratch and impact resistant lenses keep this classic shape ready for whatever the day throws at you. Rep the Bluegrass State from the 859 and beyond and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready. Sky’s the limit. Go Cats.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Arkansas Razorbacks® Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-ark-shield.jpg',
              alt: 'Foster Grant® Collegiate red Arkansas Razorbacks shield sunglasses with red-gold mirrored lens',
              text: 'Razorback® red, front to back! These Foster Grant® Collegiate Arkansas Razorbacks® Shield Unisex Sunglasses go all in. Streamlined red frame, fiery red-gold mirrored shield lens, full wraparound coverage. Scratch and impact resistant lenses take the hits, the mirror coating brings the shine, and 100% UVA-UVB lens protection from the sun’s harmful rays has you covered. Wooo Pig Sooie®'
            } },

            { product: {
              name: 'Foster Grant® Collegiate USC Gamecocks Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-usc-shield.jpg',
              alt: 'Foster Grant® Collegiate garnet USC Gamecocks shield sunglasses with smoke mirrored lens',
              text: 'Williams-Brice, it’s go time! These Foster Grant® Collegiate USC Gamecocks Shield Unisex Sunglasses hit hard with a garnet frame, smoke mirrored shield lens, and full wraparound coverage. Scratch and impact resistant lenses are built to keep up, and the sleek shape carries the quality Foster Grant is known for. Ride that Sandstorm roar wherever you go and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready.'
            } },

            { product: {
              name: 'Foster Grant® Collegiate Georgia Bulldogs Shield Unisex Sunglasses',
              image: 'img/collegiate/pdp-geo-shield.jpg',
              alt: 'Foster Grant® Collegiate red Georgia Bulldogs shield sunglasses with warm mirrored lens',
              text: 'DawgNation, it’s go time! These Foster Grant® Collegiate Georgia Bulldogs Shield Unisex Sunglasses hit hard with a streamlined red frame, warm mirrored wraparound lens, and full coverage. Scratch and impact resistant lenses are built to keep up and the mirror coating brings the shine Foster Grant is known for. Bring that Between the Hedges energy wherever you go and let 100% UVA-UVB lens protection from the sun’s harmful rays have your back. Foster Grant has you game-day ready. Go Dawgs.'
            } }
          ]
        }

      ],
      excerpt: null,
      link: null
    },

    /* ---- REAL PROJECT: FGX brand portfolio ---- */
    {
      id: 'fgx-brand-range',
      eyebrow: 'FGX International',
      title: 'Thirty-one brands, thirty-one voices',
      summary: 'Licensed eyewear copy, where Disney, Rawlings and Betsey Johnson can land on the same desk in the same week and must not sound remotely alike.',
      footnote: '31 brands · 15 samples',
      placeholder: false,

      media: {
        image: 'img/fgx/tile.jpg',
        alt: 'Logos of brands written for at FGX International'
      },
      hero: {
        image: 'img/fgx/wall.jpg',
        alt: 'A wall of brand logos written for at FGX International'
      },
      accent: '#3b4a63',

      tags: ['Brand voice', 'Range', 'Ecommerce', 'Licensed'],
      meta: [
        { label: 'Company', value: 'FGX International' },
        { label: 'Role', value: 'Contract copywriter' },
        { label: 'Brands', value: '31' },
        { label: 'Category', value: 'Eyewear' }
      ],

      body: [
        'FGX International owns and licenses eyewear brands. As a contract copywriter there, the brief changes with the label on the temple — and the label changes constantly.',

        { heading: 'The discipline' },
        'The hard part of a licensed portfolio is not volume. It is amnesia. Every brand arrives with a voice already sitting in the customer’s head, built by someone else over decades, and the copy has to meet it rather than overwrite it. Wrangler cannot sound like Betsey Johnson. A Disney frame for a seven-year-old cannot sound like a Rawlings frame for a ballplayer, even when the product underneath is nearly identical and the spec sheet is word for word the same.',

        'What stays constant is the structure — the mandated claims, the fixed fields, the character counts. What changes is everything the reader actually notices.',

        { heading: 'The range' },

        { logos: {
          label: 'Some of the names',
          items: [
            { src: 'img/logos/disney.png',            alt: 'Disney' },
            { src: 'img/logos/wrangler.png',          alt: 'Wrangler' },
            { src: 'img/logos/true-religion.png',     alt: 'True Religion' },
            { src: 'img/logos/dockers.png',           alt: 'Dockers' },
            { src: 'img/logos/nine-west.png',         alt: 'Nine West' },
            { src: 'img/logos/betsey-johnson.png',    alt: 'Betsey Johnson' },
            { src: 'img/logos/french-connection.png', alt: 'French Connection' },
            { src: 'img/logos/frye.png',              alt: 'Frye & Co' },
            { src: 'img/logos/sofia-vergara.png',     alt: 'Sofia Vergara x Foster Grant' },
            { src: 'img/logos/love-island.png',       alt: 'Love Island x Foster Grant' },
            { src: 'img/logos/sharper-image.png',     alt: 'Sharper Image x Foster Grant' },
            { src: 'img/logos/ironman.png',           alt: 'IRONMAN' },
            { src: 'img/logos/rawlings.png',          alt: 'Rawlings' },
            { src: 'img/logos/easton.png',            alt: 'Easton' },
            { src: 'img/logos/body-glove.png',        alt: 'Body Glove' },
            { src: 'img/logos/panama-jack.png',       alt: 'Panama Jack' },
            { src: 'img/logos/foster-grant.png',      alt: 'Foster Grant' }
          ],
          note: 'Seventeen of the thirty-one.'
        } },

        { fineprint: 'All work was produced as a contract copywriter for FGX International, which owns or licenses the brands shown. Logos and product names are used for identification only and do not imply affiliation with or endorsement by the brand owners.' },

        { heading: 'Fifteen of them' },
        'Fifteen live product pages, one per brand. Every one carries the same mandated lens claim, in the same words, because legal requires it. Read them back to back and the claim is the only thing that repeats.',

        { product: {
          name: 'Disney Princess Inspired Pink Cat Eye Kids Sunglasses',
          images: [
            { src: 'img/fgx-products/disney-princess.jpg',   alt: 'Pink cat-eye kids’ sunglasses with Disney Princess artwork and rhinestone accents across the frame and temple' },
            { src: 'img/fgx-products/disney-princess-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: 'Every princess needs the perfect pair of shades, and these Disney Princess Inspired Pink Cat Eye Kids Sunglasses feature beloved Disney Princesses ready for adventure! Rhinestone accents twinkle around the frame while scratch and impact resistant lenses and 100% UVA-UVB lens protection from the sun’s harmful rays keep the magic and fun going all day long.'
        } },

        { product: {
          name: 'Sofia Vergara® x Foster Grant® Elena Tortoise Cat Eye Women’s Sunglasses',
          images: [
            { src: 'img/fgx-products/sofia-elena.jpg',   alt: 'Tortoise cat-eye sunglasses with gold metal temple accents and smoke grey lenses' },
            { src: 'img/fgx-products/sofia-elena-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Sultry and sophisticated, the Sofia Vergara® x Foster Grant® Elena Tortoise Cat Eye Women’s Sunglasses sweep a rich tortoise cat eye frame into gleaming gold metal temple accents worthy of Sofia’s own collection.',
            'Scratch and impact resistant lenses offer 100% UVA-UVB lens protection from the sun’s harmful rays.',
            'Trust Sofia’s eye and Foster Grant’s craft: the smoke grey lens seals a head-turning look that never goes out of style.'
          ]
        } },

        { product: {
          name: 'Love Island x Foster Grant® Brown Cat Eye Women’s Sunglasses',
          images: [
            { src: 'img/fgx-products/love-island.jpg',   alt: 'Translucent brown cat-eye sunglasses with gold stud accents and smoke lenses' },
            { src: 'img/fgx-products/love-island-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Walk-in-the-Villa ready. Main-character entrance, guaranteed. The Love Island x Foster Grant® Brown Cat Eye Women’s Sunglasses feature a sharp cat-eye frame in translucent brown with gold stud accents, plus scratch and impact resistant lenses made for every head-turn by the pool.',
            'The smoke lenses keep your side-eye on the down-low. They also provide 100% UVA-UVB lens protection from the sun’s harmful rays. Looks good on the loungers and even better on camera, courtesy of Foster Grant®.'
          ]
        } },

        { product: {
          name: 'Wicked Ozmopolitan',
          images: [
            { src: 'img/fgx-products/wicked-ozmopolitan.jpg',   alt: 'Gold oval sunglasses with rose-coloured lenses and scroll detailing on the temple' },
            { src: 'img/fgx-products/wicked-ozmopolitan-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Does someone need a makeover? Let Glinda take over with these chic gold, oval sunnies inspired by the movie Wicked! Featuring rose-colored lenses and signature Glinda details like a custom vented butterfly pattern and textured scroll detailing on the temples…watch out, you might end up on the cover of Ozmopolitan!',
            'Each fantabulous pair includes a pink glitter, spring closure case with built-in cleaning cloth and ships in a lux Glinda-inspired box featuring her signature pink dress pattern, iconic pink color and gold foil logo. Perfect for gifting your favorite Ozian…or yourself!',
            'Available for a limited time. Get them before they disappear!'
          ]
        } },

        { product: {
          name: 'Foster Grant® IRONMAN® Stamina Black Wrap Unisex Sunglasses',
          images: [
            { src: 'img/fgx-products/ironman-stamina.jpg',   alt: 'Matte black full-rim wrap sunglasses with a red mirrored lens' },
            { src: 'img/fgx-products/ironman-stamina-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Built for the long haul, these Foster Grant® IRONMAN® Stamina Black Wrap Unisex Sunglasses set scratch and impact resistant lenses into a full-rim matte black wrap frame with a secure, streamlined fit for training miles and race day alike.',
            'The red mirror coating reduces direct glare, and 100% UVA-UVB lens protection from the sun’s harmful rays keeps you moving forward no matter the distance.'
          ]
        } },

        { product: {
          name: 'Panama Jack® x Foster Grant® Blue Shield Unisex Sunglasses',
          images: [
            { src: 'img/fgx-products/panama-jack.jpg',   alt: 'Semi-rimless matte blue shield sunglasses with a pink mirrored lens and bright pink temple tips' },
            { src: 'img/fgx-products/panama-jack-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Sunrise to sunset, be ready for whatever the day brings. These Panama Jack® x Foster Grant® Blue Shield Unisex Sunglasses combine a semi-rimless matte blue frame with scratch and impact resistant lenses. The temples fade into a bright pink tip for an extra pop of color.',
            'The pink mirror lenses reduce direct glare, so you can stay focused on the fun. They also provide 100% UVA-UVB lens protection from the sun’s harmful rays. Panama Jack® x Foster Grant® style made for chasing that endless summer feeling.'
          ]
        } },

        { product: {
          name: 'Body Glove® Gold Aviator Polarized Sunglasses',
          image: 'img/fgx-products/body-glove.jpg',
          alt: 'Gold metal aviator sunglasses with teal temples, an orange tip and light blue mirrored lenses',
          text: [
            'Ready for whatever the water brings, the Body Glove® Gold Aviator Polarized Sunglasses bring scratch and impact resistant lenses together with a polarized lens that reduces glare on the boat, at the break, or dockside.',
            'The gold metal aviator frame pairs with teal temples and an orange-tipped accent, while the light blue mirror coating makes lenses reflective and reduces direct glare, all with 100% UVA-UVB lens protection from the sun’s harmful rays. All things water since 1953.'
          ]
        } },

        { product: {
          name: 'Nine West Rhea Plum Cat-Eye Women’s Sunglasses',
          images: [
            { src: 'img/fgx-products/nine-west-rhea.jpg',   alt: 'Plum cat-eye sunglasses with a translucent blush temple and smoke gradient lenses' },
            { src: 'img/fgx-products/nine-west-rhea-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Downtown-chic with a feminine edge, these Nine West Rhea Plum Cat-Eye Women’s Sunglasses set scratch and impact resistant lenses into a full-rim plum cat-eye frame with a translucent blush undertone at the temples.',
            'Smoke gradient lenses lend a refined finish, offering 100% UVA-UVB lens protection from the sun’s harmful rays: an elevated cat-eye silhouette for the woman who dresses with intention.'
          ]
        } },

        { product: {
          name: 'True Religion Camila Iconic Touch Black Shield Women’s Sunglasses',
          images: [
            { src: 'img/fgx-products/true-religion-camila.jpg',   alt: 'Black shield sunglasses with wide temples stamped in gothic “True” lettering' },
            { src: 'img/fgx-products/true-religion-camila-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'The True Religion Camila Iconic Touch Black Shield Women’s Sunglasses turn up the attitude with a sleek black shield frame and wide temples stamped with gothic “True” lettering. A straight pull from our streetwear roots.',
            'Scratch and impact resistant lenses come backed by 100% UVA-UVB lens protection from the sun’s harmful rays.',
            'A smoke grey lens completes a wraparound-style silhouette meant to make you stand out.'
          ]
        } },

        { product: {
          name: 'Celebrity Pink The Dazzle Heart Sunglasses',
          images: [
            { src: 'img/fgx-products/celebrity-pink-dazzle.jpg',   alt: 'Rimless shield sunglasses with rose-tinted lenses and a crystal double-heart charm at the temple' },
            { src: 'img/fgx-products/celebrity-pink-dazzle-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: 'Shiny, sweet, and very Y2K, the Celebrity Pink Women’s The Dazzle Sunglasses feature scratch and impact resistant lenses in a rimless shield frame with a silver finish and a crystal double-heart charm, effortlessly rounding out any look. 100% UVA-UVB lens protection from the sun’s harmful rays keeps you covered.'
        } },

        { product: {
          name: 'Wrangler Break Trail Black Wraparound Polarized Unisex Sunglasses',
          images: [
            { src: 'img/fgx-products/wrangler-break-trail.jpg',   alt: 'Matte black wraparound polarized sunglasses with a low-profile bridge' },
            { src: 'img/fgx-products/wrangler-break-trail-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Wrangler Break Trail Black Wraparound Polarized Unisex Sunglasses carry a rugged, nature-inspired look with a matte black frame and wraparound profile built for wide-open country.',
            'Scratch and impact resistant lenses reduce glare whether you’re tracking morning fog over the foothills or midday sun on the range, backed by 100% UVA-UVB lens protection from the sun’s harmful rays.',
            'A low-profile bridge and sturdy temples keep them locked in and ready for whatever the day brings.'
          ]
        } },

        { product: {
          name: 'Rawlings Walk-Off Pink Shield Youth Baseball and Softball Sunglasses',
          images: [
            { src: 'img/fgx-products/rawlings-walk-off.jpg',   alt: 'Hot pink semi-rimless youth shield sunglasses with a purple mirrored lens' },
            { src: 'img/fgx-products/rawlings-walk-off-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Bring the energy from the dugout to the diamond. The Rawlings Walk-Off Pink Shield Youth Baseball and Softball Sunglasses feature a hot pink semi-rimless frame, rubber nose pads, and a one-piece shield lens that’s scratch and impact resistant.',
            'The purple mirror coating makes the lens reflective and reduces direct glare. It also delivers 100% UVA-UVB lens protection from the sun’s harmful rays. Youth softball and baseball sunglasses for players who love the game.'
          ]
        } },

        { product: {
          name: 'Easton Jet Green Shield Baseball and Softball Sunglasses',
          images: [
            { src: 'img/fgx-products/easton-jet.jpg',   alt: 'Neon green semi-rimless shield sunglasses with an orange mirrored lens and blue and pink accents' },
            { src: 'img/fgx-products/easton-jet-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Built to bring the heat, these Easton Jet Green Shield Baseball and Softball Sunglasses feature scratch and impact resistant lenses in a semi-rimless neon green shield frame with pops of blue and pink at the brow and temples.',
            'The orange mirror coating reduces direct glare, and 100% UVA-UVB lens protection from the sun’s harmful rays keeps your eyes on the ball: high-energy sunglasses for baseball and softball.',
            'From batting practice to the last out – Easton sunglasses are built to keep up.'
          ]
        } },

        { product: {
          name: 'Foster Grant® Active Blade Pickleball Sunglasses',
          images: [
            { src: 'img/fgx-products/fg-active-blade.jpg',   alt: 'Black semi-rimless blade sunglasses with a pink pickleball court tint' },
            { src: 'img/fgx-products/fg-active-blade-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: [
            'Own the kitchen line in the Foster Grant® Active Blade Sunglasses, featuring scratch and impact resistant lenses in a semi-rimless blade frame that curves with the face for a locked-in fit.',
            'These pickleball sunglasses feature a specialty tint that mutes the background court colors to make the ball more visible. Pink lenses will mute a green court. Yellow lenses will mute a blue court.',
            'They also deliver 100% UVA-UVB lens protection from the sun’s harmful rays game after game.',
            'An open bottom rim and sport-tuned temples make them sunglasses for pickleball built for quick footwork and full-court coverage.'
          ]
        } },

        { product: {
          name: 'Sharper Image® x Foster Grant® Alchemist Red Rectangle Reading Glasses with Lighted Case',
          image: 'img/fgx-products/sharper-image-alchemist.jpg',
          alt: 'Deep red rectangular reading glasses above their slim red clip-on lighted case',
          text: 'The Sharper Image® x Foster Grant® Alchemist Red Rectangle Reading Glasses feature fully magnified, scratch and impact resistant lenses in a sharp rectangular silhouette finished in a deep red. Its case isn’t just storage – it features a battery-powered light, which means you’re covered for reading in a dim restaurant, a parked car, or bed after lights-out. Precision and convenience, built into one compact reader by Sharper Image® x Foster Grant®.'
        } }
      ],

      /* The thirty-one brands used to run here as four grouped lists — fashion,
         entertainment, sport, Foster Grant house lines — each with a note on
         what that category asks of the writing. Parked rather than deleted; the
         { brands: {...} } block type is still live and still used nowhere else.
         To bring them back, paste them in above the fineprint:

        { brands: {
          label: 'Licensed fashion',
          items: ['Wrangler®', 'Nine West', 'True Religion', 'Dockers', 'Betsey Johnson',
                  'French Connection', 'Frye & Co', 'Sonoma®', 'Celebrity Pink', 'L.A. Express®'],
          note: 'Ten heritage labels, ten different ideas of what a good day looks like.'
        } },

        { brands: {
          label: 'Entertainment & celebrity',
          items: ['Disney', 'Sofia Vergara® x Foster Grant®', 'Love Island x Foster Grant®',
                  'Sharper Image® x Foster Grant®'],
          note: 'Collaborations carry two voices at once.'
        } },

        { brands: {
          label: 'Sport & outdoor',
          items: ['Foster Grant® IRONMAN®', 'Rawlings', 'Easton', 'Body Glove®',
                  'Panama Jack® x Foster Grant®'],
          note: 'Here performance language earns its keep.'
        } },

        { brands: {
          label: 'Foster Grant house lines',
          items: ['Foster Grant®', 'Foster Grant® Kids', 'Foster Grant® Gloss', 'Foster Grant® Active',
                  'Foster Grant® Perfect Fit', 'Foster Grant® TruPolar+', 'Sunsentials® by Foster Grant',
                  'Essentials by Foster Grant', 'Sunrunner® by Foster Grant', 'EZ2C e.Reader',
                  'PolarOptics®', 'CaliBlue™'],
          note: 'Twelve lines under one parent, none allowed to contradict the others.'
        } },
      */

      excerpt: null,
      link: null
    },

    /* ======================= PIECE 5 — EMAIL ============================= */
    {
      id: 'fgx-emails',
      eyebrow: 'Readers.com & Foster Grant',
      title: 'The inbox is a hard room',
      summary: 'Thirteen promotional sends for two eyewear brands, where the whole pitch is a subject line, a preheader and about nine words of headline.',
      footnote: '13 sends · 2 brands',
      placeholder: false,

      media: {
        image: 'img/emails/tile.jpg',
        alt: 'A fan of five Readers.com and Foster Grant promotional emails'
      },
      hero: {
        image: 'img/emails/hero.jpg',
        alt: 'Five Readers.com and Foster Grant email sends fanned out on a dark background'
      },
      accent: '#3d4654',

      tags: ['Email', 'Subject lines', 'Retention', 'Promotional'],
      meta: [
        { label: 'Company', value: 'FGX International' },
        { label: 'Role', value: 'Copywriter' },
        { label: 'Brands', value: 'Readers.com, Foster Grant' },
        { label: 'Sends', value: '13' }
      ],

      body: [
        'Promotional email for two eyewear brands under the same roof. Thirteen sends, July through Black Friday.',

        { heading: 'What the writer actually owns' },
        'The offer arrives decided. So does the template, the photography and the week it goes out. What is left is the subject line, the preheader, the headline, the body and the button — five fields, under sixty words between them, all of it read in a preview pane by someone who did not ask to be there.',

        'Which means the sale is never the thing to write about. Every email below has the same discount sitting in a coloured block in the middle of it. The copy’s job is to supply the half-second of reason that gets a reader to the block at all.',

        { heading: 'Two brands, one inbox' },
        'Readers.com sells a cheap object that people lose constantly, so its copy is about the house — the bedside table, the kitchen, the couch — and the relief of never hunting again. Foster Grant sells sunglasses and readers to the same customer, so its copy is about the shape on your face and the season you are dressing for. One brand removes an irritation. The other offers an upgrade. They never swap.',

        { fineprint: 'Written as a contract copywriter for FGX International, which owns Foster Grant and Readers.com. Offer, design and photography were set by the brand teams — the lines shown are the copy fields. Sends archived by Milled.' },

        /* ------------------------------ Readers.com --------------------------- */
        { heading: 'Readers.com' },
        'Seven sends, July to November.',

        { email: {
          image: 'img/emails/rea-bogo.jpg',
          alt: 'Readers.com email: “Buy one, get one free — today only.”',
          meta: 'Readers.com · July 4',
          subject: 'Before tonight’s fireworks: buy one, get one on us',
          preheader: 'Keep a pair everywhere you read',
          headline: 'Buy one, get one free — today only.',
          body: ['You’ve been meaning to grab a spare pair.',
                 'Today’s the day — buy one, get one FREE on all readers.'],
          cta: 'Shop Now · code BOGO',
          note: 'The Fourth of July is a deadline here, not a theme. “Before tonight’s fireworks” dates the email to the hour without a single flag or sparkler. The body then skips the sell completely: “You’ve been meaning to grab a spare pair” is an accusation the reader has already made to themselves.'
        } },

        { email: {
          image: 'img/emails/rea-easy12.jpg',
          alt: 'Readers.com email: “3 pairs. $12 each. Easy living.”',
          meta: 'Readers.com · July 5',
          subject: 'Never misplace readers again: 3 for $12 each',
          preheader: 'Dining table. Bedside table. Couch. Done',
          headline: '3 pairs. $12 each. Easy living.',
          body: ['Readers should be the last thing on your mind.',
                 'Grab 3 pairs for $12 each and keep one wherever you sit — kitchen, bedroom, couch.',
                 'Never think about it again.'],
          cta: 'Shop Now · code EASY12',
          note: 'The preheader does the heavy lifting: four fragments, no verbs, and the reader has already pictured their own house. Selling three of something needs a reason to own three, and “wherever you sit” supplies it better than any percentage could.'
        } },

        { email: {
          image: 'img/emails/rea-bundle.jpg',
          alt: 'Readers.com email: “Bundle & Save”',
          meta: 'Readers.com · July 12',
          subject: 'A pair for every room. Save 50% today.',
          preheader: 'Mix styles, stock up, spend less',
          headline: 'Bundle & Save',
          body: ['One bulk order. No more hunting around the house.',
                 'Pick 4+ pairs, save 50%, and put a pair exactly where you need it.'],
          cta: 'Shop Now · discount applied automatically in cart',
          note: 'The same offer as the week before, one week later, so the angle moves rather than the words. Last time the promise was never thinking about readers again; here it is never hunting for them. “No more hunting around the house” names the irritation the product removes.'
        } },

        { email: {
          image: 'img/emails/rea-final-hours.jpg',
          alt: 'Readers.com email: “3 Pairs for $12 Each” with a countdown timer',
          meta: 'Readers.com · August 16',
          subject: 'Final hours: $12 readers ends soon',
          preheader: 'Get 3 readers for $12 each',
          headline: '3 Pairs for $12 Each',
          body: ['Relax knowing you’ll always have a pair where you need one.',
                 'Home, work, bedside, and beyond.'],
          cta: 'Shop Now · code READ12',
          note: 'A last-chance send, where the subject line is allowed to be plain because urgency is the only argument left. The preheader repeats the offer instead of extending the line — on a reminder, the second glance should answer the question, not continue the sentence.'
        } },

        { email: {
          image: 'img/emails/rea-new-routine.jpg',
          alt: 'Readers.com email: “Your fall style upgrade: 40% off select styles”',
          meta: 'Readers.com · October 7',
          subject: 'Grab new frames for a new routine',
          preheader: 'Ease into fall with 40% off select styles',
          headline: 'Your fall style upgrade: 40% off select styles',
          body: ['Your fall routine is taking shape.',
                 'New frames are the final piece that makes it yours.'],
          cta: 'Shop Now',
          note: 'Nothing about a pair of readers changes in October. So the copy borrows the season’s own momentum — a routine the reader is already rebuilding — and puts the frames at the end of it as the last piece rather than the first.'
        } },

        { email: {
          image: 'img/emails/rea-libra.jpg',
          alt: 'Readers.com email: “30% off sitewide” under a Libra constellation',
          meta: 'Readers.com · October 22',
          subject: 'For every page this fall: 30% off readers',
          preheader: 'Shop frames in warm fall colors that suit you',
          headline: '30% off sitewide',
          body: ['Our Libra season picks pair easy comfort with fall style, for every part of your day.'],
          cta: 'Shop Now',
          note: 'Astrology as a merchandising hook: “It’s Libra season” gives a sitewide discount a reason to arrive on that particular Wednesday. The subject line keeps a reader’s pun in reserve — “for every page” — for the larger half of the list who do not care what sign it is.'
        } },

        { email: {
          image: 'img/emails/rea-clear-choice.jpg',
          alt: 'Readers.com email: “40% off the frames made for fall”',
          meta: 'Readers.com · November 4',
          subject: 'A clear choice: 40% off select readers',
          preheader: 'Readers and reading sunglasses for every fall day',
          headline: '40% off the frames made for fall',
          body: ['Find fall-ready frames at 40% OFF, with reading sunglasses for the brighter days.',
                 'See freely, live confidently all season long.'],
          cta: 'Shop Now',
          note: '“A clear choice” is the kind of pun an eyewear brand gets to use about once a quarter. It earns the space because it also means what it says: the preheader immediately explains there are two products here, readers and reading sunglasses, and a choice to make between them.'
        } },

        /* ----------------------------- Foster Grant -------------------------- */
        { heading: 'Foster Grant' },
        'Six sends, late September to Black Friday.',

        { email: {
          image: 'img/emails/fg-fall-favorites.jpg',
          alt: 'Foster Grant email: “30% OFF FALL FAVORITES”',
          meta: 'Foster Grant · September 24',
          subject: 'New season, new frames: 30% off',
          preheader: 'Sun and readers, both ready for fall',
          headline: '30% OFF FALL FAVORITES',
          body: ['Shop new frames for sunny days and indoor time alike.',
                 'A little variety goes a long way – save 30% today.'],
          cta: 'Shop Now',
          note: 'Foster Grant sells sunglasses and reading glasses to the same person, which is a harder sentence to write than it sounds. “Sunny days and indoor time alike” covers both categories without naming either, and keeps the email from reading like two emails stapled together.'
        } },

        { email: {
          image: 'img/emails/fg-not-a-typo.jpg',
          alt: 'Foster Grant email: “40% OFF SELECT STYLES”',
          meta: 'Foster Grant · September 30',
          subject: 'Not a typo: 40% off starts now',
          preheader: 'New shapes for your fall routine',
          headline: '40% OFF SELECT STYLES',
          body: ['Whichever shape you reach for, it’s 40% off right now.',
                 'One new shape can change your whole look.'],
          cta: 'Shop Now',
          note: 'Six days after a 30% send, the number has to carry the open by itself. “Not a typo” makes the discount the story by pretending to doubt it — and quietly tells anyone who saw last week’s email that this one is better.'
        } },

        { email: {
          image: 'img/emails/fg-flash-sale.jpg',
          alt: 'Foster Grant email: “FLASH SALE — 40% OFF SELECT STYLES”',
          meta: 'Foster Grant · October 10',
          subject: 'Your autumn plans just got an upgrade',
          preheader: 'Get 40% off eyewear',
          headline: 'FLASH SALE — 40% OFF SELECT STYLES',
          body: ['Your calendar’s filling up with fall plans.',
                 'Your eyewear should be ready too.'],
          cta: 'Shop Now',
          note: 'Two sentences, parallel construction, and the product arrives in the second one as a consequence of the first. The subject line never mentions a sale at all; the preheader does, so the discount is waiting one line down for any reader it would have won.'
        } },

        { email: {
          image: 'img/emails/fg-sms.jpg',
          alt: 'Foster Grant email: “Let’s stay in touch!” asking for a phone number',
          meta: 'Foster Grant · November 1',
          subject: 'Add your phone for special offers',
          preheader: 'Receive promo codes and offers through text!',
          headline: 'Let’s stay in touch!',
          body: ['Enter your phone number and we’ll notify you about all our text-exclusive deals, special offers, and updates.'],
          cta: 'Add Your Phone Number',
          note: 'The only send in the set with nothing to sell. Asking for a phone number is asking for a favour, so the headline drops the sales voice entirely and the body states the trade plainly. Nothing is dressed up, because the reader is being asked to give rather than spend.'
        } },

        { email: {
          image: 'img/emails/fg-winback.jpg',
          alt: 'Foster Grant email: “WE MISS YOU! 30% OFF plus an extra 10% off”',
          meta: 'Foster Grant · November 8',
          subject: 'It’s been a while! Take 30% off + extra 10%',
          preheader: 'Your special welcome-back sale expires tonight!',
          headline: 'WE MISS YOU! 30% OFF, plus an extra 10% off',
          body: ['We’ve added tons of new styles to our collection since you last shopped with us.',
                 'Take a look around and find your next go-to pair!'],
          cta: 'Shop Now · code EXTRA10',
          note: 'A win-back has to acknowledge the gap without making the reader feel caught. “It’s been a while” is the entire apology. The body then supplies a reason to come back that is not the discount: the catalogue has changed since they left.'
        } },

        { email: {
          image: 'img/emails/fg-vip.jpg',
          alt: 'Foster Grant email: “45% OFF SITEWIDE + FREE SHIPPING” Black Friday early access',
          meta: 'Foster Grant · November 18',
          subject: 'Surprise! Your VIP access got even sweeter',
          preheader: 'Take 45% off and free shipping on us!',
          headline: '45% OFF SITEWIDE + FREE SHIPPING',
          body: ['Your subscriber-exclusive deal just got a bonus:',
                 'Shop 45% off and we’ll add free shipping to your purchase!'],
          cta: 'Shop Now · code SECRET45',
          note: 'Black Friday early access, sent to subscribers who had already been promised a deal. The copy has to make an improvement feel like a gift rather than an admission that the first offer was thin — “got even sweeter” frames it as an upgrade to something the reader already owns.'
        } }
      ],
      excerpt: null,
      link: null
    },

    /* ---- REAL PROJECT: Readers.com holiday period ---- */
    {
      id: 'readers-holiday',
      eyebrow: 'Readers.com',
      title: 'Black Friday to Cyber Monday',
      summary: 'On-site copy for the holiday run — the homepage hero, the email-capture pop-up, and the nudge sitting next to the Add to Cart button.',
      footnote: '3 moments · 7 placements',
      placeholder: false,

      media: {
        image: 'img/rea/tile.jpg',
        alt: 'Readers.com Black Friday Early Access homepage hero'
      },
      hero: {
        image: 'img/rea/hero.jpg',
        alt: 'Readers.com Black Friday Early Access hero: “Subscribe for bigger savings!”'
      },
      accent: '#36483c',

      tags: ['Ecommerce', 'Conversion', 'Seasonal', 'On-site'],
      meta: [
        { label: 'Client', value: 'Readers.com' },
        { label: 'Role', value: 'Copywriter' },
        { label: 'Run', value: 'Early Access → BF → Cyber' },
        { label: 'Surfaces', value: 'Hero · Pop-up · PDP' }
      ],

      body: [
        'Readers.com runs the same promotional window every retailer runs. The copy problem is that by the end of it, a shopper has been told to save money four separate times.',

        { heading: 'The problem' },
        'The discount stops being news almost immediately. Thirty percent off is on the banner, the hero, the product page and the pop-up — so by Cyber Monday the number isn’t persuading anyone. What has to change each time is not the offer but the reason to act on it now.',

        { heading: 'The approach' },
        'Each moment got its own verb. Early Access is about what you don’t have yet, so the word is unlock — you trade an email for a bigger discount, and the lock imagery earns its place. Black Friday is about what you do have, so the word flips to lock in: the price is yours and the risk is losing it. By Cyber Monday a fourth discount message would read as noise, so that one changes the offer instead of the size — a free gift at checkout rather than a bigger number.',

        { heading: 'Homepage' },

        { asset: {
          image: 'img/rea/hero.jpg',
          alt: 'Readers.com homepage hero reading “Subscribe for bigger savings!” with a countdown',
          label: 'Early Access · hero',
          note: 'Thirty percent off is already live site-wide, so the hero can’t lead with it — every visitor has that. It leads with the thing they don’t have: a bigger discount, behind an email address. The countdown carries the urgency so the sentence doesn’t have to.'
        } },

        { asset: {
          image: 'img/rea/hero-mobile.jpg',
          alt: 'The same Readers.com hero on a phone',
          label: 'Early Access · hero, mobile',
          split: true,
          note: 'Same message with roughly a third of the room. The supporting line goes and the headline carries it alone.'
        } },

        { asset: {
          image: 'img/rea/popup.jpg',
          alt: 'Readers.com email capture pop-up reading “Want more than 30% off?”',
          label: 'Early Access · email capture',
          note: 'The same promise restated as a question. “Want more than 30% off?” has only one available answer, which is the point — the form directly beneath it is where you give it.'
        } },

        { heading: 'Product page' },
        'The nudge sits directly above the Add to Cart button — the last thing read before a decision. Three versions ran across the window, one per moment.',

        { asset: {
          image: 'img/rea/pdp-bfea.jpg',
          alt: 'Product page nudge reading “Save Money on this Purchase”',
          label: 'Early Access · product page',
          split: true, arrow: true,
          note: '“Before you check out” places the line in time: there is still something to gain, and this is the last moment to gain it.'
        } },

        { asset: {
          image: 'img/rea/pdp-bf.jpg',
          alt: 'Product page nudge reading “Black Friday Is Here”',
          label: 'Black Friday · product page',
          split: true, arrow: true, flip: true,
          note: 'Early Access said unlock. This says lock in. Same metaphor, opposite direction — the shopper now holds the price, so the motivation switches from gaining to not losing.'
        } },

        { asset: {
          image: 'img/rea/pdp-cyber.jpg',
          alt: 'Product page nudge reading “Cyber Monday Savings”',
          label: 'Cyber Monday · product page',
          split: true, arrow: true,
          note: 'Fourth discount message in a week. Rather than shout a bigger number, this one adds something that isn’t a discount at all — a free gift at checkout.'
        } },

        { asset: {
          image: 'img/rea/pdp-bf-mobile.jpg',
          alt: 'The Black Friday product page nudge on a phone',
          label: 'Black Friday · product page, mobile',
          split: true, arrow: true, flip: true,
          note: 'On a phone the nudge and the Add to Cart button are finally adjacent, which is the arrangement the copy was written for.'
        } }
      ],
      excerpt: null,
      link: null
    },

    /* ---- REAL PROJECT: New Design High School homepage ---- */
    {
      id: 'new-design-high',
      eyebrow: 'New Design High School',
      title: 'Design the New World',
      summary: 'Homepage copy and concept for an NYC public high school that has to win students in a city where teenagers rank their own schools.',
      footnote: 'Live site · NYC',
      placeholder: false,

      media: {
        image: 'img/ndhs/tile.jpg',
        alt: 'New Design High School homepage hero reading “Design the New World”'
      },
      hero: {
        image: 'img/ndhs/hero.jpg',
        alt: 'The New Design High School homepage'
      },
      accent: '#2c98d4',

      tags: ['Website', 'Education', 'Brand voice', 'Concept'],
      meta: [
        { label: 'Client', value: 'New Design High School' },
        { label: 'Role', value: 'Copy & concept, in collaboration' },
        { label: 'Scope', value: 'Homepage — hero and below' },
        { label: 'Status', value: 'Live' }
      ],

      body: [
        'New Design High is a New York City public school on the Lower East Side. In NYC, students rank the high schools they want, which means a school website is not a brochure — it is a pitch, read by a thirteen-year-old and the adult sitting next to them.',

        { heading: 'What was mine' },
        'The homepage was a collaboration, so rather than claim the page, here is the split. The body paragraph in the “Learning by doing” section is mine start to finish. About half the supporting sentence under the hero is mine. On the headline I was a sounding board rather than the author — though several of the routes on the table were mine. The statistics band was my suggestion but not my words.',

        { heading: 'The problem' },
        'Most school websites describe the institution: founded in, located at, committed to. None of that answers the question a student is actually asking, which is what will I become if I go here.',

        { heading: 'The hero' },

        { asset: {
          image: 'img/ndhs/hero.jpg',
          alt: 'New Design High homepage hero: “Design the New World”',
          label: 'Homepage hero · sounding board + half the subtext',
          note: 'The headline came out of back-and-forth I was part of rather than something I wrote. What makes it work is that it is addressed to the reader — “Design the New World” is a thing they would be doing, not a claim the school makes about itself. Roughly half the sentence underneath it is mine.'
        } },

        { routes: {
          label: 'Alternate Headlines I Pitched',
          items: [
            'UNCONVENTIONAL\nby design.',
            'Think Big. Think Design.',
            'Lead and Change This World'
          ],
          note: 'None of these ran. “Design the New World” came out of the same conversation, and it won on the same logic all three were reaching for — put the student in the sentence and give them something to do.'
        } },

        { heading: 'Proof' },
        'A school can claim anything. Numbers can be checked — but only if the reader knows what a good number looks like.',

        { asset: {
          image: 'img/ndhs/stats.jpg',
          alt: 'Statistics band: 97% four-year graduation rate versus 81% citywide, and 98% positive responses on family–school trust versus 95% citywide',
          label: 'Proof band · my suggestion, not my copy',
          note: 'I did not write this section. Pairing each figure with the citywide number was what I pushed for: 97% on its own is a nice statistic, and 97% against 81% is an argument. The comparison does the persuading.'
        } },

        { heading: 'Learning by doing' },
        'This is the part of the page that is entirely mine — the paragraph that has to explain, in one breath, what four years at this school actually involves.',

        { quote: {
          label: 'The paragraph, in full',
          text: 'Students design and launch products, present their work to industry professionals, and build experiences that open doors, all before they’ve even graduated. Strong academics and hands-on learning go together, with student wellbeing built into every step, so kids grow at a pace that feels right for them.'
        } },

        { asset: {
          image: 'img/ndhs/pillars.jpg',
          alt: 'Section headed “Learning by doing. Designing what’s next.” with five pillars beneath it',
          label: 'Section paragraph · mine. The five pillars · not all mine.',
          note: 'Every clause in that paragraph lands on the student rather than the school: they design, they present, they graduate with work that opens doors. The five pillars underneath were written across the team and are not all my words.'
        } }
      ],
      excerpt: null,
      link: { label: 'See it live at newdesignhigh.com', href: 'https://www.newdesignhigh.com/' }
    },

    /* ------------------------------------------------------------------------
       PIECE 6 — Social copy for eight agency clients
       Agency-era work, so it sits after the FGX pieces. The posts are stored
       as plain text with their real line breaks; .post__text renders those
       (white-space: pre-line) because a break before a link or a CTA is a
       writing decision, not formatting.
       ------------------------------------------------------------------------ */
    {
      id: 'stellapop-social',
      eyebrow: 'StellaPop',
      title: 'The feed owes you nothing',
      summary: 'Thirty-nine posts for eight agency clients — a gym, an oncology practice, a coworking company — where the copy is the only part of the post that is yours.',
      footnote: '39 posts · 8 brands',
      placeholder: false,

      media: {
        image: 'img/social/tile.jpg',
        alt: 'Five social posts fanned out: StellaPop, CEO Tools, Gittleson Zuppas, Freed Photography and Optimum'
      },
      hero: {
        image: 'img/social/hero.jpg',
        alt: 'Five client social posts fanned across a dark background'
      },
      accent: '#44506a',

      tags: ['Social', 'Twitter', 'Facebook', 'LinkedIn', 'Brand voice'],
      meta: [
        { label: 'Agency', value: 'StellaPop' },
        { label: 'Role', value: 'Copywriter' },
        { label: 'Clients', value: '8' },
        { label: 'Posts', value: '39' },
        { label: 'Platforms', value: 'Twitter, Facebook, LinkedIn' }
      ],

      body: [
        'Eight accounts running at once, across Twitter, Facebook and LinkedIn. A performance gym, a gynecologic oncology practice, a coworking company, a government-contract accounting firm, a school photographer, a medical real-estate brokerage, a CEO coaching brand, and the agency itself.',

        { heading: 'The only part that is mine' },
        'I wrote the copy. Not the photography, not the designed cards, not the offer. On a social post that is a narrow strip of the thing — and it is the strip that has to earn the half-second before a thumb keeps moving.',

        'Which changes what the copy is for. It cannot describe the image, because the image is already there. It has to supply the reason the image is worth stopping on, in a voice the reader will recognise as that brand and not the seven others.',

        { heading: 'Eight voices, held apart' },
        'The oncology practice and the gym are the test. Both talk about sleep, routine and mental health. One is talking to a woman three weeks after a cancer diagnosis, so the copy is quiet, second person, and never upbeat. The other is selling a membership, so the same subject arrives as a Performance Triad. Same topic, opposite register — and the register is the whole job.',

        { brands: {
          label: 'The accounts',
          items: ['StellaPop', 'District Offices', 'CAVU Advisors', 'Freed Photography',
                  'Southwest Women’s Oncology', 'CEO Tools 2.0', 'Optimum Human', 'Gittleson Zuppas Realty'],
          note: 'A mix of created and curated posts — some written around an asset the client supplied, some written around an article worth passing on.'
        } },

        { fineprint: 'Written as a copywriter at StellaPop, an advertising agency. The copy below is mine; the images, designed cards and offers that ran with these posts were produced by other people and are not reproduced here. Dates are as the posts were published.' },

        /* ------------------------------ StellaPop ----------------------------- */
        { heading: 'StellaPop — the agency itself' },
        'Business management consulting. Twitter. The house voice: confident, a little wry, fond of a sports or kitchen metaphor and willing to run it all the way out.',

        { caption: { school: 'Twitter · Mar 17',
          text: 'A great team has a hive mind mentality, each individual filling their role and helping the next person. One player isn\'t going to win a team sport on their own.' } },

        { caption: { school: 'Twitter · Mar 22',
          text: 'Big shots are only little shots that kept on shooting. StellaPop is 20 and counting. If you want to make it to the big league, we\'ve got your back.',
          note: 'The anniversary post. The brag is carried by the proverb, so the number can be said once and left alone.' } },

        { caption: { school: 'Twitter · Mar 24',
          text: 'In 2015, Warriors coach Steve Kerr turned Steph Curry from a great 3-point shooter into the best shooter of all time by letting him shoot more as part of the gameplan. If you see potential in your employees, don\'t suppress it; nurture it.' } },

        { caption: { school: 'Twitter · Jun 1',
          text: 'Eat mindfully. Too often do we eat our meals with our eyes glued to a screen. Take time to unplug and simply enjoy the feeling of eating.' } },

        { caption: { school: 'Twitter · Jun 4',
          text: 'With over two decades of experience, we\'ve solidified our process for adapting, innovating, and creating sizzling content that lasts. We\'re Michelin Star marketers, always serving up somethin\' hot.' } },

        { caption: { school: 'Twitter · Jun 5',
          text: 'Creative thinking and managerial leadership – ingredients even Gordon Ramsey would like. Visit our website to see what\'s cookin\' ▶',
          note: 'Ran with a link card to stellapop.com, which is why the line stops at the invitation instead of explaining the service.' } },

        { caption: { school: 'Twitter',
          text: 'It turns out the secret to being a genius is... chocolate? You don\'t have to tell us twice. 🍫' } },

        /* --------------------------- District Offices ------------------------- */
        { heading: 'District Offices — coworking, Washington DC' },
        'Twitter. Local to the point of being a neighbour: the weather, the galleries, the view down the street. The product is a desk, so the copy sells the city the desk is in.',

        { caption: { school: 'Twitter · Apr 8',
          text: 'Let\'s hope these April showers come through on the promise of May flowers. 🌧🌷🌻' } },

        { caption: { school: 'Twitter · Apr 11',
          text: 'Ensure your business has an optimal environment to sustain progress. You\'ve done a great job getting your budding business going – now it\'s time for it to bloom.\n\nDistrict Offices 👉 Your #DC Biz',
          note: 'Three days after the showers post, so "bloom" is already paid for. The tagline sits on its own line to read as a sign-off rather than a clause.' } },

        { caption: { school: 'Twitter · May 30',
          text: 'Incredible staff. Incredible space. Incredible locations. We\'re here to help you make incredible things happen. 🙌' } },

        { caption: { school: 'Twitter · Jun 4',
          text: 'Throughout June, you can enjoy the 15th Annual @ExposedDC Photography Show in partnership with @FOtheStory and Lost Origins Gallery in an outdoor installation at @EatAtElle in #MountPleasantDC! Get all the exhibit details here:',
          note: 'Curated, not created. A coworking brand earns its place in a local feed by being useful about the neighbourhood, not by mentioning desks.' } },

        { caption: { school: 'Twitter · Jun 7',
          text: 'Failing is an opportunity for growth – and you can\'t fail if you don\'t try.' } },

        /* ----------------------------- CAVU Advisors -------------------------- */
        { heading: 'CAVU Advisors — accounting for government contractors' },
        'Twitter. The narrowest audience of the eight, and the one where plain explanation beats personality. An ICS proposal is a real deadline for these readers; the copy earns trust by knowing what one is.',

        { caption: { school: 'Twitter · May 11',
          text: 'Calculating your work\'s actual rates as a contractor takes time, but it\'s time well spent. You should be getting paid fairly for your work – don\'t eyeball estimates for your projects.' } },

        { caption: { school: 'Twitter · May 29',
          text: 'Submitting a compliant and adequate ICS Proposal is necessary to your success as a government contractor. The advisors at CAVU are well-versed in what it takes to reach these requirements and want to make these submissions as easy as possible for you.' } },

        { caption: { school: 'Twitter · Jun 3',
          text: 'GovCon Industry Term: A horizontal merger is a merger between companies with similar products, as opposed to a vertical merger, which consolidates the supply line of a product.',
          note: 'A running format. Define one term, sell nothing, and the account becomes worth following.' } },

        { caption: { school: 'Twitter · Jun 5',
          text: 'Whether it\'s filling and submitting your ICS forms or evaluating your firm\'s financials, our CAVU accountants work through and through to support any of your financial needs.' } },

        { caption: { school: 'Twitter · Jun 8',
          text: 'Carrying out proper due diligence will go a long way. You need to evaluate if your target is a strategic fit. Here you look for: debts, tax issues, supplier contracts, employee contracts, legal proceedings, etc.' } },

        /* --------------------------- Freed Photography ------------------------ */
        { heading: 'Freed Photography — school and event photography, DMV' },
        'Twitter. Sold to schools, but written for parents, which is the tension in every line: the buyer signs the contract and the parent decides whether the photos were any good.',

        { caption: { school: 'Twitter · Apr 6',
          text: 'Say "cheese" and click is a thing of the past. Freed is setting a higher standard. We take photos parents love — and what parents love, schools love!\nGet more from your school photography. You\'ll jump for joy when you see the difference.\n\nLet\'s chat: bit.ly/2Q24olC',
          note: '"What parents love, schools love" is the whole pitch to a school in six words — the decision-maker is told that the people they answer to will be happy.' } },

        { caption: { school: 'Twitter · Apr 16',
          text: '🎭 Nothing can replace the feeling of watching a live performance, but you can get close to it this weekend at this virtual play reading! Learn about the event supporting original playwrights of the DMV here:' } },

        { caption: { school: 'Twitter · May 3',
          text: 'Got big plans for May? We say go BIGGER or go home!\nEach kid is unique; shouldn\'t their photography be too? See the difference a bit of craftsmanship makes. ☀️🚀' } },

        /* ---------------------- Southwest Women’s Oncology -------------------- */
        { heading: 'Southwest Women’s Oncology & Health — Albuquerque' },
        'Facebook. A gynecologic oncology practice, which means the reader may well have been diagnosed this month. No exclamation marks, no sell, no brightness. Short sentences, second person, and a useful thing to do today.',

        { caption: { school: 'Facebook · April 6',
          text: 'After diagnosis, make an effort to maintain your routine as much as possible.\nStaying involved with your everyday work and hobbies can improve your energy levels, mental health, and help manage cancer and treatment-related stress.' } },

        { caption: { school: 'Facebook · April 8',
          text: 'Our thoughts can get overwhelming, and when that happens, it helps to write them down. 📖✏️\nKeeping a journal will help you organize your thoughts, clear your head, and see things more clearly.' } },

        { caption: { school: 'Facebook · April 9',
          text: 'Not only do we provide high-tech treatments, but we can direct you to support groups as well.\nJoin other patients to explore, discuss, encourage, and share when and how you want.\nFind a list of our recommended resources here: https://bit.ly/3iDmiWc',
          note: '"When and how you want" is doing the work. A newly diagnosed reader is being handed decisions all day; the line gives one back.' } },

        { caption: { school: 'Facebook · April 13',
          text: 'It always helps to talk to someone who knows what you\'re going through.\nYou may have a friend or family member who has had cancer and can empathize in a way others can\'t – don\'t be afraid to reach out to them.' } },

        { caption: { school: 'Facebook · April 15',
          text: 'Never hesitate to ask your doctor questions – even if they are uncomfortable or embarrassing. Any concern about your health and wellbeing is a doctor\'s top priority. 💬 Ask now, so you\'ll know later.' } },

        { caption: { school: 'Facebook · April 16',
          text: 'Cancer is a heavy burden to bear, but you won\'t have to carry it all alone.\nSWWO will walk with you every step of the way, being the shoulder you can reliably lean on. ❤️\nMeet the amazing women on our care team: https://bit.ly/3r6khWt',
          note: 'The one post that introduces the practice rather than offering advice — and it still opens on the reader, not the clinic.' } },

        { caption: { school: 'Facebook · June 3',
          text: 'Do you find it easier to express yourself on paper? Journaling is a mindful, clarifying way to record your thoughts, feelings, and experiences as they happen. Try it, and reward yourself by looking back over past entries to see how far you\'ve come.' } },

        /* ----------------------------- CEO Tools 2.0 -------------------------- */
        { heading: 'CEO Tools 2.0 — executive coaching, by Aprio' },
        'Facebook. Built around Jim Canfield\'s book, so the voice is a practitioner\'s, not a brand\'s. "Jim\'s Take" became the recurring format: one opinion, stated flatly, no hedge.',

        { caption: { school: 'Facebook · May 19',
          text: 'Jim\'s Take: Never set goals for others without their involvement. People will work harder to achieve the goals they create themselves, especially when working in a group.' } },

        { caption: { school: 'Facebook · May 23',
          text: '#Businessleadership is about motivating, setting direction, and getting your team to understand your vision. Do you have what it takes? CEO Tools 2.0 will give you the knowledge you\'re seeking.' } },

        { caption: { school: 'Facebook · June 2',
          text: 'Jim\'s Take: Walking the Four Corners (W4C) of your business space is essential to improving operations. Ask staff for their recommendations or suggestions – you\'ll be rewarded with valuable insight and solutions otherwise overlooked.',
          note: 'Naming the method — Four Corners, W4C — is the point. A reader who wants the rest of the system has to go and buy it.' } },

        { caption: { school: 'Facebook · June 7',
          text: 'Not many understand the CEO life, but author Jim Canfield does. He\'s held multiple CEO positions over his career and decided it\'d be a waste not to share what he\'s learned. Order your copy of CEO Tools 2.0 here: https://amzn.to/2Zrp33x' } },

        { caption: { school: 'Facebook · June 8',
          text: 'Stop sitting so much. The average person sits 9.3 hours per day compared to 7.7 hours per day of sleep, which wreaks havoc on our health, wellness, and state of mind.' } },

        /* ----------------------------- Optimum Human -------------------------- */
        { heading: 'Optimum Human — performance gym, Albuquerque' },
        'Twitter. A high-end membership, so the copy sounds like a clinic rather than a gym: technology, recovery, longevity, a consultation before anyone touches a weight.',

        { caption: { school: 'Twitter · May 25',
          text: 'Equipped with state-of-the-art, scientifically validated fitness technology and recovery tools, the Optimum Human Performance Center is a performance, recovery, and longevity center all under one roof.' } },

        { caption: { school: 'Twitter · May 26',
          text: 'Physical health and mental health are intertwined, all starting with sleep, nutrition, and activity - what we like to call the Performance Triad.',
          note: 'The same subject the oncology account handles in a whisper, sold here as a named framework. Nothing but register separates them.' } },

        { caption: { school: 'Twitter · Jun 1',
          text: 'Everyone\'s unique, and there\'s no "one size fits all" workout program. An Optimum Human membership starts with a consultation to get to know you and your goals – the first steps to becoming the best version of you.' } },

        /* ------------------------ Gittleson Zuppas Realty --------------------- */
        { heading: 'Gittleson Zuppas Medical Realty' },
        'LinkedIn, and written for it. The reader is a physician choosing where to put a practice, so the posts carry actual criteria rather than atmosphere.',

        { caption: { school: 'LinkedIn',
          text: 'When searching for a new market to expand into, consider the following:\n- Population density & growth\n- Percent of population with college degrees\n- Median household income\n- Median age & percentage of those over 55\n- Payer mix (privately insured, publicly insured, not insured)',
          note: 'A list a physician can act on, ending on payer mix — the one item a general commercial broker would not have thought to include.' } },

        { caption: { school: 'LinkedIn',
          text: 'Location and logistics are two of the many deciding factors we help you with. Every physician has different needs for their practice, and we make sure they are met and then some.' } },

        { caption: { school: 'LinkedIn',
          text: 'Excessive use of digital devices isn\'t good for anyone - let alone children. Researchers in Finland found that this usage can even hinder child development for kids under 5. So let\'s put down our tablets, turn off our phones, and spend time enjoying Memorial Day Weekend.',
          note: 'The holiday post. A medical brokerage has no business wishing anyone a happy Memorial Day, so it arrives through a study instead.' } },

        { caption: { school: 'LinkedIn',
          text: 'With over 50 properties under our management to choose from, you can be sure to find a practice space that\'ll cover all your bases. Give us a call or view our listings online: gzrealty.net/property/' } }
      ],
      excerpt: null,
      link: null
    },

    /* ---- ADD YOUR NEXT COPYWRITING PROJECT HERE (copy the template above) ---- */
  ],

  /* ===================== TAB 2 — PASSION PROJECTS ===================== */
  passion: [

    /* ---- PLACEHOLDER PROJECT 1: The app ---- */
    {
      id: 'app-in-progress',
      eyebrow: 'In progress',
      title: '[PLACEHOLDER] The application I\'m building',
      summary: 'A thing I am making because it did not exist and the absence was annoying me.',
      footnote: 'Ongoing · Product',
      placeholder: true,
      tags: ['Product', 'Design', 'Writing', 'Building in public'],
      meta: [
        { label: 'Status', value: 'In development' },
        { label: 'Role', value: 'Everything, currently' },
        { label: 'Started', value: '[PLACEHOLDER]' }
      ],
      body: [
        '[PLACEHOLDER] What is it, in one sentence a stranger would understand?',
        { heading: 'Why I started it' },
        '[PLACEHOLDER] The itch. The moment you thought "someone should build this" and then remembered you are someone.',
        { heading: 'Where it is now' },
        { list: [
          '[PLACEHOLDER] What works today.',
          '[PLACEHOLDER] What is half-built.',
          '[PLACEHOLDER] What you have learned that surprised you.'
        ] },
        { heading: 'What it taught me about writing' },
        '[PLACEHOLDER] The bridge back to the day job — the part a hiring manager will quietly find impressive.'
      ],
      excerpt: null,
      /* When it's live, swap in: { label: 'See it in progress', href: 'https://...' } */
      link: null
    },

    /* ---- PLACEHOLDER PROJECT 2: YouTube ---- */
    {
      id: 'youtube',
      eyebrow: 'Video',
      title: '[PLACEHOLDER] My YouTube project',
      summary: 'Scripts, edits, thumbnails, and the ongoing discovery that talking is just writing with worse posture.',
      footnote: 'Ongoing · Video',
      placeholder: true,
      tags: ['Scripting', 'Editing', 'Audience', 'Voice'],
      meta: [
        { label: 'Status', value: 'Ongoing' },
        { label: 'Role', value: 'Writer, host, editor' },
        { label: 'Started', value: '[PLACEHOLDER]' }
      ],
      body: [
        '[PLACEHOLDER] What the channel is about and who it is for.',
        { heading: 'The format' },
        '[PLACEHOLDER] How an episode gets made — the outline, the script, the part where you delete the first ninety seconds because nobody needed them.',
        { heading: 'What I have learned' },
        { list: [
          '[PLACEHOLDER] Something about hooks.',
          '[PLACEHOLDER] Something about pacing.',
          '[PLACEHOLDER] Something about writing for the ear instead of the eye.'
        ] }
      ],
      excerpt: null,
      /* Swap in your channel: { label: 'Watch on YouTube', href: 'https://youtube.com/@you' } */
      link: null
    }

    /* ---- ADD YOUR NEXT PASSION PROJECT HERE ---- */
  ]
};

/* =============================================================================
   SECTION INTRO COPY — the line under the toggle. Edit freely.
   ============================================================================= */
const WORK_COPY = {
  /* Empty hides the line entirely — put a sentence back here and it returns. */
  copywriting: 'A few things I’ve produced during my 5+ years at Foster Grant International (an EssilorLuxottica company), alongside a handful of agency side projects.',
  passion: 'The things nobody assigned me. Built after hours, mostly out of curiosity and mild stubbornness.',
  journal: 'Longer thoughts, loosely edited. Written for the pleasure of the sentence rather than the click.'
};
