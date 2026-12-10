# Design Intelligence Skills

## SK-17 - Visual Direction

<a id="sk-17"></a>

| Field | Value |
| --- | --- |
| ID | SK-17 |
| Domain | Design intelligence |
| Purpose | Choose an intentional visual direction before drawing screens. |
| Order in library | 1 of 76 |

> **Purpose**
>
> Choose an intentional visual direction before drawing screens.

### SK-17.1 Activation rules

<a id="sk-17-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When starting a new product, brand, or major redesign, before any UI is built. | When extending an existing design system with a documented direction. | Relevant project context and the stated inputs. |

### SK-17.2 Workflow

<a id="sk-17-2-workflow"></a>

1. Write the product's character in three to five adjectives and one sentence.

2. Collect references and explain what to borrow and what to avoid.

3. Define the visual thesis: one idea the design is built around.

4. Choose type, color, density, and motion to express the thesis.

5. Test the direction with two to three key screens.

6. Write the direction down so the team can apply it consistently.

### SK-17.3 Standards and best practices

<a id="sk-17-3-standards-and-best-practices"></a>

- One thesis per product, not per screen.
- Borrow principles, not pixel copies.
- Make the direction describable in a sentence.
- Test the direction on real content.
- Document what to avoid.

### SK-17.4 Implementation guidance

<a id="sk-17-4-implementation-guidance"></a>

Visual direction is the set of constraints that make a product recognizable. Without it, teams default to familiar patterns and the result looks generic. The direction should be specific enough that two designers can make different screens that feel like the same product.

Start with the product's character and the audience's context. A safety tool should feel calm and serious; a creative tool can feel energetic and expressive. Choose one thesis and use type, color, density, and motion to express it. Test the direction on real content before committing.

### SK-17.5 Anti-patterns

<a id="sk-17-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Starting with components | The layout is generic before the direction is defined. | Define the direction first. |
| Copying a reference wholesale | The result looks like the reference, not the product. | Borrow principles and adapt. |
| Too many ideas | The design feels incoherent. | Choose one thesis and cut the rest. |
| Ignoring content | The design breaks on real copy. | Test with real content early. |

### SK-17.6 Quality checks

<a id="sk-17-6-quality-checks"></a>

- [ ] The direction is stated in one sentence.
- [ ] References are explained, not only collected.
- [ ] Type, color, density, and motion express the thesis.
- [ ] The direction was tested on real content.
- [ ] The team can apply it without asking.
- [ ] Anti-patterns to avoid are documented.

### SK-17.7 Tools and references

<a id="sk-17-7-tools-and-references"></a>

- Mood board
- Reference analysis
- Type and color studies
- Real content samples

### SK-17.8 Inputs and outputs

<a id="sk-17-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Product character, audience, brand constraints, references. |
| Outputs | Visual direction brief with a thesis and constraints. |

### SK-17.9 Related skills

<a id="sk-17-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-18 | Skill | Typography |
| SK-19 | Skill | Color System |
| SK-20 | Skill | Spacing and Layout |
| SK-27 | Skill | Anti-Generic-AI Design |

### SK-17.10 Skill card

<a id="sk-17-10-skill-card"></a>

```yaml
name: Visual Direction
id: SK-17
domain: Design intelligence
purpose: Choose an intentional visual direction before drawing screens.
activate_when: >
  When starting a new product, brand, or major redesign, before any UI is built.
do_not_activate_when: >
  When extending an existing design system with a documented direction.
inputs: Product character, audience, brand constraints, references.
outputs: Visual direction brief with a thesis and constraints.
related: SK-18, SK-19, SK-20, SK-27
review_cadence: quarterly
owner: agent skill system
```

### SK-17.11 Activation prompt

<a id="sk-17-11-activation-prompt"></a>

```text
Use the Visual Direction skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-18 - Typography

<a id="sk-18"></a>

| Field | Value |
| --- | --- |
| ID | SK-18 |
| Domain | Design intelligence |
| Purpose | Build a type system that supports hierarchy, reading, and brand. |
| Order in library | 2 of 76 |

> **Purpose**
>
> Build a type system that supports hierarchy, reading, and brand.

### SK-18.1 Activation rules

<a id="sk-18-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When defining a new type system, fixing hierarchy, or adapting to new content types. | When the existing type scale is documented and working. | Relevant project context and the stated inputs. |

### SK-18.2 Workflow

<a id="sk-18-2-workflow"></a>

1. Define the reading contexts: body, UI, data, headings.

2. Choose a typeface or pair with a rationale.

3. Build a modular scale with clear roles.

4. Set line height, measure, and letter spacing.

5. Test with real content and localization.

6. Document the rules and exceptions.

### SK-18.3 Standards and best practices

<a id="sk-18-3-standards-and-best-practices"></a>

- Hierarchy is more important than novelty.
- Body text is readable at the smallest supported size.
- Limit the number of weights and styles.
- Use a modular scale.
- Test with long words and localization.

### SK-18.4 Implementation guidance

<a id="sk-18-4-implementation-guidance"></a>

Typography is the interface. A type system defines roles: display, heading, body, UI, caption, and data. Each role has a size, weight, line height, and letter spacing. The relationships between roles create hierarchy; the absolute values are less important than the consistency.

Choose a typeface for its reading performance in the actual context, not only for its personality. Test with real content, long words, and the longest supported locale. Limit weights and styles to what the system actually uses.

### SK-18.5 Anti-patterns

<a id="sk-18-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Too many typefaces | The interface feels noisy. | Use one family or a deliberate pair. |
| Tiny body text | Reading is strained. | Respect minimum readable sizes. |
| Decorative fonts for body | Legibility suffers. | Use display faces only for display. |
| Ignoring line length | Reading is tiring. | Set a comfortable measure. |

### SK-18.6 Quality checks

<a id="sk-18-6-quality-checks"></a>

- [ ] Type roles are defined.
- [ ] The scale is modular.
- [ ] Body text is readable.
- [ ] Line height and measure are appropriate.
- [ ] Localization was tested.
- [ ] The system is documented.

### SK-18.7 Tools and references

<a id="sk-18-7-tools-and-references"></a>

- Type scale
- Font pairing
- Contrast checker
- Real content samples

### SK-18.8 Inputs and outputs

<a id="sk-18-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Brand, content types, reading contexts, locales. |
| Outputs | Type system with roles, scale, and rules. |

### SK-18.9 Related skills

<a id="sk-18-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-17 | Skill | Visual Direction |
| SK-20 | Skill | Spacing and Layout |
| SK-25 | Skill | Design System Architecture |

### SK-18.10 Skill card

<a id="sk-18-10-skill-card"></a>

```yaml
name: Typography
id: SK-18
domain: Design intelligence
purpose: Build a type system that supports hierarchy, reading, and brand.
activate_when: >
  When defining a new type system, fixing hierarchy, or adapting to new content types.
do_not_activate_when: >
  When the existing type scale is documented and working.
inputs: Brand, content types, reading contexts, locales.
outputs: Type system with roles, scale, and rules.
related: SK-17, SK-20, SK-25
review_cadence: quarterly
owner: agent skill system
```

### SK-18.11 Activation prompt

<a id="sk-18-11-activation-prompt"></a>

```text
Use the Typography skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-19 - Color System

<a id="sk-19"></a>

| Field | Value |
| --- | --- |
| ID | SK-19 |
| Domain | Design intelligence |
| Purpose | Create a semantic color system that is accessible and consistent. |
| Order in library | 3 of 76 |

> **Purpose**
>
> Create a semantic color system that is accessible and consistent.

### SK-19.1 Activation rules

<a id="sk-19-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When defining a palette, adding themes, or fixing contrast and status communication. | When the palette and semantic roles are already documented and tested. | Relevant project context and the stated inputs. |

### SK-19.2 Workflow

<a id="sk-19-2-workflow"></a>

1. Define semantic roles: surface, text, border, primary, danger, warning, success, focus.

2. Choose base colors and derive tints and shades.

3. Check contrast for every text and control combination.

4. Define color-blind-safe status pairings.

5. Test in light, dark, and high-contrast modes.

6. Document the tokens and their usage.

### SK-19.3 Standards and best practices

<a id="sk-19-3-standards-and-best-practices"></a>

- Semantic tokens, not raw hex values.
- Color is never the only signal.
- Contrast meets WCAG AA.
- Status colors are consistent.
- Themes are tested, not assumed.

### SK-19.4 Implementation guidance

<a id="sk-19-4-implementation-guidance"></a>

A color system is a set of roles, not a palette. Raw hex values cannot express intent; semantic tokens can. Define roles for surfaces, text, borders, primary actions, and status. Derive tints and shades systematically rather than choosing them ad hoc.

Test every text and control combination for contrast, and pair status colors with icons or text. Check color-blind simulations and dark mode. A palette that looks good in a design tool may fail in every real combination.

### SK-19.5 Anti-patterns

<a id="sk-19-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Using raw hex values everywhere | Themes are impossible and contrast drifts. | Use semantic tokens. |
| Color-only status | Color-blind users cannot distinguish states. | Pair color with text or icon. |
| Too many accent colors | The interface feels chaotic. | Limit accents and define meaning. |
| Ignoring dark mode | Contrast and hierarchy break. | Test themes explicitly. |

### SK-19.6 Quality checks

<a id="sk-19-6-quality-checks"></a>

- [ ] Semantic roles are defined.
- [ ] Contrast meets 4.5:1 for text.
- [ ] Status is not color-only.
- [ ] Themes are tested.
- [ ] Tokens are documented.
- [ ] Color-blind simulation was checked.

### SK-19.7 Tools and references

<a id="sk-19-7-tools-and-references"></a>

- Contrast checker
- Color-blind simulator
- Token system
- Theme preview

### SK-19.8 Inputs and outputs

<a id="sk-19-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Brand palette, accessibility requirements, themes. |
| Outputs | Semantic color tokens with contrast and usage rules. |

### SK-19.9 Related skills

<a id="sk-19-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-17 | Skill | Visual Direction |
| SK-23 | Skill | Accessibility Design |
| SK-25 | Skill | Design System Architecture |

### SK-19.10 Skill card

<a id="sk-19-10-skill-card"></a>

```yaml
name: Color System
id: SK-19
domain: Design intelligence
purpose: Create a semantic color system that is accessible and consistent.
activate_when: >
  When defining a palette, adding themes, or fixing contrast and status communication.
do_not_activate_when: >
  When the palette and semantic roles are already documented and tested.
inputs: Brand palette, accessibility requirements, themes.
outputs: Semantic color tokens with contrast and usage rules.
related: SK-17, SK-23, SK-25
review_cadence: quarterly
owner: agent skill system
```

### SK-19.11 Activation prompt

<a id="sk-19-11-activation-prompt"></a>

```text
Use the Color System skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-20 - Spacing and Layout

<a id="sk-20"></a>

| Field | Value |
| --- | --- |
| ID | SK-20 |
| Domain | Design intelligence |
| Purpose | Create rhythm, hierarchy, and responsive structure through spacing and grid. |
| Order in library | 4 of 76 |

> **Purpose**
>
> Create rhythm, hierarchy, and responsive structure through spacing and grid.

### SK-20.1 Activation rules

<a id="sk-20-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing new screens, fixing density, or making a layout responsive. | When the spacing scale and grid are documented and the screen follows them. | Relevant project context and the stated inputs. |

### SK-20.2 Workflow

<a id="sk-20-2-workflow"></a>

1. Define a spacing scale based on a base unit.

2. Set a grid and maximum content width.

3. Establish vertical rhythm within and between sections.

4. Use proximity to group and separation to distinguish.

5. Test at all breakpoints.

6. Document the layout rules.

### SK-20.3 Standards and best practices

<a id="sk-20-3-standards-and-best-practices"></a>

- Use a spacing scale, not arbitrary values.
- Grouping before decoration.
- Consistent vertical rhythm.
- Responsive reflow without loss of hierarchy.
- Content drives proportions.

### SK-20.4 Implementation guidance

<a id="sk-20-4-implementation-guidance"></a>

Spacing is the structure users perceive before they read. A consistent scale creates rhythm; inconsistent spacing reads as accidental. Use proximity to group related items and whitespace to separate unrelated groups. Borders are not a substitute for spacing.

Define a base unit and a small set of multiples. Set a grid and a maximum measure for readability. Test the layout at the smallest and largest supported widths, and with the longest supported locale. Let content drive proportions rather than forcing equal columns.

### SK-20.5 Anti-patterns

<a id="sk-20-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Arbitrary spacing | The layout feels accidental. | Use a scale. |
| Boxing everything | Visual noise and false grouping. | Use whitespace for grouping. |
| Fixed-width layouts | Content breaks at other sizes. | Design for reflow. |
| Equal columns for unequal content | Content is distorted. | Let content drive proportions. |

### SK-20.6 Quality checks

<a id="sk-20-6-quality-checks"></a>

- [ ] A spacing scale exists.
- [ ] A grid and max width are defined.
- [ ] Related items are grouped.
- [ ] The layout works at all breakpoints.
- [ ] Localization was tested.
- [ ] Rules are documented.

### SK-20.7 Tools and references

<a id="sk-20-7-tools-and-references"></a>

- Spacing scale
- Grid system
- Responsive preview
- Squint test

### SK-20.8 Inputs and outputs

<a id="sk-20-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Content structure, breakpoints, brand constraints. |
| Outputs | Spacing and layout system with rules. |

### SK-20.9 Related skills

<a id="sk-20-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-18 | Skill | Typography |
| SK-22 | Skill | Responsive Design |
| SK-25 | Skill | Design System Architecture |

### SK-20.10 Skill card

<a id="sk-20-10-skill-card"></a>

```yaml
name: Spacing and Layout
id: SK-20
domain: Design intelligence
purpose: Create rhythm, hierarchy, and responsive structure through spacing and grid.
activate_when: >
  When designing new screens, fixing density, or making a layout responsive.
do_not_activate_when: >
  When the spacing scale and grid are documented and the screen follows them.
inputs: Content structure, breakpoints, brand constraints.
outputs: Spacing and layout system with rules.
related: SK-18, SK-22, SK-25
review_cadence: quarterly
owner: agent skill system
```

### SK-20.11 Activation prompt

<a id="sk-20-11-activation-prompt"></a>

```text
Use the Spacing and Layout skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-21 - Platform Conventions

<a id="sk-21"></a>

| Field | Value |
| --- | --- |
| ID | SK-21 |
| Domain | Design intelligence |
| Purpose | Design with the conventions users already know on each platform. |
| Order in library | 5 of 76 |

> **Purpose**
>
> Design with the conventions users already know on each platform.

### SK-21.1 Activation rules

<a id="sk-21-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing for a platform or device you do not use daily, or when creating custom controls. | When the product intentionally breaks convention for a validated reason. | Relevant project context and the stated inputs. |

### SK-21.2 Workflow

<a id="sk-21-2-workflow"></a>

1. Identify the platform's navigation, controls, and interaction patterns.

2. Use native controls where possible.

3. Map the product's actions to platform-standard placements.

4. Document deliberate deviations and their justification.

5. Test with users who know the platform.

6. Review deviations when the platform changes.

### SK-21.3 Standards and best practices

<a id="sk-21-3-standards-and-best-practices"></a>

- Native controls by default.
- Predictable back behavior.
- Platform-standard gestures and shortcuts.
- Accessibility before novelty.
- Document deviations.

### SK-21.4 Implementation guidance

<a id="sk-21-4-implementation-guidance"></a>

Platform conventions are learned habits. Users do not read manuals; they bring expectations from every other app on the platform. A custom navigation may look distinctive but forces users to build a new mental model exactly where errors are costly.

Use native controls where they meet the need, because they carry built-in accessibility and interaction behavior. If a deviation is necessary for the product's value, document the reason and test it with first-click and time-on-task measures.

### SK-21.5 Anti-patterns

<a id="sk-21-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Custom navigation for style | Users cannot find their way around. | Use platform conventions for primary navigation. |
| Replacing native controls | Accessibility and usability regress. | Use native controls or implement ARIA carefully. |
| Ignoring platform gestures | The app feels foreign. | Support standard gestures and alternatives. |
| Copying another platform's patterns | Users expect different behavior. | Design for the target platform. |

### SK-21.6 Quality checks

<a id="sk-21-6-quality-checks"></a>

- [ ] Primary navigation follows platform conventions.
- [ ] Native controls are used where possible.
- [ ] Back behavior is predictable.
- [ ] Deviations are justified and tested.
- [ ] Accessibility is preserved.
- [ ] The design was tested with platform users.

### SK-21.7 Tools and references

<a id="sk-21-7-tools-and-references"></a>

- Platform design guidelines
- Native component library
- Device testing
- Accessibility checker

### SK-21.8 Inputs and outputs

<a id="sk-21-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Target platform, user expectations, product requirements. |
| Outputs | Platform-conformant design with documented deviations. |

### SK-21.9 Related skills

<a id="sk-21-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-17 | Skill | Visual Direction |
| SK-22 | Skill | Responsive Design |
| SK-40 | Skill | Jetpack Compose |

### SK-21.10 Skill card

<a id="sk-21-10-skill-card"></a>

```yaml
name: Platform Conventions
id: SK-21
domain: Design intelligence
purpose: Design with the conventions users already know on each platform.
activate_when: >
  When designing for a platform or device you do not use daily, or when creating custom controls.
do_not_activate_when: >
  When the product intentionally breaks convention for a validated reason.
inputs: Target platform, user expectations, product requirements.
outputs: Platform-conformant design with documented deviations.
related: SK-17, SK-22, SK-40
review_cadence: quarterly
owner: agent skill system
```

### SK-21.11 Activation prompt

<a id="sk-21-11-activation-prompt"></a>

```text
Use the Platform Conventions skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-22 - Responsive Design

<a id="sk-22"></a>

| Field | Value |
| --- | --- |
| ID | SK-22 |
| Domain | Design intelligence |
| Purpose | Preserve hierarchy and usability across viewport sizes and input methods. |
| Order in library | 6 of 76 |

> **Purpose**
>
> Preserve hierarchy and usability across viewport sizes and input methods.

### SK-22.1 Activation rules

<a id="sk-22-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing for multiple screen sizes, orientations, or input methods. | When the product is fixed to one kiosk or device size. | Relevant project context and the stated inputs. |

### SK-22.2 Workflow

<a id="sk-22-2-workflow"></a>

1. Define the breakpoints based on content, not devices.

2. Design the smallest layout first, then enhance.

3. Reflow content without losing hierarchy.

4. Adapt navigation and primary actions for touch.

5. Test with real content and network conditions.

6. Verify at 200% zoom and 320 CSS pixels.

### SK-22.3 Standards and best practices

<a id="sk-22-3-standards-and-best-practices"></a>

- Content-driven breakpoints.
- Mobile-first reflow.
- Touch targets and thumb reach.
- No horizontal scrolling.
- Zoom and reflow are accessibility requirements.

### SK-22.4 Implementation guidance

<a id="sk-22-4-implementation-guidance"></a>

Responsive design is not shrinking a desktop layout. It is reorganizing content so the most important information and actions remain available at every size. Start with the smallest layout, establish the hierarchy, and enhance as space allows.

Test with real content and the longest supported locale. Check 200% zoom and 320 CSS pixels, because reflow is an accessibility requirement. Pay attention to touch targets and thumb reach on mobile.

### SK-22.5 Anti-patterns

<a id="sk-22-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Device-specific breakpoints | New devices break the layout. | Use content-driven breakpoints. |
| Hiding content on mobile | Users lose functionality. | Reflow, do not remove, unless the content is non-essential. |
| Tiny touch targets | Mis-taps and frustration. | Use at least 44 x 44 CSS pixels. |
| Fixed heights | Text expansion breaks the layout. | Allow content to grow. |

### SK-22.6 Quality checks

<a id="sk-22-6-quality-checks"></a>

- [ ] Breakpoints are content-driven.
- [ ] The layout works at 320 CSS pixels.
- [ ] No horizontal scrolling.
- [ ] Touch targets are adequate.
- [ ] 200% zoom works.
- [ ] Real content was tested.

### SK-22.7 Tools and references

<a id="sk-22-7-tools-and-references"></a>

- Responsive preview
- Browser devtools
- Device lab
- Accessibility checker

### SK-22.8 Inputs and outputs

<a id="sk-22-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Content hierarchy, breakpoints, input methods. |
| Outputs | Responsive layouts with tested breakpoints. |

### SK-22.9 Related skills

<a id="sk-22-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-20 | Skill | Spacing and Layout |
| SK-23 | Skill | Accessibility Design |
| SK-26 | Skill | Browser and Device Verification |

### SK-22.10 Skill card

<a id="sk-22-10-skill-card"></a>

```yaml
name: Responsive Design
id: SK-22
domain: Design intelligence
purpose: Preserve hierarchy and usability across viewport sizes and input methods.
activate_when: >
  When designing for multiple screen sizes, orientations, or input methods.
do_not_activate_when: >
  When the product is fixed to one kiosk or device size.
inputs: Content hierarchy, breakpoints, input methods.
outputs: Responsive layouts with tested breakpoints.
related: SK-20, SK-23, SK-26
review_cadence: quarterly
owner: agent skill system
```

### SK-22.11 Activation prompt

<a id="sk-22-11-activation-prompt"></a>

```text
Use the Responsive Design skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-23 - Accessibility Design

<a id="sk-23"></a>

| Field | Value |
| --- | --- |
| ID | SK-23 |
| Domain | Design intelligence |
| Purpose | Design interfaces that people with disabilities can perceive, operate, and understand. |
| Order in library | 7 of 76 |

> **Purpose**
>
> Design interfaces that people with disabilities can perceive, operate, and understand.

### SK-23.1 Activation rules

<a id="sk-23-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| On every new screen, component, or interaction, and during every design review. | Never; accessibility is a requirement, not an optional skill. | Relevant project context and the stated inputs. |

### SK-23.2 Workflow

<a id="sk-23-2-workflow"></a>

1. Use semantic structure and native controls.

2. Ensure keyboard access and visible focus.

3. Meet contrast and target size requirements.

4. Design for screen readers and zoom.

5. Provide captions, alternatives, and reduced motion.

6. Test with assistive technology before release.

### SK-23.3 Standards and best practices

<a id="sk-23-3-standards-and-best-practices"></a>

- Perceivable, operable, understandable, robust.
- Keyboard first.
- Contrast at least 4.5:1 for text.
- No color-only meaning.
- Test with real assistive technology.

### SK-23.4 Implementation guidance

<a id="sk-23-4-implementation-guidance"></a>

Accessibility is a design constraint, not a compliance afterthought. Semantic structure, focus management, contrast, target size, and content clarity are architectural decisions. A beautiful custom control that cannot be operated by keyboard is not finished.

Test with keyboard only and at least one screen reader. Automated tools catch only a subset. Include users with disabilities in research when possible, and treat accessibility defects with the same severity as functional defects.

### SK-23.5 Anti-patterns

<a id="sk-23-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Custom divs instead of buttons | Keyboard and screen reader users cannot operate them. | Use native controls or correct ARIA. |
| Removing focus outlines | Keyboard users lose their place. | Provide a visible focus style. |
| Color-only status | Color-blind users miss the state. | Pair color with text or icons. |
| Tiny text and targets | Users with low vision or motor impairments struggle. | Respect minimum sizes. |

### SK-23.6 Quality checks

<a id="sk-23-6-quality-checks"></a>

- [ ] Semantic structure is correct.
- [ ] All functionality works with keyboard.
- [ ] Focus is visible and managed.
- [ ] Contrast meets AA.
- [ ] Color is not the only signal.
- [ ] Screen reader testing was done.

### SK-23.7 Tools and references

<a id="sk-23-7-tools-and-references"></a>

- WCAG 2.2
- Screen reader
- Keyboard
- Contrast checker
- axe or Lighthouse

### SK-23.8 Inputs and outputs

<a id="sk-23-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Interface, content, interaction requirements. |
| Outputs | Accessible design with verified conformance. |

### SK-23.9 Related skills

<a id="sk-23-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-19 | Skill | Color System |
| SK-22 | Skill | Responsive Design |
| SK-25 | Skill | Design System Architecture |
| SK-34 | Skill | Frontend Performance |

### SK-23.10 Skill card

<a id="sk-23-10-skill-card"></a>

```yaml
name: Accessibility Design
id: SK-23
domain: Design intelligence
purpose: Design interfaces that people with disabilities can perceive, operate, and understand.
activate_when: >
  On every new screen, component, or interaction, and during every design review.
do_not_activate_when: >
  Never; accessibility is a requirement, not an optional skill.
inputs: Interface, content, interaction requirements.
outputs: Accessible design with verified conformance.
related: SK-19, SK-22, SK-25, SK-34
review_cadence: quarterly
owner: agent skill system
```

### SK-23.11 Activation prompt

<a id="sk-23-11-activation-prompt"></a>

```text
Use the Accessibility Design skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-24 - Micro-interactions

<a id="sk-24"></a>

| Field | Value |
| --- | --- |
| ID | SK-24 |
| Domain | Design intelligence |
| Purpose | Use motion and feedback to explain state, cause, and effect without decoration. |
| Order in library | 8 of 76 |

> **Purpose**
>
> Use motion and feedback to explain state, cause, and effect without decoration.

### SK-24.1 Activation rules

<a id="sk-24-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing state changes, transitions, or feedback for user actions. | When motion would delay interaction, distract, or cause vestibular discomfort. | Relevant project context and the stated inputs. |

### SK-24.2 Workflow

<a id="sk-24-2-workflow"></a>

1. Identify the state change that needs feedback.

2. Choose the simplest animation that explains it.

3. Set duration and easing appropriate to the change.

4. Provide an immediate non-animated acknowledgment.

5. Support reduced motion.

6. Test on low-end devices.

### SK-24.3 Standards and best practices

<a id="sk-24-3-standards-and-best-practices"></a>

- Motion explains, not decorates.
- Immediate feedback within 100 ms.
- Short and interruptible.
- Respect reduced motion.
- Test on real devices.

### SK-24.4 Implementation guidance

<a id="sk-24-4-implementation-guidance"></a>

Micro-interactions are the interface's body language. A button press, a card expansion, or a form submission should acknowledge the user's action and explain what happened. Motion is useful when it clarifies cause and effect; it is harmful when it delays interaction or decorates without meaning.

Provide an immediate non-animated acknowledgment before the animation, because perceived responsiveness depends on feedback, not duration. Respect prefers-reduced-motion and provide a static alternative. Test on low-end devices, where dropped frames break the effect.

### SK-24.5 Anti-patterns

<a id="sk-24-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Animating everything | The interface feels busy and slow. | Animate only meaningful state changes. |
| Long animations | Interaction feels delayed. | Keep transitions short and interruptible. |
| Ignoring reduced motion | Users with vestibular disorders are harmed. | Provide a static alternative. |
| Motion without feedback | The user does not know the action registered. | Acknowledge immediately. |

### SK-24.6 Quality checks

<a id="sk-24-6-quality-checks"></a>

- [ ] Motion has a purpose.
- [ ] Feedback is immediate.
- [ ] Durations are short.
- [ ] Reduced motion is supported.
- [ ] The animation works on low-end devices.
- [ ] It does not block interaction.

### SK-24.7 Tools and references

<a id="sk-24-7-tools-and-references"></a>

- Motion guidelines
- CSS or animation library
- Reduced-motion media query
- Device testing

### SK-24.8 Inputs and outputs

<a id="sk-24-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | State change, interaction, platform. |
| Outputs | Purposeful motion with reduced-motion alternative. |

### SK-24.9 Related skills

<a id="sk-24-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-17 | Skill | Visual Direction |
| SK-23 | Skill | Accessibility Design |
| SK-26 | Skill | Browser and Device Verification |

### SK-24.10 Skill card

<a id="sk-24-10-skill-card"></a>

```yaml
name: Micro-interactions
id: SK-24
domain: Design intelligence
purpose: Use motion and feedback to explain state, cause, and effect without decoration.
activate_when: >
  When designing state changes, transitions, or feedback for user actions.
do_not_activate_when: >
  When motion would delay interaction, distract, or cause vestibular discomfort.
inputs: State change, interaction, platform.
outputs: Purposeful motion with reduced-motion alternative.
related: SK-17, SK-23, SK-26
review_cadence: quarterly
owner: agent skill system
```

### SK-24.11 Activation prompt

<a id="sk-24-11-activation-prompt"></a>

```text
Use the Micro-interactions skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-25 - Design System Architecture

<a id="sk-25"></a>

| Field | Value |
| --- | --- |
| ID | SK-25 |
| Domain | Design intelligence |
| Purpose | Build a reusable system of tokens, components, patterns, and governance. |
| Order in library | 9 of 76 |

> **Purpose**
>
> Build a reusable system of tokens, components, patterns, and governance.

### SK-25.1 Activation rules

<a id="sk-25-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When creating a design system, consolidating components, or scaling design across teams. | When the product is a one-off experiment with no reuse. | Relevant project context and the stated inputs. |

### SK-25.2 Workflow

<a id="sk-25-2-workflow"></a>

1. Audit existing components and patterns.

2. Define semantic tokens for color, type, space, and motion.

3. Build core components with every state.

4. Document anatomy, variants, accessibility, and usage.

5. Establish governance and contribution.

6. Measure adoption and iterate.

### SK-25.3 Standards and best practices

<a id="sk-25-3-standards-and-best-practices"></a>

- Tokens before components.
- Every state designed.
- Accessibility documented.
- Patterns validated with research.
- Governance and adoption measured.

### SK-25.4 Implementation guidance

<a id="sk-25-4-implementation-guidance"></a>

A design system is a product with users, not a folder of components. It includes tokens, components, patterns, documentation, and governance. Without governance, the system drifts into an unmaintained archive.

Start with a small set of tokens and core components. Design every state, document accessibility requirements, and provide code examples. Measure adoption; a system nobody uses is not a system. Version changes deliberately and provide migration guides.

### SK-25.5 Anti-patterns

<a id="sk-25-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A component library without tokens | Consistency is impossible at scale. | Define semantic tokens first. |
| Missing states | Components are unusable in real products. | Design default, hover, focus, active, disabled, loading, and error. |
| No documentation | Engineers reverse engineer screenshots. | Document anatomy, variants, and usage. |
| No governance | The system becomes a museum. | Assign owners and measure adoption. |

### SK-25.6 Quality checks

<a id="sk-25-6-quality-checks"></a>

- [ ] Semantic tokens exist.
- [ ] Core components have every state.
- [ ] Accessibility is documented.
- [ ] Patterns have usage guidance.
- [ ] Governance is defined.
- [ ] Adoption is measured.

### SK-25.7 Tools and references

<a id="sk-25-7-tools-and-references"></a>

- Token system
- Component library
- Storybook
- Documentation site

### SK-25.8 Inputs and outputs

<a id="sk-25-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Product patterns, brand, accessibility requirements. |
| Outputs | Design system with tokens, components, and governance. |

### SK-25.9 Related skills

<a id="sk-25-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-18 | Skill | Typography |
| SK-19 | Skill | Color System |
| SK-20 | Skill | Spacing and Layout |
| SK-23 | Skill | Accessibility Design |

### SK-25.10 Skill card

<a id="sk-25-10-skill-card"></a>

```yaml
name: Design System Architecture
id: SK-25
domain: Design intelligence
purpose: Build a reusable system of tokens, components, patterns, and governance.
activate_when: >
  When creating a design system, consolidating components, or scaling design across teams.
do_not_activate_when: >
  When the product is a one-off experiment with no reuse.
inputs: Product patterns, brand, accessibility requirements.
outputs: Design system with tokens, components, and governance.
related: SK-18, SK-19, SK-20, SK-23
review_cadence: quarterly
owner: agent skill system
```

### SK-25.11 Activation prompt

<a id="sk-25-11-activation-prompt"></a>

```text
Use the Design System Architecture skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-26 - Browser and Device Verification

<a id="sk-26"></a>

| Field | Value |
| --- | --- |
| ID | SK-26 |
| Domain | Design intelligence |
| Purpose | Verify the design in real browsers, devices, and conditions before calling it done. |
| Order in library | 10 of 76 |

> **Purpose**
>
> Verify the design in real browsers, devices, and conditions before calling it done.

### SK-26.1 Activation rules

<a id="sk-26-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| Before every release of a user-facing change, and after any visual or interaction change. | When the change is server-side and has no rendered output. | Relevant project context and the stated inputs. |

### SK-26.2 Workflow

<a id="sk-26-2-workflow"></a>

1. Define the device and browser matrix.

2. Test at the smallest and largest supported sizes.

3. Test with real content and slow network.

4. Check keyboard, zoom, and screen reader.

5. Inspect console errors and layout shift.

6. Record results and remaining issues.

### SK-26.3 Standards and best practices

<a id="sk-26-3-standards-and-best-practices"></a>

- Test on real devices.
- Real content, real network.
- Check console and layout shift.
- Keyboard and zoom.
- Record what was not tested.

### SK-26.4 Implementation guidance

<a id="sk-26-4-implementation-guidance"></a>

A design is not verified until it is seen in a real browser on a real device. Design tools and local previews hide layout shift, font loading, network delay, and input quirks. The device matrix should include the smallest supported screen, a mid-range phone, and a desktop browser.

Check the console for errors, measure layout shift, and test with the longest supported locale. Record what was tested and what was not. An honest verification record is more useful than a claim that it 'looks fine'.

### SK-26.5 Anti-patterns

<a id="sk-26-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Testing only in the design tool | Rendering differences are missed. | Test in real browsers. |
| Perfect network and content | Real users see broken layouts. | Throttle the network and use real content. |
| Ignoring the console | Silent errors remain. | Inspect console and network. |
| No record | The team repeats the verification. | Record the matrix and results. |

### SK-26.6 Quality checks

<a id="sk-26-6-quality-checks"></a>

- [ ] The device matrix is defined.
- [ ] Smallest and largest sizes were tested.
- [ ] Real content and slow network were used.
- [ ] Console and layout shift were checked.
- [ ] Keyboard and zoom were tested.
- [ ] Results were recorded.

### SK-26.7 Tools and references

<a id="sk-26-7-tools-and-references"></a>

- Browser devtools
- Device lab or cloud devices
- Network throttling
- Lighthouse

### SK-26.8 Inputs and outputs

<a id="sk-26-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Build, device matrix, test content. |
| Outputs | Verification report with issues and remaining risks. |

### SK-26.9 Related skills

<a id="sk-26-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-12 | Skill | Implementation Verification |
| SK-22 | Skill | Responsive Design |
| SK-23 | Skill | Accessibility Design |

### SK-26.10 Skill card

<a id="sk-26-10-skill-card"></a>

```yaml
name: Browser and Device Verification
id: SK-26
domain: Design intelligence
purpose: Verify the design in real browsers, devices, and conditions before calling it done.
activate_when: >
  Before every release of a user-facing change, and after any visual or interaction change.
do_not_activate_when: >
  When the change is server-side and has no rendered output.
inputs: Build, device matrix, test content.
outputs: Verification report with issues and remaining risks.
related: SK-12, SK-22, SK-23
review_cadence: quarterly
owner: agent skill system
```

### SK-26.11 Activation prompt

<a id="sk-26-11-activation-prompt"></a>

```text
Use the Browser and Device Verification skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-27 - Anti-Generic-AI Design

<a id="sk-27"></a>

| Field | Value |
| --- | --- |
| ID | SK-27 |
| Domain | Design intelligence |
| Purpose | Remove the visual and structural tells of generic AI-generated interfaces. |
| Order in library | 11 of 76 |

> **Purpose**
>
> Remove the visual and structural tells of generic AI-generated interfaces.

### SK-27.1 Activation rules

<a id="sk-27-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When reviewing or redesigning an interface that looks templated, generated, or interchangeable. | When the product intentionally uses a familiar pattern for usability. | Relevant project context and the stated inputs. |

### SK-27.2 Workflow

<a id="sk-27-2-workflow"></a>

1. Audit for default tells: gradient hero, pill buttons, nested cards, emoji icons, uniform spacing.

2. Replace decoration with a specific visual thesis.

3. Use real content, real imagery, and product-specific details.

4. Simplify the component structure and vary the rhythm.

5. Check the result against competitor sameness.

6. Verify usability did not regress.

### SK-27.3 Standards and best practices

<a id="sk-27-3-standards-and-best-practices"></a>

- One specific idea, not a template.
- Real content and real imagery.
- Vary layout rhythm deliberately.
- Avoid decorative gradients and glass.
- Do not sacrifice usability for originality.

### SK-27.4 Implementation guidance

<a id="sk-27-4-implementation-guidance"></a>

Generic AI interfaces share recognizable tells: purple-to-blue gradients, Inter everywhere, rounded cards nested in cards, emoji icons above every heading, and uniform spacing. These patterns are not wrong individually; they become wrong when they appear by default rather than by decision.

The fix is not a new style for its own sake. It is a specific visual thesis grounded in the product, real content, and a deliberate rhythm. Simplify the structure, use real imagery and copy, and vary spacing to create hierarchy. Verify that the redesign still passes usability and accessibility checks.

### SK-27.5 Anti-patterns

<a id="sk-27-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Gradient hero by default | The page looks like every generated landing page. | Choose a visual thesis grounded in the product. |
| Emoji as icons | Inconsistent rendering and unprofessional tone. | Use a consistent icon set. |
| Cards inside cards | Visual noise and false hierarchy. | Flatten and use whitespace. |
| Uniform spacing | No rhythm or hierarchy. | Vary spacing deliberately. |

### SK-27.6 Quality checks

<a id="sk-27-6-quality-checks"></a>

- [ ] The design has a specific thesis.
- [ ] Real content and imagery are used.
- [ ] Default tells are removed or justified.
- [ ] The layout rhythm is deliberate.
- [ ] Usability and accessibility still pass.
- [ ] The result is not interchangeable with competitors.

### SK-27.7 Tools and references

<a id="sk-27-7-tools-and-references"></a>

- Design audit checklist
- Reference analysis
- Browser screenshots
- Usability testing

### SK-27.8 Inputs and outputs

<a id="sk-27-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Existing interface, product context, brand. |
| Outputs | Redesigned interface with a distinct direction. |

### SK-27.9 Related skills

<a id="sk-27-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-17 | Skill | Visual Direction |
| SK-20 | Skill | Spacing and Layout |
| SK-24 | Skill | Micro-interactions |
| SK-28 | Skill | Content Design |

### SK-27.10 Skill card

<a id="sk-27-10-skill-card"></a>

```yaml
name: Anti-Generic-AI Design
id: SK-27
domain: Design intelligence
purpose: Remove the visual and structural tells of generic AI-generated interfaces.
activate_when: >
  When reviewing or redesigning an interface that looks templated, generated, or interchangeable.
do_not_activate_when: >
  When the product intentionally uses a familiar pattern for usability.
inputs: Existing interface, product context, brand.
outputs: Redesigned interface with a distinct direction.
related: SK-17, SK-20, SK-24, SK-28
review_cadence: quarterly
owner: agent skill system
```

### SK-27.11 Activation prompt

<a id="sk-27-11-activation-prompt"></a>

```text
Use the Anti-Generic-AI Design skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-28 - Content Design

<a id="sk-28"></a>

| Field | Value |
| --- | --- |
| ID | SK-28 |
| Domain | Design intelligence |
| Purpose | Write interface language that guides action and reduces cognitive load. |
| Order in library | 12 of 76 |

> **Purpose**
>
> Write interface language that guides action and reduces cognitive load.

### SK-28.1 Activation rules

<a id="sk-28-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When writing labels, errors, empty states, onboarding, or notifications. | When the copy is fixed by legal or regulatory requirements. | Relevant project context and the stated inputs. |

### SK-28.2 Workflow

<a id="sk-28-2-workflow"></a>

1. Identify the user's question at the moment.

2. Write the answer in plain language.

3. Name the action and the outcome.

4. Test comprehension with users.

5. Check length, localization, and consistency.

6. Document the terminology.

### SK-28.3 Standards and best practices

<a id="sk-28-3-standards-and-best-practices"></a>

- Plain language.
- Verb-plus-object actions.
- Errors explain cause and fix.
- One term per concept.
- Test with users.

### SK-28.4 Implementation guidance

<a id="sk-28-4-implementation-guidance"></a>

Content design is structural, not decorative. Labels define the user's vocabulary; errors determine whether users recover; empty states determine whether users take the first action. A clear label can do more for usability than a new component.

Write for the user's question at the moment, not for the organization's taxonomy. Use verb-plus-object action labels. Errors should state what happened, why, and what to do next. Test comprehension with real users and localize with native speakers.

### SK-28.5 Anti-patterns

<a id="sk-28-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Internal jargon | Users cannot understand the interface. | Use user vocabulary. |
| Generic errors | Users cannot recover. | Explain cause and fix. |
| Vague actions | Users hesitate. | Use specific verb-plus-object labels. |
| Inconsistent terms | Users think there are more concepts than there are. | Maintain a glossary. |

### SK-28.6 Quality checks

<a id="sk-28-6-quality-checks"></a>

- [ ] Labels use user vocabulary.
- [ ] Actions are specific.
- [ ] Errors explain cause and fix.
- [ ] Terminology is consistent.
- [ ] Comprehension was tested.
- [ ] Localization is ready.

### SK-28.7 Tools and references

<a id="sk-28-7-tools-and-references"></a>

- Style guide
- Glossary
- Readability checker
- User testing

### SK-28.8 Inputs and outputs

<a id="sk-28-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | User questions, product terminology, content inventory. |
| Outputs | Copy system with labels, errors, and terminology. |

### SK-28.9 Related skills

<a id="sk-28-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-23 | Skill | Accessibility Design |
| SK-27 | Skill | Anti-Generic-AI Design |
| SK-38 | Skill | Component API Design |

### SK-28.10 Skill card

<a id="sk-28-10-skill-card"></a>

```yaml
name: Content Design
id: SK-28
domain: Design intelligence
purpose: Write interface language that guides action and reduces cognitive load.
activate_when: >
  When writing labels, errors, empty states, onboarding, or notifications.
do_not_activate_when: >
  When the copy is fixed by legal or regulatory requirements.
inputs: User questions, product terminology, content inventory.
outputs: Copy system with labels, errors, and terminology.
related: SK-23, SK-27, SK-38
review_cadence: quarterly
owner: agent skill system
```

### SK-28.11 Activation prompt

<a id="sk-28-11-activation-prompt"></a>

```text
Use the Content Design skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```
