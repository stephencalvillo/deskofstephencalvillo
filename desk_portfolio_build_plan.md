# Interactive Desk Portfolio — Top-Down Desk Build Plan for Cursor

## Goal
Build a portfolio website whose homepage is a stylized top-down view of my desk. The experience should feel clean, premium, and interactive. Instead of a full front-facing desk scene, the homepage will now use a simplified overhead composition.

Each object on the desk should reveal something about me, my career, or my life. The interaction model should be more focused and structured than the earlier concept.

---

## Updated Product Vision
Create a portfolio that feels like exploring my desk from above.

The site should communicate:
- my career journey from education to professional roles
- selected case studies tied to meaningful stickers on my laptop
- music / creative energy through the phone
- personal life through the photo booth strip
- subtle tactile delight through hover sound interactions on the keyboard and mouse

This should feel like a thoughtful interactive portfolio, not a game and not a novelty microsite.

---

## Core Concept
The homepage is a top-down desk composition.

Main interactive elements:
- **Phone**: click the screen to play music
- **Laptop**: each sticker opens a window with information, imagery, and possibly video tied to a chapter of my journey
- **Photo booth strip**: opens a curated set of personal images
- **Keyboard**: hover triggers subtle typing sound / feedback
- **Mouse**: hover triggers subtle click sound / feedback
- **Coffee**: planned ambient object once visual is finalized

This version is more minimal and object-driven. The laptop becomes the primary storytelling device.

---

## Primary UX Hierarchy

### 1. Laptop = hero interaction
The laptop is the centerpiece and the main navigation system for the portfolio.

Each sticker on the laptop should represent a chapter in my story, such as:
- education / design roots
- freelance or studio work
- Fullscreen
- LinkedIn
- Lyft
- Stripe
- personal brand / identity

Clicking a sticker should open a dedicated window or floating panel with:
- a short overview
- supporting images
- optional embedded video
- links to a fuller case study if relevant

This should feel like opening a digital artifact on the desktop.

### 2. Phone = music
The phone should act as an audio interaction.

Clicking the phone screen should:
- play music or a playlist
- optionally open a small music player UI
- reinforce taste, personality, and atmosphere

### 3. Photo booth strip = personal life
The photo booth strip should open a small gallery of selected photos.

Content can include:
- family
- friends
- life moments

This should feel warm and personal, but still curated.

### 4. Keyboard and mouse = ambient delight
The keyboard and mouse do not need deep content.

Instead:
- hovering keyboard can trigger subtle typing audio and maybe key glow or soft highlight
- hovering mouse can trigger subtle click audio and light hover feedback

These are atmospheric touches, not content containers.

### 5. Coffee = ambient object
Coffee will likely be added later as a supporting object.

Possible roles:
- presence
- ritual
- current status
- visual balance in the scene

For now, keep it out of scope until the right asset is chosen.

---

## Updated Narrative Model
The site is now less about many small desk stories and more about a few strong interactions.

### Primary narrative
- laptop stickers tell the career story

### Secondary narrative
- phone reveals music / taste
- photo strip reveals personal life

### Ambient narrative
- keyboard and mouse provide sound-based feedback
- coffee adds warmth later

---

## Recommended Tech Stack
Use this stack for MVP:
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Motion / Framer Motion
- shadcn/ui or Radix UI for dialogs / sheets / floating windows
- Howler.js or native audio for hover/click sound playback

Optional later:
- CMS or structured JSON source for case-study content
- lightweight media viewer for image/video galleries

Do not use 3D.
Do not use canvas first.
Use a DOM-based layered interface for speed and control.

---

## Recommended Build Strategy
Build the homepage as a top-down layered composition.

Use:
- a static desk background
- separately positioned interactive objects on top
- a central laptop component with clickable sticker hit areas
- reusable window/modal components for opened content

The scene should be data-driven and easy to update.

---

## Updated Object Inventory

### Laptop
Purpose: hero navigation and case-study system

Interaction:
- each sticker is individually clickable
- clicking a sticker opens a floating window or panel

Window content can include:
- title
- role / company / era
- short narrative
- images
- optional video
- CTA to deeper case study page

Suggested sticker mapping:
- school / graphic design roots
- personal logo / identity
- Fullscreen
- LinkedIn
- Lyft
- Stripe
- freelance / studio if needed

### Phone
Purpose: music and atmosphere

Interaction:
- click the active phone screen
- reveal a small player or directly trigger music playback

Possible content:
- curated playlist
- favorite songs while designing
- now playing state

### Photo booth strip
Purpose: personal photos

Interaction:
- click to open image viewer / lightbox / small modal gallery

Content:
- family
- friends
- selected snapshots

### Keyboard
Purpose: tactile hover feedback

Interaction:
- hover or focus triggers subtle typing sound
- optional visual highlight or glow

### Mouse
Purpose: tactile hover feedback

Interaction:
- hover or focus triggers subtle click sound or motion feedback

### Coffee
Purpose: ambient supporting object

Status:
- planned for later
- do not block MVP on finding the right coffee asset

---

## UX Principles

### 1. Make the laptop the anchor
The user should immediately understand that the laptop is the main interactive area.

### 2. Keep the interaction model simple
There are now only a few object types:
- sticker windows
- media gallery
- music interaction
- sound-hover interactions

### 3. Preserve usability
Even though this is conceptual, the site still needs:
- standard navigation
- direct access to work / about / resume / contact
- a clear path to case studies

### 4. Keep it polished and restrained
Avoid turning every object into an over-animated gimmick.

### 5. Make sound optional and respectful
Audio interactions should:
- be subtle
- never autoplay unexpectedly
- respect mute preferences
- ideally be disabled by default until the user interacts

---

## Information Architecture

### Homepage
- top-down desk scene
- laptop at center as main interactive system
- phone, photo booth strip, keyboard, mouse as supporting interactions
- subtle intro text / title

### Work / Case Studies
- deeper pages linked from sticker windows
- structured case studies with richer content

### About
- personal background and philosophy

### Resume
- experience timeline and downloadable resume

### Contact
- email / LinkedIn / links

---

## Interaction Model

### Sticker windows
Use for laptop stickers.

Behavior:
- click sticker
- open floating draggable-style window or clean anchored modal
- show story, media, and CTA

This should feel like opening a desktop window.

### Music player
Use for phone.

Behavior:
- click phone screen
- reveal player controls or trigger playlist

### Photo gallery
Use for photo booth strip.

Behavior:
- click strip
- open image viewer or lightbox

### Sound hover
Use for keyboard and mouse.

Behavior:
- hover or focus triggers low-volume sound and visual response

---

## Visual Direction
The updated visual system should feel:
- minimal
- premium
- dark and atmospheric
- tactile
- cleanly composed

Because the view is top-down, composition matters a lot.

Guidance:
- keep generous negative space
- let the laptop remain the dominant focal point
- avoid cluttering the desk with too many extra objects
- use lighting, shadows, and gradients carefully
- make the stickers feel distinct and clickable

---

## Screen Glow System (Global Ambient Feedback)

Add a global ambient light layer that simulates the glow from an off-screen monitor reflecting onto the wall/desk.

### Purpose
- Reinforce the feeling that the desk is “alive”
- Tie all interactions together with a shared visual response
- Subtly mimic real-world screen light changes while working

### Behavior
- Default state: very soft, low-opacity gradient glow at the top of the scene
- On hover over any interactive object:
  - glow intensity increases slightly
  - color shifts (quick pulse or smooth transition)
- On click interactions:
  - slightly stronger pulse or short flash
  - then decay back to baseline

### Design Guidelines
- Keep it subtle (never distracting)
- Avoid saturated colors; use muted tones (blue, purple, warm white)
- Use blur + gradient for realism
- Respect reduced motion preferences

### Implementation Approach
Create a top-level component that sits above the background but below all objects:

Component: `ScreenGlowLayer`

Responsibilities:
- render gradient overlay
- respond to global hover/click state
- animate opacity + color

Example (conceptual):

```tsx
<div className="pointer-events-none absolute inset-0">
  <motion.div
    className="absolute top-0 left-0 right-0 h-[40%] blur-3xl"
    animate={{
      opacity: glowIntensity,
      background: `radial-gradient(circle at 50% 0%, ${glowColor}, transparent)`
    }}
    transition={{ duration: 0.3 }}
  />
</div>
```

### State Model
Create a global UI state (context or store):

```ts
{
  glowColor: string
  glowIntensity: number
}
```

### Interaction Hooks
Each interactive object should trigger glow updates:

- onHoverStart → set subtle color + increase intensity
- onHoverEnd → return to base state
- onClick → trigger stronger pulse (temporary state)

### Color Strategy
Map objects to glow colors (optional but powerful):
- phone → warm tone
- stickers → brand or neutral cool tones
- photo strip → soft warm white
- keyboard/mouse → neutral cool pulse

### Performance Notes
- animate opacity and background only
- avoid expensive repaint patterns
- keep layer lightweight

---

## Audio Strategy
Audio should support delight, not overwhelm the experience.

### Rules
- no autoplay on page load
- hover sounds should be extremely subtle
- first interaction may unlock audio context
- provide a mute toggle if sound becomes a more important part of the site

### Audio use cases
- keyboard: soft typing loop or short tactile tap
- mouse: soft click tick
- phone: music playback when activated

---

## Suggested Data Model

```ts
export type StickerContent = {
  id: string
  title: string
  subtitle?: string
  period?: string
  body: string
  images?: string[]
  videos?: string[]
  cta?: {
    label: string
    href: string
  }
}

export type DeskObject = {
  id: string
  type: 'laptop' | 'phone' | 'photoStrip' | 'keyboard' | 'mouse' | 'coffee'
  interaction: 'window' | 'gallery' | 'audio' | 'soundHover' | 'none'
  ariaLabel: string
}

export type Sticker = {
  id: string
  label: string
  asset: string
  position: {
    x: number
    y: number
    w: number
    h: number
    rotation?: number
  }
  contentKey: string
}
```

---

## Suggested Content Structure

```ts
export const stickers = [
  {
    id: 'stripe',
    label: 'Stripe',
    asset: '/stickers/stripe.png',
    position: { x: 0.72, y: 0.2, w: 0.14, h: 0.18, rotation: 8 },
    contentKey: 'stripe'
  },
  {
    id: 'lyft',
    label: 'Lyft',
    asset: '/stickers/lyft.png',
    position: { x: 0.74, y: 0.56, w: 0.16, h: 0.14, rotation: 3 },
    contentKey: 'lyft'
  }
]
```

```ts
export const stickerContent = {
  stripe: {
    title: 'Stripe',
    subtitle: 'Product Designer',
    body: 'Designing tools that help businesses run and grow, with a focus on AI and simplifying complex workflows.',
    images: ['/case-studies/stripe/1.jpg'],
    videos: [],
    cta: { label: 'View case study', href: '/work/stripe' }
  }
}
```

---

## Suggested App Structure

```txt
/app
  page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  about/page.tsx
  resume/page.tsx
  contact/page.tsx
/components
  desk/
    TopDownDeskScene.tsx
    DeskBackground.tsx
    Laptop.tsx
    LaptopSticker.tsx
    Phone.tsx
    PhotoStrip.tsx
    Keyboard.tsx
    Mouse.tsx
    Coffee.tsx
  overlays/
    FloatingWindow.tsx
    MediaLightbox.tsx
    MusicPlayer.tsx
  ui/
    Header.tsx
    SoundToggle.tsx
    WindowChrome.tsx
/data
  stickers.ts
  stickerContent.ts
  photos.ts
  playlists.ts
/public
  /desk
  /stickers
  /photos
  /case-studies
  /audio
```

---

## Component Responsibilities

### TopDownDeskScene
- renders the full desk scene
- manages active object state
- coordinates windows, gallery, and music interactions

### Laptop
- renders laptop base asset
- renders sticker hit areas
- handles sticker click interactions

### LaptopSticker
- reusable positioned sticker component
- supports hover, focus, and click states

### Phone
- renders phone asset and active screen area
- opens or controls music player

### PhotoStrip
- opens gallery / lightbox

### Keyboard
- handles hover sound effect and optional highlight

### Mouse
- handles hover sound effect and optional highlight

### FloatingWindow
- desktop-style information panel for sticker content
- supports image/video sections

---

## Responsive Strategy
Desktop should be the primary experience.

### Desktop
- full top-down scene
- all objects visible
- floating windows feel natural

### Tablet
- preserve composition but reduce scale complexity
- simplify floating window placement if needed

### Mobile
- use a guided version rather than forcing the full layout
- stack or section the interactions
- make laptop stickers accessible through a simplified list or zoomed laptop view

Do not assume the desktop layout will scale directly to mobile.

---

## Accessibility Requirements
- all sticker hit areas must be keyboard accessible
- interactive objects should use semantic buttons
- windows and galleries need proper dialog behavior
- sound effects should not be the only feedback mechanism
- provide visible focus states
- ensure all critical content is still accessible without hover

---

## Performance Requirements
- optimize all image assets
- lazy-load windows with heavier media
- lazy-load videos
- avoid too many simultaneous motion effects
- manage audio efficiently

---

## MVP Scope
For the first version, build only:
- top-down desk homepage
- laptop with clickable stickers
- phone with music interaction
- photo booth strip gallery
- keyboard and mouse hover feedback
- global nav and basic supporting pages

Out of scope for MVP:
- coffee unless asset is ready
- drag-and-drop windows
- advanced parallax
- complex audio system
- CMS integration

---

## Development Phases

### Phase 1 — Foundation
Goal: establish the top-down desk and core interaction system

Tasks:
- set up Next.js app with TypeScript and Tailwind
- scaffold pages: home, work, about, resume, contact
- build top-down desk layout
- create sticker config and content model
- build laptop and individual sticker hit areas
- build floating window component
- connect at least 3 stickers to content

Definition of done:
- user can land on homepage and open sticker windows from laptop

### Phase 2 — Supporting interactions
Goal: add supporting desk behaviors

Tasks:
- add phone interaction and music player
- add photo booth gallery
- add keyboard hover sound + visual state
- add mouse hover sound + visual state
- add sound toggle if needed

Definition of done:
- supporting objects feel cohesive and enhance the scene

### Phase 3 — Content expansion
Goal: expand the career journey content

Tasks:
- add remaining stickers
- add richer media to windows
- link windows to deeper case-study pages
- refine copy and sequencing

Definition of done:
- laptop tells a full career journey from education to current work

### Phase 4 — Polish
Goal: make it feel premium

Tasks:
- refine shadows, transitions, and hover states
- improve responsiveness
- tune audio behavior
- add coffee object if desired
- improve onboarding / discoverability

Definition of done:
- experience feels intentional, memorable, and professionally polished

---

## Cursor Build Instructions
Ask Cursor to build the experience in this order:

1. Create a Next.js App Router project with TypeScript and Tailwind
2. Scaffold the top-down homepage scene
3. Build the laptop as the main interactive component
4. Add clickable sticker hotspots positioned over the laptop
5. Create a reusable floating window component for sticker content
6. Connect 3 initial stickers to real content
7. Add the phone music interaction
8. Add the photo booth strip gallery
9. Add keyboard and mouse hover sound feedback
10. Add responsive behavior and accessibility improvements

Important implementation note:
Start with placeholders for media and audio so the interaction system is working before all assets are finalized.

---

## Updated Success Criteria
The final site should make someone feel:
- this is a memorable portfolio concept
- the interaction design is thoughtful and restrained
- the laptop tells a compelling career story
- the supporting objects make the site feel personal
- the site is creative but still easy to understand and navigate

---

## Final Direction for Cursor
Build a premium interactive portfolio homepage based on a top-down view of my desk. Make the laptop the hero interaction, with each sticker acting as a gateway into a chapter of my education or career. The phone should support music playback, the photo booth strip should open a small personal gallery, and the keyboard/mouse should provide subtle sound-based hover delight. Keep the experience data-driven, accessible, elegant, and recruiter-friendly. Prioritize clarity, polish, and storytelling over gimmicks.

