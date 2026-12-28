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
       footnote: '',                     // small stat under the tile. Every live
                                         // piece runs empty, which also drops the
                                         // rule above it — see .tile__foot--bare.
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
      title: 'Omnichannel Collection Launch',
      summary: 'Email, social, and e-commerce product copy for the Foster Grant® Collegiate Collection launch.',
      footnote: '',          /* parked: '15 schools · 3 channels' */
      placeholder: false,

      /* The campaign's own key art, used on the tile. */
      media: {
        /* The College Colors Day banner, not the key art — the joke is the
           reason to click. The source is 2:1 and the tile frame is 16:10, so
           a plain object-fit: cover would have taken 112px off each side and
           cut into "WARNING" on one edge and the Collegiate lockup on the
           other. This file is the whole banner letterboxed into 720x450, with
           the pad made from the banner's own top and bottom rows stretched
           outward so there is no seam. */
        image: 'img/collegiate/tile.jpg',
        alt: 'Foster Grant Collegiate email banner: “Warning: may cause extreme team spirit”, with Florida and Alabama sunglasses'
      },

      /* Campaign artwork at the top of the detail window, plus an accent sampled
         from the turf in it. Both optional — leave them out and a project gets
         the plain header. */
      hero: {
        image: 'img/collegiate/key-art.jpg',
        alt: 'Foster Grant Collegiate Collection campaign artwork, set on a football field'
      },
      accent: '#475724',

      /* The pills and the key/value table are off for this piece. The renderer
         hides each one when its array is empty, so the values are parked here
         rather than deleted — put them back inside the brackets to restore.

           tags: ['Instagram', 'Brand voice', 'Campaign', 'Consumer']
           meta: { Client: 'Foster Grant®' }, { Role: 'Copywriter' },
                 { Line: '15 schools, 2 frames' },
                 { Channels: 'Email · Social · Web' }                        */
      tags: [],
      meta: [],
      body: [
        'The Foster Grant® Collegiate Collection launched in August 2026, right in time for the start of fall semester and college football season.',

        'This collection features sunglass styles for 15 different universities, all with their respective school colors and logos.',

        'My role was to write copy across email, social, and e-commerce website touchpoints, reaching both new and existing customers.',

        'We had a few ideal customers in mind:',

        { ordered: true, list: [
          'College students',
          'Adult diehard fans',
          'Friends &amp; family of college students/diehard fans looking for fun gifts'
        ] },

        'The copy voice changed depending on the channel.',

        'For example, the emails that were sent out to our existing database used broader college sports fan language, while Instagram captions and e-commerce product descriptions incorporated specific lingo &amp; references only known by each university’s students &amp; diehard fans.',

        'You can click to toggle between each channel!',

        { pointer: true }
      ],

      /* ---- Channels. Each becomes a tab inside the project window. -------- */
      sections: [

        {
          id: 'email',
          label: 'Email',
          /* Just the two banners. The alt text stays — it is not shown, and it
             is the only thing a screen reader gets from an image of type. */
          blocks: [
            { asset: {
              image: 'img/collegiate/email-1.jpg',
              alt: 'College Colors Day email banner reading “Warning: may cause extreme team spirit”'
            } },

            { asset: {
              image: 'img/collegiate/email-2.jpg',
              alt: 'Collegiate Collection email banner reading “Are You Game-Day Ready?” over a football field'
            } }
          ]
        },

        {
          id: 'social',
          label: 'Social',
          blocks: [
            /* parked, the two lead-in paragraphs that opened this tab:
               'Fifty captions across fifteen schools and two frame styles. Every
               post followed one structure - hook, featured-product line, four
               hashtags - tight enough to hand to a social team, loose enough that
               no two read alike.'
               'Five of them as they ran on @fostergrant, and nineteen more as they
               were delivered.'
               The tab now opens straight on the first live post.             */

        /* ---- Live on @fostergrant -------------------------------------
           Screenshots of five posts as they actually ran. Where one of these
           duplicated a written caption below, the written one was removed —
           the live frame is the better version of the same exhibit. The copy
           is transcribed under each shot because the caption inside a 2:1
           screenshot is too small to read at this width. ----------------- */
        { caption: {
          school: 'Kentucky · Shield',
          live: 'img/collegiate/live-ken-shield.jpg',
          alt: 'The post live on Instagram — @fostergrant, a model in Kentucky Wildcat shield sunglasses, the caption and hashtags beside it',
          text: 'Smiling this big because the shield matches the shirt and the shirt matches Kroger Field 💙🤍',
          featured: 'Foster Grant® Collegiate Kentucky Wildcat Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoCats #BBN #CampusLife'
        } },
        { caption: {
          school: 'Michigan · Shield',
          live: 'img/collegiate/live-uom-crown.jpg',
          alt: 'The post live on Instagram — @fostergrant, a model lifting gold University of Michigan shield sunglasses, the caption and hashtags beside it',
          text: 'Putting on the gold shield frames like it’s a crown. Ann Arbor royalty 〰️💛',
          featured: 'Foster Grant® Collegiate University of Michigan Wolverines Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoBlue #UMich #CampusLife'
        } },
        { caption: {
          school: 'Michigan · Shield',
          live: 'img/collegiate/live-uom-stadium.jpg',
          alt: 'The post live on Instagram — @fostergrant, a model in gold University of Michigan shield sunglasses against a fence, the caption and hashtags beside it',
          text: 'Biggest stadium in the country deserves the boldest shades in the section. Go Blue!!! 〰️💛',
          featured: 'Foster Grant® Collegiate University of Michigan Wolverines Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoBlue #MaizeAndBlue #CollegeStudent'
        } },
        { caption: {
          school: 'Michigan State · Shield',
          live: 'img/collegiate/live-msu-shield.jpg',
          alt: 'The post live on Instagram — @fostergrant, a model lifting green Michigan State shield sunglasses, the caption and hashtags beside it',
          text: 'Ancient Spartans carried shields into battle. I wear mine with a bracelet stack and a smile 💚✨',
          featured: 'Foster Grant® Collegiate Michigan State Spartans Shield Unisex Sunglasses 😎',
          tags: '#FosterGrant #GoGreen #SpartanNation #CollegeLife'
        } },
        { caption: {
          school: 'Wisconsin · Shield',
          live: 'img/collegiate/live-wis-shield.jpg',
          alt: 'The post live on Instagram — @fostergrant, two models in Wisconsin Badgers sunglasses with a basketball, the caption and hashtags beside it',
          text: 'Shield on = Badger mode activated. Side effects include losing your voice by halftime 🕶️❤️',
          featured: 'Foster Grant® Collegiate Wisconsin Badgers Unisex Sunglasses 😎',
          tags: '#FosterGrant #OnWisconsin #Badgers #CollegeLife'
        } },

        /* ---- As delivered ------------------------------------------------ */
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
            /* parked, the two lead-in paragraphs that opened this tab:
               'Product copy for FosterGrant.com and Walmart. Every listing has to
               carry the same mandated block - scratch and impact resistant, 100%
               UVA-UVB protection - and it appears almost word for word in all ten.
               So the only room left to write is at the edges.'
               'Which is where the school goes. Death Valley opens the LSU listing
               and "Geaux Tigers" closes it; Houston opens on "Whose house?";
               Arkansas signs off with a Hog Call. One compliance spine, ten
               different front doors.'
               The tab now opens straight on the first product listing.      */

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
      title: 'E-Commerce Product Descriptions',
      summary: 'E-commerce product copy for Foster Grant’s owned brands, collaborations, and partnerships with iconic brands through licensing agreements. 30+ distinct brand voices, all written under one roof by one copywriter (yours truly.)',
      footnote: '',          /* parked: '31 brands · 15 samples' */
      placeholder: false,

      media: {
        /* Five of the thirty-one as product cards, fanned — the same device as
           the emails and social tiles. Each mark is scaled by the optical --s
           values already tuned for the hero logo strip, and sits in the left
           of its card, which is the part the next card does not cover. */
        image: 'img/fgx/tile.jpg',
        alt: 'Five Foster Grant licensed eyewear styles as cards — IRONMAN, Nine West, Disney, Rawlings and True Religion — fanned on a dark background'
      },
      hero: {
        image: 'img/fgx/wall.jpg',
        alt: 'A wall of brand logos written for at FGX International'
      },
      accent: '#3b4a63',

      /* The pills and the key/value table are off for this piece too. The
         renderer hides each one when its array is empty, so the values are
         parked here rather than deleted.

           tags: ['Brand voice', 'Range', 'Ecommerce', 'Licensed']
           meta: { Company: 'FGX International' },
                 { Role: 'Contract copywriter' },
                 { Brands: '31' },
                 { Category: 'Eyewear' }                                    */
      tags: [],
      meta: [],

      body: [
        'One of my most important recurring roles at Foster Grant International is writing e-commerce optimized product descriptions + key features across our entire suite of owned brands, collabs, and partnerships.',

        'These product descriptions are uploaded on various retailer websites and shopping apps like Walmart, Costco, Amazon, Kohls, Family Dollar, and more.',

        'Every listing is built around SEO keywords, target-buyer framing, strict word and character limits, and brand voice – all while navigating tight legal guardrails.',

        'You’ll see that some features are mentioned in every description, such as “scratch and impact-resistant lenses” and UVA/UVB protection. These feature callouts are based on data on what shoppers care about most.',

        'Before anything goes live, every description is reviewed by brand managers, our legal team, and licensors if needed.',

        { logos: {
          /* .logos__label uppercases this in CSS, so it is stored in sentence case */
          label: 'Some of the brands',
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
          ]
          /* parked: note: 'Seventeen of the thirty-one.' */
        } },

        { fineprint: 'All work was produced as a contract copywriter for FGX International, which owns or licenses the brands shown. Logos and product names are used for identification only and do not imply affiliation with or endorsement by the brand owners.' },

        /* uppercased by .sheet__body h3, so stored in sentence case */
        { heading: 'Select descriptions for various brands' },

        { product: {
          name: 'Disney Princess Inspired Pink Cat Eye Kids Sunglasses',
          logo: 'img/logos/disney.png',
          images: [
            { src: 'img/fgx-products/disney-princess.jpg',   alt: 'Pink cat-eye kids’ sunglasses with Disney Princess artwork and rhinestone accents across the frame and temple' },
            { src: 'img/fgx-products/disney-princess-2.jpg', alt: 'The same frame from a second angle.' }
          ],
          text: 'Every princess needs the perfect pair of shades, and these Disney Princess Inspired Pink Cat Eye Kids Sunglasses feature beloved Disney Princesses ready for adventure! Rhinestone accents twinkle around the frame while scratch and impact resistant lenses and 100% UVA-UVB lens protection from the sun’s harmful rays keep the magic and fun going all day long.'
        } },

        { product: {
          name: 'Sofia Vergara® x Foster Grant® Elena Tortoise Cat Eye Women’s Sunglasses',
          logo: 'img/logos/sofia-vergara.png',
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
          logo: 'img/logos/love-island.png',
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
          logo: 'img/logos/ironman.png',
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
          logo: 'img/logos/panama-jack.png',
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
          logo: 'img/logos/body-glove.png',
          image: 'img/fgx-products/body-glove.jpg',
          alt: 'Gold metal aviator sunglasses with teal temples, an orange tip and light blue mirrored lenses',
          text: [
            'Ready for whatever the water brings, the Body Glove® Gold Aviator Polarized Sunglasses bring scratch and impact resistant lenses together with a polarized lens that reduces glare on the boat, at the break, or dockside.',
            'The gold metal aviator frame pairs with teal temples and an orange-tipped accent, while the light blue mirror coating makes lenses reflective and reduces direct glare, all with 100% UVA-UVB lens protection from the sun’s harmful rays. All things water since 1953.'
          ]
        } },

        { product: {
          name: 'Nine West Rhea Plum Cat-Eye Women’s Sunglasses',
          logo: 'img/logos/nine-west.png',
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
          logo: 'img/logos/true-religion.png',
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
          logo: 'img/logos/wrangler.png',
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
          logo: 'img/logos/rawlings.png',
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
          logo: 'img/logos/easton.png',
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
          logo: 'img/logos/foster-grant.png',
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
          logo: 'img/logos/sharper-image.png',
          logoSpot: 'band',   /* the case fills the corner — see .product__brand--band */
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
      title: 'Promotional Emails',
      summary: 'Quick, punchy, conversion-optimized email copy sent to almost half a million unique recipients every week.',
      footnote: '',          /* parked: '13 sends · 2 brands' */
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

      /* Pills and key/value table off, same as the other FGX pieces. The
         renderer hides each block when its array is empty, so the values are
         parked here rather than deleted.

           tags: ['Email', 'Subject lines', 'Retention', 'Promotional']
           meta: { Company: 'FGX International' },
                 { Role: 'Copywriter' },
                 { Brands: 'Readers.com, Foster Grant' },
                 { Sends: '13' }                                            */
      tags: [],
      meta: [],

      body: [
        'Without disclosing exact numbers, we pull in mid-seven figures in annual revenue from our email database alone.',

        'Everything from subject lines, preheaders, headlines, body copy, CTAs, promo codes, and disclaimers are written by me.',

        /* The one place the copy field sits inside a process. `ordered: true`
           is the point of it — these are steps in sequence, not a set of
           things that happen. The <strong> labels go through innerHTML, which
           is what the { list: ... } block type does with every item. */
        { heading: 'Summary of email creation workflow' },
        { ordered: true, list: [
          '<strong>Business Goals:</strong> The business team sets financial targets.',
          '<strong>Email Briefs:</strong> The CRM team builds out the creative briefs, including the campaign goals and creative theme.',
          '<strong>Copy:</strong> I write conversion-optimized copy tailored to the brief and brand voice.',
          '<strong>Design:</strong> Our lovely graphic designers take the copy and build out on-brand email visuals and assets.',
          '<strong>Review &amp; Sign-Off:</strong> The final email is reviewed by the creative director first, followed by the brand managers, and finally the CRM team.'
        ] },

        /* The piece used to open with four paragraphs and two subheadings, plus
           a fineprint disclaimer at the foot of the intro. Parked rather than
           deleted — the sends themselves are the exhibit, and the line above is
           the only framing they now get. The { heading: ... } and
           { fineprint: ... } block types are both still live elsewhere, so this
           pastes straight back in:

             'Promotional email for two eyewear brands under the same roof. Thirteen sends, July through Black Friday.',

             { heading: 'What the writer actually owns' },
             'The offer arrives decided. So does the template, the photography and the week it goes out. What is left is the subject line, the preheader, the headline, the body and the button — five fields, under sixty words between them, all of it read in a preview pane by someone who did not ask to be there.',

             'Which means the sale is never the thing to write about. Every email below has the same discount sitting in a coloured block in the middle of it. The copy's job is to supply the half-second of reason that gets a reader to the block at all.',

             { heading: 'Two brands, one inbox' },
             'Readers.com sells a cheap object that people lose constantly, so its copy is about the house — the bedside table, the kitchen, the couch — and the relief of never hunting again. Foster Grant sells sunglasses and readers to the same customer, so its copy is about the shape on your face and the season you are dressing for. One brand removes an irritation. The other offers an upgrade. They never swap.',

             { fineprint: 'Written as a contract copywriter for FGX International, which owns Foster Grant and Readers.com. Offer, design and photography were set by the brand teams — the lines shown are the copy fields. Sends archived by Milled.' },

           Note that taking the fineprint away also takes away the only
           attribution line on this piece.                                    */

        /* ------------------------------ Readers.com --------------------------- */
        { heading: 'Readers.com' },
        'A few sends from July to November 2026.',

        { email: {
          image: 'img/emails/rea-bogo.jpg',
          alt: 'Readers.com email: “Buy one, get one free — today only.”',
          meta: 'Readers.com · July 4',
          subject: 'Before tonight’s fireworks: buy one, get one on us',
          preheader: 'Keep a pair everywhere you read',
          headline: 'Buy one, get one free — today only.',
          body: ['You’ve been meaning to grab a spare pair.',
                 'Today’s the day — buy one, get one FREE on all readers.'],
          cta: 'Shop Now · code BOGO'
          /* parked: note: 'The Fourth of July is a deadline here, not a theme. “Before tonight’s fireworks” dates the email to the hour without a single flag or sparkler. The body then skips the sell completely: “You’ve been meaning to grab a spare pair” is an accusation the reader has already made to themselves.' */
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
          cta: 'Shop Now · code EASY12'
          /* parked: note: 'The preheader does the heavy lifting: four fragments, no verbs, and the reader has already pictured their own house. Selling three of something needs a reason to own three, and “wherever you sit” supplies it better than any percentage could.' */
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
          cta: 'Shop Now · discount applied automatically in cart'
          /* parked: note: 'The same offer as the week before, one week later, so the angle moves rather than the words. Last time the promise was never thinking about readers again; here it is never hunting for them. “No more hunting around the house” names the irritation the product removes.' */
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
          cta: 'Shop Now · code READ12'
          /* parked: note: 'A last-chance send, where the subject line is allowed to be plain because urgency is the only argument left. The preheader repeats the offer instead of extending the line — on a reminder, the second glance should answer the question, not continue the sentence.' */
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
          cta: 'Shop Now'
          /* parked: note: 'Nothing about a pair of readers changes in October. So the copy borrows the season’s own momentum — a routine the reader is already rebuilding — and puts the frames at the end of it as the last piece rather than the first.' */
        } },

        { email: {
          image: 'img/emails/rea-libra.jpg',
          alt: 'Readers.com email: “30% off sitewide” under a Libra constellation',
          meta: 'Readers.com · October 22',
          subject: 'For every page this fall: 30% off readers',
          preheader: 'Shop frames in warm fall colors that suit you',
          headline: '30% off sitewide',
          body: ['Our Libra season picks pair easy comfort with fall style, for every part of your day.'],
          cta: 'Shop Now'
          /* parked: note: 'Astrology as a merchandising hook: “It’s Libra season” gives a sitewide discount a reason to arrive on that particular Wednesday. The subject line keeps a reader’s pun in reserve — “for every page” — for the larger half of the list who do not care what sign it is.' */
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
          cta: 'Shop Now'
          /* parked: note: '“A clear choice” is the kind of pun an eyewear brand gets to use about once a quarter. It earns the space because it also means what it says: the preheader immediately explains there are two products here, readers and reading sunglasses, and a choice to make between them.' */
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
          cta: 'Shop Now'
          /* parked: note: 'Foster Grant sells sunglasses and reading glasses to the same person, which is a harder sentence to write than it sounds. “Sunny days and indoor time alike” covers both categories without naming either, and keeps the email from reading like two emails stapled together.' */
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
          cta: 'Shop Now'
          /* parked: note: 'Six days after a 30% send, the number has to carry the open by itself. “Not a typo” makes the discount the story by pretending to doubt it — and quietly tells anyone who saw last week’s email that this one is better.' */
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
          cta: 'Shop Now'
          /* parked: note: 'Two sentences, parallel construction, and the product arrives in the second one as a consequence of the first. The subject line never mentions a sale at all; the preheader does, so the discount is waiting one line down for any reader it would have won.' */
        } },

        { email: {
          image: 'img/emails/fg-sms.jpg',
          alt: 'Foster Grant email: “Let’s stay in touch!” asking for a phone number',
          meta: 'Foster Grant · November 1',
          subject: 'Add your phone for special offers',
          preheader: 'Receive promo codes and offers through text!',
          headline: 'Let’s stay in touch!',
          body: ['Enter your phone number and we’ll notify you about all our text-exclusive deals, special offers, and updates.'],
          cta: 'Add Your Phone Number'
          /* parked: note: 'The only send in the set with nothing to sell. Asking for a phone number is asking for a favour, so the headline drops the sales voice entirely and the body states the trade plainly. Nothing is dressed up, because the reader is being asked to give rather than spend.' */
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
          cta: 'Shop Now · code EXTRA10'
          /* parked: note: 'A win-back has to acknowledge the gap without making the reader feel caught. “It’s been a while” is the entire apology. The body then supplies a reason to come back that is not the discount: the catalogue has changed since they left.' */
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
          cta: 'Shop Now · code SECRET45'
          /* parked: note: 'Black Friday early access, sent to subscribers who had already been promised a deal. The copy has to make an improvement feel like a gift rather than an admission that the first offer was thin — “got even sweeter” frames it as an upgrade to something the reader already owns.' */
        } }
      ],
      excerpt: null,
      link: null
    },

    /* ---- REAL PROJECT: Readers.com holiday period ---- */
    {
      /* This slot used to be "High Converting Holiday E-Commerce Copy" — the
         Readers.com Black Friday / Cyber Monday run, with its own hero,
         pop-up and three product-page nudges. It was replaced by the broader
         piece below, which is about the two sites rather than one promotion.
         The whole of the old entry is recoverable from commit 6d08aa7, and
         every image it used is still in img/rea/, untouched.                */
      id: 'brand-websites',
      eyebrow: 'Readers.com & Foster Grant',
      title: 'E-Commerce Website Copy',
      summary: 'Homepage banners, secondary banners, collection blurbs and product-page copy across two direct-to-consumer sites.',   /* parked tail: ' — most of what a shopper reads on either one' */
      footnote: '',
      placeholder: false,

      media: {
        /* Both sites in one frame, built from the two homepage grabs. The
           source is img/sites/tile.html, with the render command and the
           instructions for refreshing the screenshots in a comment at the
           top. The same composition is the hero below — .tile__media and
           .sheet__hero-img are both 16/10, so the tile is the smaller copy. */
        image: 'img/sites/tile.jpg',
        alt: 'Two browser windows side by side showing the Readers.com and fostergrant.com homepages'
      },
      hero: {
        image: 'img/sites/hero.jpg',
        alt: 'The Readers.com and fostergrant.com homepages in two browser windows'
      },
      /* Slate rather than either brand's colour — the piece is both sites,
         and Readers green or Foster Grant maroon would pick a side. It also
         matches the ground the hero composition sits on. */
      accent: '#2b3036',

      tags: [],
      meta: [],

      body: [
        /* parked second sentence: 'Most of the words on them are mine: the homepage banner,
           the secondary banners under it, the collection and category blurbs, and the lines
           that run down a product page.'                                                   */
        'Readers.com and FosterGrant.com are the two direct-to-consumer sites at FGX International.',

        'I write most of the copy on both of these websites, including homepage banners, secondary banners, collection and category blurbs, product page descriptions and call-to-actions. I get to create the promo codes, too!',

        /* parked: 'None of it is one campaign. The promotion on the banner changes every week
           or two — what stays is the job each slot has to do, and the voice it has to do it
           in. Readers.com and Foster Grant sell to overlapping customers and do not sound
           alike.'                                                                        */
        'The promotions and showcased collections change all the time, so these screengrabs don’t represent the constant flow of new copy being written across both sites on a weekly basis.',

        'These screengrabs were taken in December 2026, during our holiday season promotions.',

        { heading: 'Homepage' },

        { asset: {
          image: 'img/sites/rea-home.jpg',
          alt: 'The Readers.com homepage: navigation, hero banner and the Power Selector strip',
          label: 'readers.com',
          /* parked: 'The hero carries the offer, the line under it carries the reason.
             Readers.com sells a cheap thing people own several of, so the copy tends to
             be about the house and the habit rather than the frame.'                 */
          note: 'The header line typically promotes the offer, while the sub-header gives the reasoning. I always keep in mind the AIDA (Attention, Interest, Desire, Action) framework for conversion-focused copy, as well as JTBD (Jobs to Be Done).'
        } },

        { asset: {
          image: 'img/sites/fg-home.jpg',
          alt: 'The fostergrant.com homepage: navigation, hero banner and the Power Selector strip',
          /* parked note: 'Same slot, different voice. Foster Grant is a style brand with
             eighty years behind it, so its banner talks about the look you are buying
             rather than the drawer you are filling.'                                 */
          label: 'fostergrant.com'
        } },

        { heading: 'Secondary banners and collections' },
        /* parked: 'Below the hero, the page stops selling a price and starts sorting people.
           These blocks are where most of the writing actually is — a headline, a line of
           support and a button, repeated across the page.'                              */

        { asset: {
          image: 'img/sites/rea-category.jpg',
          alt: 'A row of Readers.com gifting blocks headed For The Busy Parents, For your Friend at the Office, For the Bookworm and For the Sun Chaser',
          label: 'readers.com · gifting row',
          /* parked: 'Four blocks, four sentences, one job each: name a person the shopper
             knows and give them a reason that sounds like something they would have said
             themselves. “They can always use a backup pair” is the whole argument for the
             category.'                                                                 */
          note: 'During the holiday season, we had a “Gift Guide” section where people could shop by “Personality” to find the perfect eyewear for whoever they have in mind.'
        } },

        { asset: {
          image: 'img/sites/fg-collections.jpg',
          alt: 'The What’s Trending row on fostergrant.com: collection blocks for Love Island, Sharper Image and Wicked',
          label: 'fostergrant.com · collections',
          /* parked: 'Licensed collections, each with a borrowed voice to match and a legal
             line behind it. Three paragraphs that have to sound like three different
             brands and still read as one page.'                                     */
          note: 'Trendy licensed collections, each with their own voice, selling point, and target demographic.'
        } },

        { heading: 'Product pages' },
        /* parked: 'The last surface before a decision. Short blocks, tight character
           limits, and every claim checked.'                                     */
        'The last touchpoint before checkout.',

        { asset: {
          image: 'img/sites/rea-pdp.jpg',
          alt: 'A Readers.com product page with a multipack prompt and a second-pair offer beside the Add to Cart button',
          label: 'readers.com · product page',
          /* parked: 'The prompts around Add to Cart are the ones that move a number.
             “Why stop at one pair?” is doing the same work as the gifting row above —
             making a second pair feel like the obvious amount to buy rather than an
             upsell.'                                                              */
          note: [
            'Those conversion-optimized prompts below “Add-to-Cart” change depending on the promotion and theme. As you can see in this screengrab, it says “Why stop at one pair?” with the sub-copy “Grab a second pair FREE. Use code BOGO”.',
            'A reminder and last push for customers to take advantage of savings and add more to their carts.'
          ]
        } },

        { asset: {
          image: 'img/sites/fg-pdp.jpg',
          alt: 'A Foster Grant product page for the Conan Multi Focus reader',
          /* parked note: 'The description and key features here are the same discipline
             as the thirty-brand range — SEO keywords, a strict character count, and the
             mandated lens language, in the brand’s own voice.'                      */
          label: 'fostergrant.com · product page'
        } },

        /* The description block on its own, from the Conan Multi Focus page.
           The shot above shows where a description sits; this one shows what
           it says — at 1440 wide the copy in a whole-page grab is eleven-point
           grey. Captured at deviceScaleFactor 3 so the text stays sharp when
           the card scales it up: the column is only 506 CSS px wide on the
           live page, against the 780 px the card gives it.                  */
        { asset: {
          image: 'img/sites/fg-conan-desc.jpg',
          alt: 'The Description block from the Conan Multi Focus reading glasses page on fostergrant.com',
          label: 'fostergrant.com · product description',
          /* parked: 'The description from that same page, in full. A hook, a paragraph
             that puts the reader in the situation, the mechanism broken into three
             bullets, the specs, and a three-beat close.'                         */
          note: 'The product description for the Conan Multi Focus™. Starting with an attention-grabbing hook, a paragraph that highlights the benefits of the product, then a description of the key features that make this product effective.'
        } },

        /* Four product descriptions lifted word for word off the live pages
           sat here — The Bookworm and The Francis Blue Light Reader from
           readers.com, Troy Multi Focus and the Collegiate Georgia Bulldogs
           Shield from fostergrant.com. Taken out on request. The whole block
           is recoverable from commit 5929e20, and the eight shots it used
           are still in img/fgx-products (rea-bookworm*, rea-francis*,
           fg-troy*, fg-collegiate-georgia*), unreferenced but untouched.  */

        { fineprint: 'Written as a contract copywriter for FGX International, which owns Foster Grant and Readers.com. Design, photography and merchandising belong to the brand teams; the copy is mine. Screens captured from the live sites in December 2026 — the promotions in them turn over constantly, the slots they sit in do not.' }
      ],
      excerpt: null,
      link: null
    },

    /* ---- REAL PROJECT: New Design High School homepage ---- */
    {
      id: 'new-design-high',
      eyebrow: 'New Design High School',
      /* The old title was the headline itself. It is still the hero in both
         images and the subject of the piece — the title just says what the
         work was now, the way the FGX ones do. */
      title: 'Homepage Hero and Below-the-Fold Redesign',   /* parked: 'Design the New World' */
      /* parked summaries, newest first:
           'Homepage copy re-write for an NYC public high school seeking to receive more
            student applications.'
           'Homepage copy and concept for an NYC public high school that has to win
            students in a city where teenagers rank their own schools.'            */
      summary: 'Revamping the homepage hero and below-the-fold for New Design High School, an NYC public high school in the Lower East Side of Manhattan.',
      footnote: '',          /* parked: 'Live site · NYC' */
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

      /* Pills and key/value table off, same as the FGX pieces. The renderer
         hides each block when its array is empty, so the values are parked
         here rather than deleted.

           tags: ['Website', 'Education', 'Brand voice', 'Concept']
           meta: { Client: 'New Design High School' },
                 { Role: 'Copy & concept, in collaboration' },
                 { Scope: 'Homepage — hero and below' },
                 { Status: 'Live' }                                         */
      tags: [],
      meta: [],

      body: [
        /* Parked, replaced by the ROT$ credit and the brief below. The asset
           labels further down still carry the collaboration split, so nothing
           here is claimed that these three paragraphs used to qualify.

             'New Design High is a New York City public school on the Lower East
              Side. In NYC, students rank the high schools they want, which means
              a school website is not a brochure - it is a pitch, read by a
              thirteen-year-old and the adult sitting next to them.'

             { heading: 'What was mine' }
             'The homepage was a collaboration, so rather than claim the page,
              here is the split. The body paragraph in the "Learning by doing"
              section is mine start to finish. About half the supporting
              sentence under the hero is mine. On the headline I was a sounding
              board rather than the author - though several of the routes on the
              table were mine. The statistics band was my suggestion but not my
              words.'

             { heading: 'The problem' }
             'Most school websites describe the institution: founded in, located
              at, committed to. None of that answers the question a student is
              actually asking, which is what will I become if I go here.'      */
        'I worked on this with <a href="https://www.rotsworldwide.io" target="_blank" rel="noopener">ROT$ Worldwide</a>, a creative agency based in Lower Manhattan that I’ve been working with since 2018.',

        'The brief was this:',

        /* The client's words, not mine - rendered in the centred .brief panel
           so it reads as a quotation of the brief rather than as part of my
           own write-up. */
        { brief: [
          'Create a new landing page for a future-forward public high school in the Lower East Side. The site should communicate the school’s progressive vision, creative energy, and real-world learning model in a way that drives parent interest and enrollment inquiries.',

          { heading: 'Primary Goal' },
          'Build a strong first-impression landing page that:',
          { bullets: [
            'showcases the school as modern, creative, and visionary',
            'reassures parents that the school is credible and structured',
            'motivates families to reach out for more information'
          ] },

          { heading: 'Audience' },
          '<strong>Primary</strong><br>Parents and guardians considering a high school placement for their child',
          '<strong>Secondary</strong><br>Prospective students and community stakeholders who want to understand the school’s approach',

          { heading: 'Core Messaging' },
          { bullets: [
            'This is not a traditional school experience',
            'Students learn by doing and build real portfolios',
            'The school prepares students for the future, not just standardized tests',
            'Creativity, communication, and problem-solving are central',
            'Students are encouraged to think big and solve real-world/global problems'
          ] },

          { heading: 'Tone and Voice' },
          { bullets: [
            'Confident',
            'Inspiring',
            'Modern',
            'Energetic',
            'Smart, but not academic or sterile',
            'Visionary, but still parent-friendly and reassuring'
          ] }
        ] },

        { heading: 'The Hero – Before' },   /* parked: 'The hero' */

        /* The before shots come off a saved copy of the previous site, opened
           locally and rendered at 1440. The page's own CSS and its carousel
           script were saved as local files that did not come with the copy,
           so the logo was repointed at the CDN original it names in
           data-dm-image-path and slick was reloaded from the same CDN the
           widget itself calls, then re-initialised with the widget's own
           config. Nothing else was touched: the copy, type and layout are
           the page's. Capture script: scratchpad/oldcap3.mjs.             */
        { asset: {
          image: 'img/ndhs/before-hero.jpg',
          alt: 'The previous New Design High homepage hero, reading “We’re not just a High School. We are a Coffee Shop, a Design Shop, a Youth Development Shop, an Event Space, and most importantly a Community.”',
          label: 'Before · the homepage hero as it was',
          /* parked: 'The hero before the rewrite. It lists what the school is
             - a coffee shop, a design shop, an event space, a community - and
             the line underneath talks about the staff: twenty years of
             experience, passionate about what we do. Nothing in it is
             addressed to the student doing the applying.'                   */
          note: [
            'The hero before the rewrite. It essentially lists FEATURES of the school – a coffee shop, a design shop, an event space, a community, the staff. But it doesn’t mention the BENEFITS that the students will receive.',
            'It also downplayed the school. “We’re not just a high school, we’re a coffee shop.” That doesn’t really entice parents or students. Why is a student-ran coffee shop important?',
            'It’s like with any product. Features themselves don’t sell. The benefits that those features provide are what matters. It’s the “Jobs to Be Done” framing in action.'
          ]
        } },

        /* The h3 rule in the sheet already sets headings in caps and letter-
           spaces them, so these two render as THE HERO - BEFORE / - AFTER
           without anything special in the string. */
        { heading: 'The Hero – After' },

        { asset: {
          image: 'img/ndhs/hero.jpg',
          alt: 'New Design High homepage hero: “Design the New World”',
          label: 'After · homepage hero',   /* parked tail: ' · sounding board + half the subtext' */
          /* parked: 'The headline came out of back-and-forth I was part of
             rather than something I wrote. What makes it work is that it is
             addressed to the reader - "Design the New World" is a thing they
             would be doing, not a claim the school makes about itself.
             Roughly half the sentence underneath it is mine.'              */
          note: [
            'The headline came out of about a week’s worth of back-and-forth and brainstorming with ROT$ Worldwide. It’s a huge step up from what existed on the page before.',
            'Some other alternatives I pitched were:'
          ]
        } },

        /* The pitched routes used to sit here as a `routes` panel - the three
           lines set as type, under the label "Alternate Headlines I Pitched",
           with a closing note: 'None of these ran. "Design the New World" came
           out of the same conversation, and it won on the same logic all three
           were reaching for - put the student in the sentence and give them
           something to do.' Replaced by mockups of each route in the real hero,
           which show the line at the size it would actually have run. The whole
           panel is recoverable from commit 1e2bd68.

           No label or note on these three: the headline is 100px type in every
           shot, so a caption repeating it is noise. The renderer only builds a
           figcaption when there is a label or a note, so they render bare. */
        { asset: {
          image: 'img/ndhs/route-think-big.jpg',
          alt: 'Mockup of the New Design High hero with the headline “Think Big. Think Design.”'
        } },

        { asset: {
          image: 'img/ndhs/route-lead-change.jpg',
          alt: 'Mockup of the New Design High hero with the headline “Lead and Change This World.”'
        } },

        { asset: {
          image: 'img/ndhs/route-unconventional.jpg',
          alt: 'Mockup of the New Design High hero with the headline “Unconventional by design.”'
        } },

        /* parked: { heading: 'Proof' } and its lead, 'A school can claim
           anything. Numbers can be checked - but only if the reader knows
           what a good number looks like.' - both set up the statistics band,
           which is gone. Title case here, like the two hero headings: the h3
           rule sets it in caps on the page. */
        { heading: 'Below the Fold' },

        /* The statistics band sat here, labelled 'Proof band - my suggestion,
           not my copy', with a note about pairing each figure against the
           citywide number. Taken out on request; recoverable from commit
           65bd773. img/ndhs/stats.jpg is still on disk, unreferenced but
           untouched. */
        /* A "Learning by doing" heading, a lead paragraph and the section's
           paragraph pulled out as a `quote` block sat here. Taken out on
           request; all three are recoverable from commit 65bd773. The pillars
           shot below still carries the paragraph in place, and its note still
           says which parts are mine. */
        /* The before shot of the old below-the-fold carousel sat here - the
           "Student Life / Encouraging life design" panel, labelled
           'Before - the first section below the fold', with a note about the
           three auto-rotating panels. Taken out on request. The whole block
           is recoverable from commit 36393f7, and img/ndhs/before-fold.jpg is
           still on disk, unreferenced but untouched. */
        { asset: {
          image: 'img/ndhs/pillars.jpg',
          alt: 'Section headed “Learning by doing. Designing what’s next.” with five pillars beneath it',
          /* parked label: 'After - section paragraph - mine. The five pillars
             - not all mine.' The note below still renders: the renderer builds
             a figcaption when there is a label OR a note. */
          /* parked: 'Every clause in that paragraph lands on the student
             rather than the school: they design, they present, they graduate
             with work that opens doors. The five pillars underneath were
             written across the team and are not all my words.'            */
          note: [
            'This below-the-fold section elaborates on the <strong>benefits</strong> the student will receive.',
            'The five pillars underneath were written as collaboration between the ROT$ team and I.',
            'The main subcopy beginning with “Students design and launch products…” was all written by me.'
          ]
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
      title: 'Agency Social Media Captions',   /* parked: 'The feed owes you nothing' */
      summary: 'Social media captions for 8 completely different brands. Including a high-end gym, an oncology practice, a co-working company, and more. Written in an agency setting.',   /* parked: 'Thirty-nine posts for eight agency clients — a gym, an oncology practice, a coworking company — where the copy is the only part of the post that is yours.' */
      footnote: '',          /* parked: '39 posts · 8 brands' */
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

      /* Pills and key/value table off, same as every other piece now. The
         renderer hides each block when its array is empty, so the values are
         parked here rather than deleted.

           tags: ['Social', 'Twitter', 'Facebook', 'LinkedIn', 'Brand voice']
           meta: { Agency: 'StellaPop' },
                 { Role: 'Copywriter' },
                 { Clients: '8' },
                 { Posts: '39' },
                 { Platforms: 'Twitter, Facebook, LinkedIn' }              */
      tags: [],
      meta: [],

      body: [
        /* Parked - the opening paragraph, 'The only part that is mine' with
           its two paragraphs, and 'Eight voices, held apart' with its one.
           All of it is recoverable from commit a4ad895.

             'Eight accounts running at once, across Twitter, Facebook and
              LinkedIn. A performance gym, a gynecologic oncology practice, a
              coworking company, a government-contract accounting firm, a
              school photographer, a medical real-estate brokerage, a CEO
              coaching brand, and the agency itself.'

             { heading: 'The only part that is mine' }
             'I wrote the copy. Not the photography, not the designed cards,
              not the offer. On a social post that is a narrow strip of the
              thing - and it is the strip that has to earn the half-second
              before a thumb keeps moving.'
             'Which changes what the copy is for. It cannot describe the
              image, because the image is already there. It has to supply the
              reason the image is worth stopping on, in a voice the reader
              will recognise as that brand and not the seven others.'

             { heading: 'Eight voices, held apart' }
             'The oncology practice and the gym are the test. Both talk about
              sleep, routine and mental health. One is talking to a woman
              three weeks after a cancer diagnosis, so the copy is quiet,
              second person, and never upbeat. The other is selling a
              membership, so the same subject arrives as a Performance Triad.
              Same topic, opposite register - and the register is the whole
              job.'                                                        */
        'During my time at Stellapop, an advertising agency based in the Washington D.C. Metro Area, I was writing social media captions for 8 different clients. (This was before A.I. was a thing BTW)',

        'These clients ranged from an oncology practice, a high-end gym, a medical real estate firm, and more.',

        'I wrote the copy on the images as well as the captions themselves.',

        { brands: {
          label: 'The accounts',
          items: ['StellaPop', 'District Offices', 'CAVU Advisors', 'Freed Photography',
                  'Southwest Women’s Oncology', 'CEO Tools 2.0', 'Optimum Human', 'Gittleson Zuppas Realty']
          /* parked note: 'A mix of created and curated posts - some written
             around an asset the client supplied, some written around an
             article worth passing on.'                                    */
        } },

        /* parked fineprint: 'Written as a copywriter at StellaPop, an
           advertising agency. The copy is mine; the photography, the designed
           cards and the offers that ran with these posts were produced by
           other people.' Both this and the brands note came out on request;
           recoverable from commit 44640b6. */

        { heading: 'The posts' },
        /* parked: 'Thirty-nine of them, grouped by client, as they ran.' */

        { pdf: {
          src: 'files/social-media-snippets.pdf',
          title: 'Social Media Copy Clips — thirty-nine posts for eight StellaPop clients',
          note: '34 pages · 13 MB',
          linkLabel: 'Open the PDF in a new tab'
        } }
      ],
      excerpt: null,
      link: null
    },

    /* ---- ADD YOUR NEXT COPYWRITING PROJECT HERE (copy the template above) ---- */
  ],

  /* ===================== TAB 2 — PASSION PROJECTS ===================== */
  passion: [

    /* The in-progress app placeholder tile sat here and came out on request.
       It was never filled in - every field still read [PLACEHOLDER] - so the
       Play tab now opens on the YouTube tile alone. The whole entry is
       recoverable from commit 4ea5406; for reference it was:

         id: 'app-in-progress', eyebrow: 'In progress',
         title: '[PLACEHOLDER] The application I'm building',
         summary: 'A thing I am making because it did not exist and the
                   absence was annoying me.',
         footnote: 'Ongoing - Product', placeholder: true,
         tags: ['Product', 'Design', 'Writing', 'Building in public'],
         meta: Status 'In development', Role 'Everything, currently',
               Started '[PLACEHOLDER]',
         body: six [PLACEHOLDER] blocks under 'Why I started it', 'Where it is
               now' and 'What it taught me about writing',
         link: null.                                                          */

    /* ---- PLACEHOLDER PROJECT 2: YouTube ---- */
    {
      id: 'youtube',
      eyebrow: 'Video',
      /* The three words after the brand are held together with non-breaking
         spaces so the title always breaks in the one place - after
         SocialSundae - instead of landing as 'SocialSundae My / YouTube
         Project'. Both lines still fit the tile at 390 wide.                */
      title: 'SocialSundae My\u00a0YouTube\u00a0Project',   /* parked: '[PLACEHOLDER] My YouTube project' */
      /* parked: 'Scripts, edits, thumbnails, and the ongoing discovery that
         talking is just writing with worse posture.' */
      summary: 'Scripts, thumbnails, storytelling – this was my main passion project for around 2 years. I learned a TON in the process.',
      footnote: '',          /* parked: 'Ongoing · Video' */
      placeholder: true,
      /* Bottom row off: no [PLACEHOLDER] chip, no arrow, no rule above them.
         The card ends on its summary. Drop this key to bring the row back. */
      foot: false,

      /* The tile art is composed, not a straight screenshot: the channel
         banner cover-cropped across the top of the 720x450 frame, and under
         it the avatar, the channel name and the subscriber count lifted off
         the clean channel header, with the YouTube mark on the right. Built
         by scratchpad/ytmake.mjs from the six screenshots Jacob sent, so it
         can be rebuilt if the channel art changes.                          */
      media: {
        image: 'img/youtube/tile.jpg',
        alt: 'The Social Sundae YouTube channel — banner, avatar and 1.09K subscribers'
      },
      /* The hero frame is 16:10 and contains rather than crops, so it takes the
         composed tile art rather than the channel shot - channel.jpg is 2.5:1
         and would letterbox inside it. The wide version runs full width as the
         first image in the body instead.                                     */
      hero: {
        image: 'img/youtube/tile.jpg',
        alt: 'The Social Sundae YouTube channel — banner, avatar and 1.09K subscribers'
      },
      accent: '#c4302b',
      /* Pills and key/value table off, same as every other piece now. The
         renderer hides each block when its array is empty, so the values are
         parked here rather than deleted.

           tags: ['Scripting', 'Editing', 'Audience', 'Voice']
           meta: { Status: 'Ongoing' },
                 { Role: 'Writer, host, editor' },
                 { Started: '[PLACEHOLDER]' }                                */
      tags: [],
      meta: [],
      body: [
        /* parked: '[PLACEHOLDER] What the channel is about and who it is for.' */
        'Currently all the videos are unlisted, so you won’t see them live on my channel.',
        'In a nutshell, here’s what the channel was all about and why I started it.',

        /* The channel header at full width. Built from the unannotated
           screenshot - the other copy of it had a red circle drawn round the
           follower count - with the banner composited above it. */
        { asset: {
          image: 'img/youtube/channel.jpg',
          alt: 'The Social Sundae channel page: a banner reading “social sundae — I’ll help you go from overthinking every interaction to feeling confident with anyone, anywhere,” above the channel name and 1.09K subscribers',
          label: 'The channel · @SocialSundae99'
        } },

        /* The two placeholder sections that stood here - 'The format' with one
           paragraph, and 'What I have learned' with three bullets - came out
           when the piece below was written, because it covers the same ground
           and they still read [PLACEHOLDER]. Recoverable from commit 4ca3c05. */

        { heading: 'About' },
        'Gen Z is… lonely. I’m sure you’ve seen the statistics. Here’s an AI Overview of the situation:',

        /* Quoted material, so it goes in the same panel the New Design High
           brief uses: set apart from Jacob’s own prose, with the overview’s
           own section headers and bullets kept. The lead-in phrase of each
           bullet is bolded the way the overview itself sets them.            */
        { brief: [
          { heading: 'Daily & Overall Loneliness Rates' },
          { bullets: [
            '<strong>Daily loneliness in young men.</strong> A Gallup World Poll found that 25% of U.S. men aged 15 to 34 felt lonely “a lot of the previous day,” compared to 18% of young U.S. women and 18% of U.S. adults overall.'
          ] },
          { heading: 'The “Friendship Recession” & Support Networks' },
          { bullets: [
            '<strong>Shrinking close friend circles.</strong> According to the Survey Center on American Life, the share of men with zero close friends jumped fivefold from 3% in 1990 to 15% in recent years. Over the same period, the share of men with six or more close friends fell by half, from 55% to 27%.',
            '<strong>Impact of being single.</strong> Single men experience the steepest drop-off, with 20% of unmarried, unpartnered men reporting having no close friends at all.',
            '<strong>Where young men turn for help.</strong> Only 22% of young men say they turn to a friend first when facing a personal problem—down from 45% in 1990. Instead, 36% of young men now turn to their parents first for emotional support.',
            '<strong>Emotional support gap.</strong> Just 21% of men report receiving emotional support from a friend in the past week, compared to 41% of women.'
          ] },
          { heading: 'Key Drivers Cited by Gen Z' },
          { bullets: [
            '<strong>Relationship status.</strong> In GWI’s generational breakdown, 31% of Gen Z men cited being single as a primary driver of their loneliness, compared to 17% of Gen Z women.',
            '<strong>More time spent alone.</strong> Analysis of the American Time Use Survey shows that 15- to 29-year-olds spend 45% more time alone than young people did in 2010.',
            '<strong>Digital saturation.</strong> While 73% of Gen Z reports feeling digitally exhausted, they average over 7 hours a day consuming online content. Around 12% of Gen Z men directly blame spending too much time on social media for their loneliness.'
          ] }
        ] },

        'You get the picture, it’s pretty gloomy for a lot of Gen Z guys!',
        /* parked: '…want to make new friends and have dating experiences, but…' */
        'The thing is, a lot of young men want to make new friends and initiate conversations with women, but they just don’t know how and are mostly worried about being creepy.',
        /* parked: '…wanting to say hi to that cute girl at the university library…' */
        'I myself went through a lot of these feelings growing up. Wanting to fit in, wanting to make new friends, wanting to say hi to a girl I liked at the university library, but worried that I’d come off as creepy or invasive.',
        'That fear overpowered me time and time again, so I never went for it. And my social life suffered as a result. Big time.',
        'In my early 20s, I decided enough was enough and I wanted to face my fears and challenge myself. In 2023, I solo traveled the world as a digital nomad, lived in cities where I knew nobody. Don’t get me wrong, I was scared, but that was the point. To face my fears.',
        /* parked: '...walk up and talk to girls that I wanted to get to know!
           The old fashioned way (Is this too crazy for a portfolio??? Oh well,
           it's what happened!)'                                               */
        'Dropping myself into these situations forced me to make new friends and actually walk up and talk to people I wanted to get to know!',
        'After months of this, I built up the realization that these fears that many of us have – of striking up conversations with strangers – are all in our heads. As long as we’re honest, playful, and approaching with good intentions – many strangers are open and receptive to being spoken to!',
        'As a result, I made dozens of new friends in places I lived in, including Mexico, Peru, and Argentina. I even met my girlfriend of over 3+ years now while living in Argentina, all because of a brave moment of saying hi and striking up a conversation with her (she was the receptionist at the gym I was going to!)',
        'My life changed a lot by forcing myself to be brave and talk to people I wanted to talk to instead of just staying in my own head. The entire trajectory of my life changed.',
        'So here’s why I made the channel. When I was young, I suffered more than I needed to. The reality is, I was just scared and didn’t have anyone to guide me. No older brothers, no male figures to help me understand how to be loose and social with strangers, to not take yourself too seriously.',
        /* parked: '...where I gave young men these same skills...'          */
        'I forced myself to learn these skills and wanted to make a YouTube channel where I taught young men these same skills and realizations.',
        'Through these videos, I monetized my experience through offering one-on-one coaching and online courses. I helped dozens of good-hearted, shy, young men gain confidence in themselves and it was an amazing experience. I did this from late 2024 to early 2026.',
        'Eventually, I realized that being a YouTuber within this niche was not something sustainable for me, as I’ve moved on from that chapter of my life and no longer related to those young men as much.',
        'But this experience taught me so much about marketing, about small business ownership, about branding, thumbnails, hooks, storytelling – I can go on and on.',
        'In the end, I made some money, about 1,100 subscribers, almost 100,000 views, and most importantly, helped dozens of young men change their lives forever. So that’s what I care most about.',

        /* The three YouTube Studio shots, straight off the dashboard. Labels
           only - no notes yet, because the copy around them is still
           [PLACEHOLDER]. Sources are in img/youtube/.                       */
        { heading: 'The numbers' },
        { asset: {
          image: 'img/youtube/subs.jpg',
          alt: 'YouTube Studio: Total subscribers, 1,093',
          label: 'Total subscribers'
        } },
        { asset: {
          image: 'img/youtube/views.jpg',
          alt: 'YouTube Studio views chart showing 98.8K views between November 2024 and December 2026',
          label: 'Views · Nov 14, 2024 – Dec 26, 2026'
        } },
        { asset: {
          image: 'img/youtube/top-video.jpg',
          alt: 'The channel’s most-watched video, with 23,001 views and 234 comments',
          label: 'The most-watched video · 23,001 views, 234 comments'
        } },

        /* The sixteen comment screenshots stacked into one image rather than
           sixteen asset frames: they were all captured at the same text size,
           so a single column keeps them consistent and saves fifteen card
           borders. Built by scratchpad/ytcomments.mjs from the screenshots,
           each cropped to its content box and laid out on the same background
           with a hairline between them. Rebuild it there to add more.        */
        { asset: {
          image: 'img/youtube/comments.jpg',
          alt: 'A column of comments left on the videos, among them “I applaud your depth and curiosity. Instant subs!”, “i needed to hear this! Thank you!!!”, “Was watching this video and thought he had about 100k subscribers — was a bit shook cause the quality is crazy good” and “Wonderful video. This advice is realer than the rest on youtube.”',
          label: 'Some of the comments'
        } }
      ],
      excerpt: null,
      /* Swap in your channel: { label: 'Watch on YouTube', href: 'https://youtube.com/@you' } */
      link: null
    },

    /* ---- THIS WEBSITE ---------------------------------------------------
       The piece about the site you are reading it on. Its images are
       screenshots of this page in both themes, captured at 1440x900 by
       scratchpad/sitecap.mjs - rerun it after a redesign and they update.
       --------------------------------------------------------------------- */
    {
      id: 'this-website',
      eyebrow: 'Vibe coded',
      title: 'This Website',
      /* parked: 'I built this site from scratch without knowing how to code.
         The whole thing came out of writing - which, conveniently, is the one
         thing I can do.'                                                    */
      summary: 'I built this site from scratch by vibe coding. The whole thing came out of writing and describing what I was imagining.',
      footnote: '',
      placeholder: false,
      foot: false,

      media: {
        image: 'img/this-site/tile.jpg',
        alt: 'The homepage of this site: a photo, the handwritten line “I write and create stuff.”, a row of brand logos and the Work / Play switch'
      },
      hero: {
        image: 'img/this-site/hero.jpg',
        alt: 'The homepage of this site in its Work theme'
      },
      accent: '#6b5bd2',

      /* Pills and key/value table off, same as every other piece. */
      tags: [],
      meta: [],

      body: [
        'I vibe coded this entire website.',
        /* parked: '…no excuse any more for a creative professional not to
           fully harness…' */
        'My view is that there is no excuse for a creative professional to not fully harness the power of AI.',
        /* parked tail: '…Knowing how to code was the biggest one.' */
        'I have always wanted to express my creativity more, but there were a lot of technological barriers to entry in the way. Knowing how to code was one of them.',
        'Vibe coding took that barrier away. I took a vibe coding course, learned how to set it all up, and was able to build this website from scratch using my imagination and my ability to express my thoughts through writing.',

        /* A 'Two themes, one page' heading, its paragraph and a shot of the
           dark theme sat here and came out on request. img/this-site/play.jpg
           stays on disk, unreferenced; the block is recoverable from commit
           13b05b5.                                                          */
      ],
      excerpt: null,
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
  copywriting: 'Copy I’ve written and contributed to during my 5+ years at Foster Grant International (an EssilorLuxottica company), alongside a handful of agency side projects.',
  /* parked: 'A few creative projects I worked on for fun. I learned a lot in the process!' */
  passion: 'A few marketing-adjacent creative projects I worked on for fun. I learned a lot in the process!',
  journal: 'Longer thoughts, loosely edited. Written for the pleasure of the sentence rather than the click.'
};
