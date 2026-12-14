"""Build the explicit English dictionary; no runtime translation service."""
import json, re
from pathlib import Path
root = Path(__file__).resolve().parents[1]
copy = json.loads((root/'content'/'copy.json').read_text(encoding='utf-8'))
english = r'''Technology
:HTML, CSS and JavaScript
Guillem Arcos
guillemarcos23@gmail.com
About me
Artificial Intelligence and Business
I have played professional basketball since the age of 16 and represented Spain in 3x3 basketball and the Spanish Olympic Committee. I completed my final year of high school in the United States and trained as a multimedia engineer alongside my sporting career. I am currently studying a Tech MBA and enrolled in a Master's in Artificial Intelligence starting in January 2027. I have developed projects including Blankmind AI and Civitas AI.
Open to projects and new opportunities
My work
My portfolio
View my portfolio
Explore my projects and background.
Professional contact\n\nFor career opportunities and startups\ncombining technology, product and business.
Let's connect. Get in touch.
Professional contact
I am interested in career opportunities and startups combining technology, product and business.\n\nIf you think I could be a good fit for your team, email me and tell me what you are working on.
Contact
My profile
Skills
Technologies
CV
View details
Learn more
Technology products and business insight
I translate business needs into product decisions. I define the problem, prioritize features and develop prototypes to test the solution.
Development and systems integration
I develop applications and integrate APIs, authentication and data. I connect the user experience with the technical components that make it work.
Applied artificial intelligence
I design conversational assistants and specialist agents for specific tasks. I work on their capabilities, context and interaction, distinguishing implemented features from those requiring validation.
Leadership and teamwork
I bring the discipline and accountability of professional sport. My experience as a captain has taught me to coordinate efforts, adapt and make decisions under pressure.
What can I bring to a technology and business team?
What experience do I have developing AI products?
How does professional basketball shape the way I work?
What kinds of projects interest me?
Links
/linkedin
/contact
View profile
Email me
Welcome to Guillem Arcos's portfolio
For the best experience, use the desktop version
:Personal portfolio
:Multimedia Engineer
Building my own projects since
:2023
:Swift, JavaScript, SQL, AI
:Spanish, English
Press Enter to start the website
Enter password
Sign in
Blankmind AI
Blankmind AI
Civitas AI
Professional basketball
Education and technology
Blankmind AI is evolving towards personalized rest: it combines conversation, usage patterns and context to adapt phone protection. Its foundation is an iPhone app published on the App Store.
Civitas AI applies conversational artificial intelligence to property management. It uses specialist agents for each business area to provide natural-language assistance, with attention to defining capabilities, managing context and maintaining consistent responses.
Professional basketball player since the age of 16, with experience in Alicante, Melilla, Castellón and Gijón. Captain in Alicante at 22 and a representative of Spain with the Spanish Olympic Committee. Discipline, leadership and commitment to shared goals, combining sport and education.
Multimedia graduate from UOC (2020–2026) and Tech MBA student at UNIR. IBM Generative AI for Executives Professional Certificate (2025) and McKinsey Forward Program in progress. Technical and business education applied to product development.
Swift/SwiftUI
JavaScript/Node.js
SQL/PostgreSQL
Development
Data
Version control
I combine technical training in Multimedia, a Tech MBA in progress and experience developing my own products. I want to understand what a business needs, who will use the solution and what is worth building first. I connect those decisions with development, integrations and user experience, considering both product usefulness and technical feasibility.
In Civitas AI, I developed a prototype of specialist assistants for property management, with authentication, conversations and individual user history. Blankmind evolved from a blocking and focus app towards personalized rest, combining conversation, usage patterns and context. Its evolution includes adaptive protection, optional sleep data and spoken responses. These projects connect problem definition, development and service integration, with some features published and others in preparation.
I became a professional player at 16 and captain in Alicante at 22. That experience taught me to take responsibility, work with different people and stay committed when results take time. Combining competition with education also required organization and sustained effort. I bring that approach to product development: listening, accepting feedback and moving forward as a team.
I am interested in teams where I can combine technology development, product and business insight. Especially projects that apply AI to specific tasks, improve processes or turn a need into a useful application. I want to help understand the problem, prioritize and build, and revisit the solution as we learn. Email me at guillemarcos23@gmail.com or contact me on LinkedIn to discuss your team or project.
Fito & Fitipaldis - Soldadito marinero (Official music video)
Fito & Fitipaldis
LOS RONALDOS - No puedo vivir sin ti
Los Ronaldos
Joan Manuel Serrat - Mediterráneo (Lyric Video)
Joan Manuel Serrat'''.splitlines()
# Multi-line values above are represented as literal escape sequences in the source.
assert len(english) == len(copy), (len(english), len(copy))
translations = dict(zip(copy.values(), [s.replace('\\n', '\n') for s in english]))
notes = [
('Access development', 'I integrated Firebase Authentication with email and password. I separated public sign-in and registration screens from the private agent workspace. Once signed in, each user accesses their own conversations and history, with a continuous chat for each agent. This separation organized access and work within the platform.'),
('Four specialist agents', 'The prototype started with one working agent and expanded to four areas: ClientGPT for client communications, LegalGPT for legal questions, InformeGPT for reports and FiscalGPT for tax matters. The user chooses an area and provides context for the task. All four agents appear in the prototype navigation.'),
('Conversations and history', 'I developed thread continuity so users could continue a query without starting over with every message. I added a history sidebar, agent icons and automatic titles. The interface brings together agents, conversations, messages and the input field. Context links the query with previous contributions in the same thread.'),
('Demonstrated workflow', 'In the ClientGPT demonstration, the user describes a case delayed by missing documents and asks for a client message. The assistant suggests a subject, explanation and request for a reply. The flow covers signing in, choosing an agent, describing the situation, reviewing the draft and continuing the thread. The demonstration prepares the text without sending the email.'),
('Evolution to beta 1.3', 'Beta 1.3 added color themes and page-specific customization. Agent unification was in development. A secure backend for API calls, persistent memory across sessions and closed tests with property managers were announced as next steps. Continuity within a thread was documented; cross-session memory remained pending.'),
('From blocking to rest', 'The published app, Blanked, includes routines, AI focus plans and detection of high-risk moments. Blankmind develops that approach with support adapted to each person.'),
('Conversation and context', 'The AI connects usage patterns with routines and difficulties shared by the user. It identifies recurring habits and times when disconnecting is harder. Conversation and responses help adapt recommendations to the user’s context.'),
('Protection and user control', 'Screen Time lets users select apps and schedule protection. The specific selection stays on the device. Users control permissions and unlocking. Basic blocking remains available without enabling AI features.'),
('Measured rest and adaptation', 'The next version incorporates Apple Health sleep records, applied protection and personal feedback to review plans. This layer requires available data and separate optional permissions. Tests with fictional nights are identified as examples rather than real results.'),
('Architecture and next version', 'The published architecture combines Apple services, Supabase, Netlify and OpenAI. The next version adds spoken responses with ElevenLabs and measured-rest experiments. Health and AI permissions are separate. The product does not diagnose or treat medical conditions.')]
source=(root/'src'/'personalize.js').read_text(encoding='utf-8')
for (heading, body), match in zip(notes, re.findall(r'\[\s*"([^"]+)",\s*"([^"]+)"\s*\]',source)):
    translations[match[0]]=heading
    translations[match[1]]=body
translations.update(json.loads((root/'scripts'/'translations-extra.json').read_text(encoding='utf-8')))
(root/'content'/'translations.en.json').write_text(json.dumps(translations,ensure_ascii=False,indent=2),encoding='utf-8')
