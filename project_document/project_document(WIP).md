> File: project_document.md
>
> Author: Valentin-Sorin Tarapan & Toby Gore
>
> AI: > 50% (Extensive)
>
> AI details:
> Converted from the module's `Software_Engineering_Project_Report_Template_2026-27.docx` into Markdown by Claude (Anthropic) via Claude Code. The template wording is the module's; the report content will be written by the team.
> Google's Gemini was used to convert `> ` comments to `<!-- -->`
> Created an APA references list for all tools used in the creation of the project, arranged in alphabetical order

> How to use this file
>
> - Everything in a `<!-- -->` quote block below a heading is the template's guidance text
>   (yellow-highlighted in the original .docx). Replace it with our own content, then delete it.
> - Keep the main (#) section headings. Subheadings may be added or reordered within a section.
> - Text in [square brackets] is a placeholder to fill in.

_Historical Figure – Interactive Conversational Experience | Project Report (Software Engineering 26/27)_

**Historical figure / project title:** Freddie Mercury - "AmazingTitleHere"

**Group members:** Toby Gore (s5808278); Dan Ball (s5729185); Ben Garratt (s5805807); Valentin-Sorin Tarapan (s5821352);

**GitHub repository:** [Repository link](https://github.com/ValentinSTarapan/software-engineering-assignment)

### !IMPORTANT

**INSTRUCTIONS** – replace or remove all yellow-highlighted text before submission.

This template is the required structure for your group project report. Keep the main section headings; you may add subheadings or reorder content within sections where appropriate. Replace highlighted prompts and table placeholders with your own evidence rather than submitting the guidance text.

Submit the report as a PDF via Brightspace. The report must be no more than 12 pages, including figures and tables, excluding references. Do not add a separate cover page or contents page. Use Times New Roman (or a comparable serif font) at 10 or 12 points for main text, and caption and number all figures and tables. Use APA referencing.

This report is one part of the group submission. The source-code ZIP, video demonstration (maximum 6 minutes), and individual peer evaluation forms are separate requirements. Assessment is holistic across the report, code, demonstration and development evidence.

AI tools may be used but must be acknowledged. The core conversational functionality must be your team's own structured-data and application-logic implementation, not provided by an LLM or external generative AI service. Optional AI-powered extensions must be integrated through the Express backend.

# PROJECT SUMMARY

<!--
  Explain the purpose of your interactive conversational experience, its intended audience, and why you selected this historical figure.
-->
<!--
  Summarise the main user interactions, including how the user's choices or actions influence the progression of the experience.
-->
<!--
  Introduce your overall solution (React frontend, Express backend and structured conversational data/logic), plus any distinctive features or optional extensions.
-->

## Purpose

- Our interactive conversational experience aims to allow users of all ages to have a conversation with Freddie Mercury
- We have chosen our figure based on popularity across most age groups

## User Interaction

- Users have the power to chat with Freddie about his life, his music and to experience what a casual chat with him might have been like.
- Users' behaviour influences Freddie's answers, such as hostility which leads to different responses

# REQUIREMENTS

<!--
  Explain how you identified and refined requirements (for example: team discussion, review of comparable experiences, user needs, prototyping or feedback). Describe any significant changes to scope.
-->
<!--
  List functional requirements that describe observable user or system behaviours. Give each a clear identifier and consider how you will verify it.
-->
<!--
  List specific, testable non-functional requirements for quality attributes such as usability, accessibility, responsiveness, performance, security, robustness and maintainability. Where relevant, reference measurable targets or standards.
-->

- At first, requirements have been identified through BU material, such as lecture slides from CiB 2025-2026, team discussion and user stories + journey maps
- During later stages, more requirements have been added through research (BU Software Engineering lectures), comparable experiences and prototypes designed by team members

## Functional requirements

<!--
  Organise requirements logically, grouping related features where appropriate.
-->
<!--
  Use consistent numbering (e.g., 1.1, 1.2, 2.1).
-->
<!--
  Ensure each requirement is atomic, clear and testable.
-->
<!--
  Provide a brief rationale for each requirement.
-->

- TO BE ADDED FROM [requirements.md](..\design_documents\requirements.md)

## Non-functional requirements

<!--
  Focus on quality attributes rather than system functionality (e.g., performance, usability, security, accessibility).
-->
<!--
  Ensure requirements are specific, measurable and testable, avoiding vague statements.
-->
<!--
  Reference relevant standards or guidelines where appropriate.
-->
<!--
  Provide a brief rationale for each requirement.
-->

- TO BE ADDED FROM [requirements.md](..\design_documents\requirements.md)

# DESIGN

<!--
  Describe and justify the design you planned before implementation. Use clear, labelled diagrams or wireframes where they provide evidence; refer to them in the text.
-->

- TO CREATE DIAGRAGMS AND WIREFRAMES
- Wireframes: [Figma](https://www.figma.com/)
- Labelled Diagrams: [Mermaid](https://mermaid.js.org/) / [Gaphor](https://gaphor.org/)

## System architecture and data flow

<!--
  Include an architecture diagram showing the client, server, data/logic and their responsibilities. Explain the data flow and how the frontend and backend communicate.
-->
<!--
  Justify significant design decisions (e.g. API routes, component boundaries, how state is managed, how data is organised, or choices supporting modularity and maintainability).
-->

- TO BE ADDED LATER IN THE PROJECT
- CAN DO DATA FLOW

## Conversational interaction design

<!--
  Explain how the historical figure's conversational content is represented (for example JSON structure, dialogue nodes, conditions or state transitions).
-->
<!--
  Illustrate a representative conversation path or flowchart. Show how user choices affect branching, progression, feedback and any restart or recovery behaviour.
-->
<!--
  TO BE ADDED LATER IN THE PROJECT
-->

## User experience and interface design

<!--
  Include a wireframe, user journey or annotated design visual and explain the reasoning behind your interaction and presentation choices.
-->
<!--
  Discuss clarity, consistency, accessibility, navigation and responsive behaviour across devices; refer to user needs and design trade-offs, not just visual appearance.
-->

- TO CREATE WIREFRAMES
- TO ADD FROM [user_stories](../design_documents/user_stories.md)
- CAN DO UI/UX FROM CURRENT FRONTEND

<p align="center">
  <img src="assets/figure_1_example_chatbot.png" alt="A screenshot of a chatbot" width="475">
</p>

<!--
  Figure 1. Insert a numbered caption below each figure or table and describe the figure. Captions should be in Times New Roman 9-point italic bold font. One-line captions should be centred; multi-line captions should be justified. For example, this caption should be:
-->

<p align="center"><b><i>Figure 1. React Ben Chatbot interface, illustrating a short conversation where the chatbot explains JSON logic with humorous feedback options ("Ohhh okay" and "Still confused").</i></b></p>

# IMPLEMENTATION

## Frontend, backend and integration

<!--
  Describe the implemented React frontend and Express backend, including key components, routes/endpoints, state and data flow. Show how the two parts are meaningfully integrated.
-->
<!--
  Explain how the conversation actually runs using structured data and your team's application logic. Include one concise, relevant example of data and/or code, with commentary on its purpose.
-->
<!--
  Highlight technical decisions that contribute to understandable, maintainable code (e.g. component structure, separation of concerns, naming, documentation, error-handling).
-->
<!--
  If an LLM or other generative service is used for an optional extension, explain its purpose and how it connects through Express; distinguish it explicitly from your team-built core conversation.
-->

## Testing, software quality, security and robustness

<!--
  Summarise your testing approach and concrete evidence/results: relevant functional tests, conversational paths, frontend–backend integration, usability/accessibility and responsive behaviour.
-->
<!--
  Explain how you checked important non-functional requirements and what issues were identified and fixed. Present selected outcomes rather than a long unanalysed list.
-->
<!--
  Describe relevant security and robustness measures, such as validating user input, safe handling of API requests and errors, avoiding exposed secrets and handling unexpected interactions.
-->
<!--
  Identify any outstanding quality limitations and explain their impact. Cross-reference supporting screenshots, tables, tests or repository evidence.
-->

- TO ADD CLEAR TESTING TO THE CODE, LATER IN THE PROJECT

# PROJECT PROCESS

<!--
  Explain how the team planned and managed work, made design decisions, and distributed practical contributions across the software lifecycle.
-->

- Decisions were made during regular in-person meetings, distributing tasks based on individual member strengths, preferences, and technical proficiencies.
- Structured team syncs were held weekly on Fridays to review progress, align on objectives, and delegate upcoming tasks.

<!--
  Describe your GitHub workflow with specific evidence (commits, branches, pull requests, issues, review and merging). Explain how this supported collaboration and code quality.
-->

- A robust branching strategy was employed, requiring all feature work to be developed on dedicated branches branched off from core integration lines.
- The `main` branch was kept strictly read-only, with rare exceptions limited to direct configuration or documentation updates where necessary.
- Completed features underwent a mandatory Pull Request (PR) review process, ensuring code was peer-reviewed, discussed, and refined before merging.
- Once merged, feature branches were locked to preserve historical integrity.
- Standardized branch naming conventions were adopted to streamline terminal navigation and workflow efficiency.
- Task tracking was managed collaboratively; while formal GitHub Issues were used selectively, team communication channels were actively utilized for daily coordination and blocker resolution.

<!--
  Explain how work was tracked, reviewed and integrated; note relevant iterations, milestones and changes of direction.
-->

- Work progress was continuously tracked and reviewed during weekly team meetings, ensuring transparent updates across all workstreams.
- Milestones were achieved incrementally each time a verified feature branch was successfully integrated into the main codebase.
- Iterative changes in project direction were accommodated dynamically through agile task re-allocation and dedicated feature branching.

<!--
  Discuss significant coordination or implementation challenges, the decisions taken, and the outcomes. Where useful, point to repository history rather than reproducing large amounts of it.
-->

- Primary coordination challenges involved managing distributed participation during specific phases; this was successfully mitigated by establishing hybrid attendance via remote calls and assigning clear fallback responsibilities to maintain momentum.

<!--
  Evaluate how well the final experience meets its intended purpose, functional requirements and quality goals. Support your judgement with evidence from testing, feedback or the demonstration.
-->

- The application successfully delivers a fully interactive conversational experience featuring Freddie Mercury, responding dynamically through synchronized multi-modal outputs including text, audio, and visual assets.
- The user interface implements a cohesive, accessible color scheme aligned with the thematic identity of the project.

<!--
  Reflect critically on what went well and what did not, including technical design, interaction quality, teamwork and project management.
-->

- Team collaboration was a strong asset, with challenges resolved promptly through effective communication.
- Design execution proceeded smoothly; the front-end specialist efficiently implemented UI components, supported by comprehensive wireframing.

<!--
  Identify your most important lessons about software engineering and explain specific improvements you would make with more time.
-->

- With the benefit of hindsight, adopting a more rigorous, hierarchical branch-naming convention earlier in the project would have improved long-term repository maintainability and reduced version control clutter.

## AI use acknowledgement

<!--
  State whether and how AI tools were used in design, coding, testing, writing or optional features. Acknowledge material AI use as required by the brief, while making clear that the core conversational logic was implemented by the team.
-->

- All files in the project have a header, clearly labeling AI usage within the specified file

# REFERENCES

<!--
  List all sources cited in the report in APA format, including relevant reading, documentation, standards, historical materials and third-party software or resources. References are excluded from the 12-page limit.
-->

Figma. (2026). _Figma_ [Computer software]. https://www.figma.com/

Gaphor. (2026). _Gaphor_ [Computer software]. https://gaphor.org/

GitHub. (2026). _GitHub_ [Online software]. https://github.com/

Microsoft. (2026). _Visual Studio Code_ [Computer software]. https://code.visualstudio.com/

Mermaid. (2026). _Mermaid_ [Computer software]. https://mermaid.js.org/
