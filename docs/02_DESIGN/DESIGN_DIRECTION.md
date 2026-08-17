# NEXUS DESIGN DIRECTION

**Project:** NEXUS  
**Directory:** `docs/02_DESIGN/DESIGN_DIRECTION.md`  
**Status:** Authoritative  
**Purpose:** Define the visual, interaction, compositional, and experiential direction for the NEXUS website.

---

## 1. Purpose

This document defines how NEXUS should **look, feel, move, and communicate visually**.

It is the primary design-direction document for implementation.

It exists to prevent the site from becoming:

- a generic SaaS landing page
- a template-based agency website
- an overly decorative "creative agency" site
- a collection of fashionable UI patterns without a coherent system
- a dark website that mistakes darkness for sophistication
- an AI-generated visual collage
- an interaction showcase with weak communication

NEXUS should instead feel like a **high-end digital studio with strategic intelligence**.

The design should communicate:

> **Precision. Clarity. Intelligence. Restraint. Capability.**

---

# 2. Design North Star

The NEXUS visual experience should feel like:

> **A sophisticated editorial publication crossed with a precision digital product studio.**

It should have the confidence of a premium consultancy without looking corporate.

It should have the craft of a design studio without becoming self-indulgent.

It should have the technical credibility of a product company without becoming a developer portfolio.

It should feel:

```text
Editorial
+
Technical
+
Architectural
+
Human
+
Precise

3. The Desired Emotional Response

The visitor should progressively feel:

First impression

"This is different."

After reading the hero

"They understand what they're talking about."

After exploring

"They think more deeply than a typical agency."

After seeing the work

"They can actually execute."

Before contacting

"These are probably people I can trust with something important."

The design must support this progression.

4. Visual Positioning

NEXUS should occupy this visual territory:

                  HIGH CRAFT
                      ↑
                      │
          Editorial   │   Experimental
              ●       │
                      │
 QUIET ───────────────┼────────────── LOUD
                      │
              ●       │
          NEXUS        │
                      │
                      ↓
                 HIGH UTILITY

NEXUS is not trying to be the loudest website in the category.

It is trying to be the most intentional.

5. Design Principles

The entire system follows ten principles.

01 — Clarity Over Decoration

Visual elements must improve understanding.

If an effect exists only because it looks impressive, question it.

02 — Editorial Before SaaS

Avoid the visual language of generic SaaS:

excessive rounded cards
gradient blobs
floating dashboard screenshots everywhere
giant pill buttons
endless feature grids
meaningless metrics

NEXUS should feel more editorial and composed.

03 — Precision Creates Luxury

Premium perception comes from:

spacing
typography
alignment
proportion
restraint
consistency
image selection
interaction quality

Not from adding more visual effects.

04 — Contrast Creates Hierarchy

Use contrast deliberately across:

scale
weight
density
color
space
motion

Not everything should compete for attention.

05 — One Strong Idea Per Section

Every section should have a dominant visual and conceptual idea.

Avoid visual soup.

06 — Typography Is a Primary Design Element

Typography should do much of the visual work.

Do not rely on cards and graphics to create hierarchy that typography could establish more elegantly.

07 — Systems Over Components

Components should feel like members of one design system.

Do not create every section as a separate visual universe.

08 — Motion Supports Meaning

Animation should:

establish hierarchy
reveal relationships
provide feedback
reinforce continuity
make transitions feel intentional

Never animate simply because animation is available.

09 — Human + Machine

NEXUS can reference technology and AI, but the visual language should remain human.

Avoid turning the entire site into:

circuitry
glowing neural networks
robot imagery
holographic interfaces
abstract AI brains
endless terminal windows
10 — Restraint Is a Feature

The website should know when to stop.

A premium experience does not need to fill every available pixel.

6. Overall Visual Character

The design should combine:

Dark-first foundation

A sophisticated dark canvas creates depth and establishes the NEXUS environment.

Warm accent

A restrained amber/gold signal provides identity and visual punctuation.

Editorial typography

Large headlines create confidence and rhythm.

Technical metadata

Small mono labels provide precision and structure.

Fine rules

Thin dividers create architectural organization.

Controlled imagery

Visuals should feel intentional rather than decorative.

Subtle motion

Movement should reveal the system rather than distract from it.

7. Color Direction

The color system should be dark-first.

Conceptually:

Primary Canvas
████████████████


Elevated Surface
████████████████


Primary Text
████████████████


Secondary Text
████████████████


Muted Text
████████████████


Signal / Accent
████████████████

The implementation should define exact tokens.

Do not introduce arbitrary colors at component level.

8. Color Philosophy

The palette should feel:

dark
warm
sophisticated
slightly industrial
highly legible

Avoid making the site pure black unless required.

A near-black canvas provides greater depth and makes surfaces easier to distinguish.

9. Recommended Color Roles

Use semantic roles rather than component-specific colors.

Example:

--background
--background-elevated
--surface
--surface-hover
--border
--border-strong


--foreground
--foreground-secondary
--foreground-muted


--accent
--accent-foreground


--success
--warning
--error

The exact implementation values belong in the design tokens.

10. Accent Color

The NEXUS accent should function as a signal, not a paint bucket.

Use it for:

key interaction states
active indicators
small labels
rules
selected states
important data
occasional visual highlights
primary CTA emphasis

Do not flood entire sections with accent color.

11. Accent Restraint

A useful principle:

If everything is highlighted, nothing is highlighted.

The accent should feel valuable because it is scarce.

12. Surface Hierarchy

The dark interface should have subtle layers.

Conceptually:

Canvas
  └── Section
       └── Surface
            └── Elevated Surface
                 └── Active Surface

Differences should often be created through:

tiny luminance shifts
borders
shadows
spacing

rather than dramatic color changes.

13. Borders

Borders should be:

subtle
purposeful
consistent

Use them to communicate:

grouping
separation
interaction
hierarchy

Avoid heavy borders around every component.

14. Radius Philosophy

NEXUS should avoid the overly rounded SaaS aesthetic.

Prefer:

small radii
moderate radii
occasional square corners

rather than:

giant rounded containers
pill-shaped everything

Buttons may use moderate rounding.

Cards should generally feel architectural rather than bubbly.

15. Typography

Typography is one of the primary differentiators of the site.

Recommended system:

Headlines

Space Grotesk

Body

Inter

Technical / Metadata

JetBrains Mono

These choices should be implemented through the site's typography tokens.

16. Typography Personality
Space Grotesk

Communicates:

modernity
intelligence
technology
editorial confidence
Inter

Communicates:

readability
neutrality
usability
JetBrains Mono

Communicates:

precision
systems
technical detail
metadata

The combination creates the intended NEXUS character.

17. Font Hierarchy

The hierarchy should be obvious.

Conceptually:

Display
    ↓
H1
    ↓
H2
    ↓
H3
    ↓
Body
    ↓
Small
    ↓
Metadata

Do not create dozens of typography variants.

18. Display Typography

Hero typography should be large enough to create an immediate visual statement.

It should not necessarily fill the entire screen.

Large type should feel:

deliberate
editorial
confident

Avoid:

enormous type simply for spectacle.

19. Headline Width

Large headlines should generally have a controlled maximum width.

This creates:

stronger rhythm
better readability
intentional line breaks

Do not allow headlines to stretch indefinitely across the viewport.

20. Line Height

Headlines should use relatively tight line height.

Body copy should breathe.

Technical labels can use tighter line height.

The typography system should define these relationships globally.

21. Letter Spacing

Use letter spacing sparingly.

Slightly increased tracking works well for:

uppercase metadata
labels
navigation
technical indicators

Avoid excessive tracking on body copy.

22. Grid

The layout should use a strong underlying grid.

Recommended conceptual structure:

┌──────────────────────────────────────────┐
│ margin │ content grid │ margin            │
│        │              │                   │
│        │              │                   │
└──────────────────────────────────────────┘

The grid should support:

alignment
asymmetry
editorial composition
consistent gutters
23. Grid Philosophy

The grid should be visible through relationships, not necessarily through literal lines.

A visitor should subconsciously feel:

Everything belongs somewhere.

24. Asymmetry

NEXUS should use controlled asymmetry.

Examples:

headline on one side
supporting text offset
visual crossing the grid
asymmetric case-study composition
oversized number paired with compact explanation

Asymmetry should feel designed.

Never random.

25. Alignment

Alignment should be exceptionally disciplined.

Elements should share:

left edges
baselines
column boundaries
visual anchors

A premium site often feels premium because nothing is accidentally misaligned.

26. Whitespace

Whitespace is structural.

Use it to:

separate ideas
create hierarchy
slow the experience
emphasize important statements
create premium perception

Do not automatically compress sections to fit more content.

27. Section Spacing

Large sections should have generous vertical spacing.

The page should feel like a sequence of editorial compositions rather than a stack of UI components.

28. Section Transitions

Sections should transition through:

whitespace
rules
color shifts
typography
imagery
subtle motion

Avoid using a card container to define every section.

29. Hero Direction

The hero is the primary statement of the brand.

It should feel:

immediate
confident
spacious
editorial
technically refined

Recommended structure:

small signal / eyebrow


large positioning statement


supporting explanation


primary CTA
secondary navigation/action


subtle system visual
30. Hero Visual

The hero visual should communicate the NEXUS idea of connection.

Potential visual language:

connected nodes
architectural geometry
intersecting systems
data-like relationships
typographic structures
restrained generative forms

Avoid literal stock imagery.

31. Hero Motion

If animated, the hero should have extremely subtle movement.

Possible behavior:

nodes slowly reposition
lines establish relationships
signal passes through the system
typography reveals progressively

The animation should remain elegant when viewed repeatedly.

32. Hero Performance

The hero must remain fast.

Never sacrifice:

page load
mobile responsiveness
accessibility
content readability

for a decorative hero effect.

33. Navigation

Navigation should feel minimal and confident.

Recommended conceptual structure:

NEXUS


Work
Capabilities
Approach
About


[Start a conversation]

Avoid excessive navigation items.

34. Navigation Behavior

Navigation should:

remain predictable
provide clear hover/focus states
transition smoothly
avoid excessive animation
remain usable on mobile

Sticky navigation may be used if it improves usability.

35. Navigation Visual Treatment

The navigation should not necessarily appear as a large floating card.

Consider a restrained system:

dark transparent background
subtle blur if appropriate
thin bottom border
compact spacing

The nav should support the page rather than dominate it.

36. Buttons

Buttons should feel tactile and intentional.

Primary button:

strong contrast
concise label
clear action
restrained radius
subtle hover response

Secondary button:

lower visual weight
clear boundary or text treatment

Avoid:

oversized pill buttons
gradients
excessive shadows
multiple competing primary buttons
37. Button Copy

Prefer:

Start a conversation

over:

Get Started

Prefer:

View the work

over:

Learn More

Prefer:

Discuss your project

over:

Contact Us

Specificity improves conversion.

38. Button Motion

Buttons may use:

subtle translation
background transition
border transition
icon movement

Do not use aggressive scaling.

The interaction should feel precise.

39. Cards

Cards should be used when the content genuinely benefits from containment.

Good uses:

case studies
capability summaries
structured information
selected proof
process steps

Bad uses:

every paragraph
every section
decorative containers around simple text
40. Card Philosophy

Cards should feel like information objects, not UI decoration.

Avoid:

╭────────────────────╮
│ rounded everything │
│                    │
│ giant icon         │
│                    │
│ marketing copy     │
│                    │
│ Learn More →       │
╰────────────────────╯

This is generic SaaS design.

Prefer more editorial structures with:

strong typography
rules
image
metadata
controlled borders
asymmetric content
41. Capability Grid

If a capability grid is used, each item should have:

01
CAPABILITY


Short statement.


Relevant outcomes →

Do not use giant decorative icons.

42. Case Study Cards

Case-study cards should prioritize:

visual
project identity
problem / category
outcome
navigation

Example:

IMAGE


01 / DIGITAL EXPERIENCE


Rebuilding a complex service
around customer decisions.


View case study →
43. Imagery

Photography should be editorial rather than stock-like.

Preferred qualities:

natural
architectural
atmospheric
tactile
human
documentary
sophisticated

Avoid obvious corporate stock photography.

44. People Photography

If people appear:

Prefer:

candid
working
thinking
collaborating
environmental portraits

Avoid:

handshake photos
fake office smiles
posed team shots with crossed arms
generic boardroom imagery
45. Product / Interface Imagery

Screenshots should be treated as designed artifacts.

Do not simply place browser screenshots inside generic floating mockups.

Use:

scale
cropping
composition
contrast
layering

to make the work feel intentional.

46. Image Treatment

Images may use:

monochrome treatment
subtle grain
controlled contrast
dark overlays
cropping
edge-to-edge compositions

Do not apply filters merely for consistency.

The source image must remain credible.

47. Graphic Language

NEXUS can use a restrained graphic vocabulary:

thin lines
grids
nodes
coordinates
markers
numbers
technical labels
geometric structures
signal indicators

These should reinforce the concept of systems and connection.

48. The NEXUS Signal

The visual system may use a recurring "signal" motif.

Conceptually:

●──────────────●
      ╲
       ╲
        ●

The signal represents:

connection
information
movement
decision
communication

It should be subtle.

Do not turn every section into a node graph.

49. Technical Metadata

Small mono labels can create a useful technical/editorial layer.

Examples:

01 / STRATEGY


STATUS: ACTIVE


SELECTED WORK / 03


SCROLL TO EXPLORE


SYSTEM / EXPERIENCE

Use sparingly.

Metadata should create structure, not clutter.

50. Numbers

Large numbers can create rhythm.

Examples:

01
02
03
04

or:

05
YEARS

Numbers should support the content.

Never manufacture statistics for visual effect.

51. Rules and Dividers

Thin horizontal rules can create strong editorial rhythm.

Use them to separate:

projects
navigation
metadata
process stages
content groups

Keep them subtle.

52. Iconography

Use Lucide-style line icons when icons are necessary.

Icons should be:

simple
consistent
functional

Avoid mixing icon families.

Avoid decorative icon overload.

53. Illustration

Custom illustration should be restrained.

Good:

diagrams
systems
frameworks
conceptual relationships

Avoid generic:

abstract blobs
3D shapes
floating spheres
AI brains
colorful gradient illustrations
54. Backgrounds

Background treatments can include:

subtle noise
grid texture
radial light
fine lines
controlled gradients

They should remain secondary.

If the visitor notices the background before the content, it is too strong.

55. Grain

Subtle grain may be used to prevent the dark canvas from feeling digitally sterile.

Rules:

extremely low contrast
no visible repetition
no performance-heavy implementation
never interfere with readability
56. Gradients

Gradients are allowed but should be restrained.

Use gradients for:

atmospheric depth
subtle light
signal emphasis
image treatment

Avoid large trendy rainbow gradients.

57. Shadows

Shadows should be subtle.

Dark interfaces often benefit more from:

borders
luminance differences
layering

than from heavy shadows.

58. Glassmorphism

Glass effects should not be a default design language.

Use only where they provide functional or compositional value.

Avoid:

excessive blur
translucent cards everywhere
glowing borders
floating glass panels

These are rapidly becoming generic.

59. Dark Mode

Dark mode is the primary experience.

If light mode is implemented, it must remain visually intentional.

Do not simply invert colors.

The brand should remain recognizably NEXUS in either mode.

60. Responsive Design

The design must be conceived responsively rather than shrunk from desktop.

Priorities:

content hierarchy
readability
touch interaction
performance
visual composition
61. Mobile Experience

Mobile should feel like a deliberate composition.

Do not:

stack everything mechanically
preserve unnecessary desktop decoration
create horizontal overflow
shrink typography until it becomes weak

Instead:

simplify
reorder
crop
prioritize
62. Mobile Hero

The mobile hero should retain the core brand statement.

It should not become:

tiny headline + huge decorative animation.

The message remains primary.

63. Responsive Typography

Use fluid typography where appropriate.

Conceptually:

font-size: clamp(...)

The exact values should be established in implementation tokens.

The goal is controlled scaling rather than abrupt breakpoint jumps.

64. Responsive Grid

The grid should adapt through meaningful changes:

Desktop
12 columns


Tablet
8 columns


Mobile
4 columns

These are directional guidelines.

Implementation may adjust them based on actual content.

65. Motion Philosophy

Motion should feel like information moving through a system.

It should not feel like:

"Look what our animation library can do."

66. Motion Hierarchy

Use three levels:

Level 1 — Essential
hover
focus
active
loading
feedback
Level 2 — Structural
page entrance
section reveal
navigation transitions
Level 3 — Atmospheric
background movement
signal animation
subtle parallax

Level 3 is optional.

Never compromise Levels 1 or 2 to support Level 3.

67. Entrance Animation

Elements may reveal through:

opacity
slight translation
clipping
stagger

Keep movement small.

Avoid dramatic:

bouncing
spinning
scaling from zero
elastic entrances
68. Scroll Animation

Scroll-based effects should reinforce hierarchy.

Good:

A case-study image subtly reveals as the section enters.

Bad:

Every element flies in from a different direction.

The visitor should notice the content, not the animation.

69. Hover States

Hover should provide useful feedback.

Examples:

arrow moves slightly
border becomes more visible
image shifts subtly
text changes weight
accent signal appears

Avoid giant hover transformations.

70. Cursor Effects

Custom cursors are optional.

If implemented:

they must not interfere with accessibility
they must not replace native pointer behavior
they must remain subtle
they should disappear on touch devices

Do not use a custom cursor simply to appear "premium."

71. Reduced Motion

Respect:

prefers-reduced-motion

When reduced motion is requested:

remove nonessential animation
minimize transitions
preserve content
maintain functional feedback

Accessibility overrides aesthetics.

72. Loading States

Loading states should feel part of the system.

Use:

subtle progress indicators
skeletons where useful
clear status messaging

Avoid decorative loaders that delay understanding.

73. Interaction Design

Interactions should answer one of three needs:

Understand
Navigate
Act

If an interaction does none of these, question it.

74. Scroll Behavior

Smooth scrolling may be used selectively.

Do not create scroll hijacking.

The browser's native scroll behavior should remain predictable.

75. Accessibility

Accessibility is part of premium design.

Requirements include:

semantic HTML
keyboard navigation
visible focus states
sufficient contrast
descriptive labels
appropriate alt text
reduced-motion support
accessible forms
logical heading hierarchy

Do not sacrifice accessibility for visual purity.

76. Contrast

Text must remain readable against the dark canvas.

Muted text should still be comfortably legible.

Never use low-contrast text simply because it looks sophisticated.

77. Focus States

Focus states should be visible and intentional.

Never remove outlines without replacing them with an equivalent or stronger indicator.

The accent can be used as a focus signal.

78. Forms

Forms should feel calm and minimal.

Use:

clear labels
concise fields
helpful validation
clear CTA
visible state changes

Avoid asking for unnecessary information.

79. Contact Experience

The contact experience should feel like entering a conversation, not submitting a lead into a CRM.

Potential framing:

Tell us what you're trying to solve.

Supporting copy:

A few details are enough. We'll take it from there.

80. Error Design

Errors should feel calm.

Avoid red everywhere.

Use the appropriate semantic state without making the interface feel alarming.

81. Performance

Visual ambition must remain compatible with excellent performance.

Priorities:

Content
>
Interaction
>
Performance
>
Decoration

Never reverse this hierarchy.

82. Image Performance

Use:

modern formats
responsive image sizing
appropriate compression
lazy loading where appropriate
priority loading only for critical imagery

Hero imagery should be optimized aggressively.

83. Animation Performance

Prefer:

transform
opacity

Avoid expensive animation of:

layout
large shadows
filters
dimensions

Use GPU-friendly properties where appropriate.

84. Technical Design System

Implementation should centralize:

colors
typography
spacing
radius
shadows
breakpoints
motion durations
easing
z-index layers

Do not scatter magic values throughout components.

85. Spacing System

Use a consistent spacing scale.

Conceptually:

4
8
12
16
24
32
48
64
80
96
128
160

The exact production scale may be adjusted during implementation.

The principle is consistency.

86. Radius Tokens

Define a small number of radius tokens.

Example:

radius-sm
radius-md
radius-lg

Avoid arbitrary values such as:

17px
23px
31px
43px

unless there is a specific design reason.

87. Motion Tokens

Define:

duration-fast
duration-normal
duration-slow


ease-standard
ease-emphasis

Interactions should feel related.

88. Z-Index System

Use a deliberate layering model.

For example:

base
content
sticky
navigation
overlay
modal

Do not solve layering issues with:

z-index: 999999;
89. Component Consistency

Reusable components should preserve:

typography
spacing
border treatment
interaction states
motion language

A component should look like it belongs to NEXUS even when used in a new section.

90. Component Exceptions

Exceptions are allowed when they improve communication.

But every exception should answer:

Why does this section need something different?

If the answer is:

"Because it looks cool."

that is insufficient.

91. Visual Hierarchy Rules

Every screen should have:

Primary

One dominant focal point.

Secondary

Supporting information.

Tertiary

Metadata and navigation.

If everything is visually strong, the hierarchy has failed.

92. Visual Density

Use changes in density intentionally.

A page can move between:

Dense
  ↓
Open
  ↓
Dense
  ↓
Open

This creates rhythm.

Do not make every section equally dense.

93. Editorial Moments

The site should contain several moments where typography or imagery carries the entire section.

Examples:

Complexity is expensive. Clarity compounds.

with substantial whitespace.

These moments create memorability.

94. Visual Silence

Some sections should intentionally contain less.

Visual silence creates:

confidence
anticipation
hierarchy
emphasis

Do not fill empty space simply because it is empty.

95. Contrast Between Sections

Use different compositional modes.

For example:

Hero
→ Typography dominant


Capabilities
→ Structured grid


Case studies
→ Image dominant


Approach
→ Editorial sequence


Differentiation
→ Large statement


CTA
→ Minimal / focused

This prevents visual monotony.

96. Avoid Repetition

Do not build the entire homepage as:

Headline
Card Card Card

repeated six times.

Vary:

layout
scale
image treatment
density
alignment
interaction

while maintaining the same design system.

97. Design Tension

The best NEXUS compositions may contain controlled tension:

large type + tiny metadata
dark canvas + warm signal
dense information + large whitespace
technical detail + editorial composition
rigid grid + deliberate asymmetry

This tension creates sophistication.

98. Visual Metaphor: The System

The underlying metaphor is:

A network of connected decisions.

Strategy connects to experience.

Experience connects to design.

Design connects to technology.

Technology connects to outcomes.

The website itself should embody that relationship.

99. Visual Metaphor: Signal

A second metaphor is:

Signal through complexity.

The world is noisy.

NEXUS identifies what matters.

The visual system should therefore use:

contrast
hierarchy
alignment
signal color
controlled motion

to make important information emerge.

100. Design Anti-Patterns

The following should trigger immediate review.

Generic SaaS
excessive rounded cards
purple gradients
floating blobs
feature-card grids
Generic AI
neural network graphics
robot imagery
glowing brains
holographic dashboards
Generic Agency
giant "WE ARE NEXUS" intro
cinematic loading sequence
meaningless 3D objects
excessive page transitions
portfolio tiles without context
Overdesigned
animation everywhere
custom cursor everywhere
parallax everywhere
gradients everywhere
typography that sacrifices readability
Underdesigned
default Tailwind appearance
generic cards
unconsidered spacing
default button styling
unedited stock imagery

NEXUS must avoid both extremes.

101. The "Template Detection" Test

Ask:

If the NEXUS logo were removed, could this website be mistaken for a Webflow template?

If yes, the design needs another round.

102. The "Dribbble Shot" Test

Ask:

Does this design look impressive only in a screenshot?

If yes, it is probably too decorative.

The actual website must be:

usable
fast
readable
persuasive
accessible
103. The "Five-Second" Test

Show only the first viewport.

Can someone answer:

What is NEXUS?
What problem does it solve?
Why should I care?
What should I do next?

If not, visual polish cannot compensate.

104. The "Mute the Visuals" Test

Imagine all images and animations disappear.

Does the typography and content still communicate the proposition?

It should.

105. The "Remove the Copy" Test

Imagine all body copy disappears.

Does the visual hierarchy still communicate:

where to look
what is important
how sections relate?

It should.

The strongest design works with both.

106. Mobile QA Test

Before approval, test:

320px
375px
390px
430px
tablet
desktop
large desktop

Look for:

awkward line breaks
oversized type
horizontal overflow
broken grids
excessive whitespace
animation issues
CTA accessibility
107. Browser QA

At minimum validate:

Chrome
Safari
Firefox
mobile Safari
mobile Chrome

The experience should remain coherent.

108. Design Definition of Done

A section is complete when:

 It has one clear visual idea.
 Its hierarchy is obvious.
 Typography is intentional.
 Spacing follows the system.
 Colors use semantic tokens.
 Interactions have states.
 Motion has a purpose.
 Mobile composition is intentional.
 Accessibility requirements are met.
 Performance remains acceptable.
 It does not look like a generic template.
 It reinforces the NEXUS brand.
109. Implementation Rules for AI Agents

Before modifying or creating UI, the agent must read:

BRAND_STRATEGY.md
BRAND_VOICE.md
CONTENT_GUIDE.md
DESIGN_DIRECTION.md
NEXUS_PAGE_BLUEPRINT.md
NEXUS_VISUAL_DIRECTION.md
NEXUS_IMPLEMENTATION_SPEC.md

The agent must not invent a competing design system.

110. AI Agent Visual Guardrails

The implementation agent must:

reuse existing design tokens
reuse existing components
preserve typography hierarchy
preserve spacing rhythm
preserve color semantics
avoid arbitrary gradients
avoid excessive rounded cards
avoid unnecessary animation
avoid decorative AI imagery
avoid generic stock photography
avoid introducing new fonts without approval
avoid introducing new colors without approval
avoid replacing editorial composition with generic component grids
111. When to Create a New Component

Create a reusable component when:

the pattern occurs more than once
the interaction is complex
the visual treatment must remain consistent
the component represents a meaningful content type

Do not abstract merely to reduce line count.

112. When NOT to Create a Component

Do not create a component for every:

paragraph
label
wrapper
divider
one-off decorative element

Abstraction should support the design system.

It should not obscure it.

113. Design Decision Hierarchy

When making a design decision, prioritize:

1. User understanding
2. Brand positioning
3. Content hierarchy
4. Usability
5. Accessibility
6. Performance
7. Visual distinction
8. Decoration

If a decorative idea conflicts with clarity, clarity wins.

114. Design Review Questions

Before approving the finished website, ask:

Brand

Does this feel like NEXUS?

Strategy

Does the design reinforce the positioning?

Clarity

Can someone understand the proposition quickly?

Craft

Are spacing, typography, alignment, and details excellent?

Distinction

Does this look different from generic agency websites?

Restraint

Is anything here trying too hard?

Conversion

Does the visual hierarchy naturally guide action?

Trust

Does the site feel capable enough to handle an important problem?

115. Final Design Standard

NEXUS should not look expensive because it contains expensive-looking effects.

It should look expensive because every decision feels intentional.

The visitor should experience:

Attention
   ↓
Clarity
   ↓
Interest
   ↓
Trust
   ↓
Confidence
   ↓
Action

The visual system exists to support that progression.

116. Golden Rule

Make the important thing impossible to miss — and everything else quiet enough to support it.

That is the core of NEXUS design.

End of docs/02_DESIGN/DESIGN_DIRECTION.md
```
