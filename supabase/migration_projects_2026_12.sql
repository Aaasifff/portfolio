-- Corrects project text that no longer matches the code on GitHub, December 2026.
-- Review, then run in Supabase > SQL Editor. It is safe to run again, but it
-- overwrites edits made in /admin to these three projects.

begin;

alter table projects add column if not exists problem text not null default '';
alter table projects add column if not exists architecture text[] not null default '{}';
alter table projects add column if not exists hard_bug text not null default '';
alter table projects add column if not exists limits text[] not null default '{}';

-- The project was renamed, and its code is in the clauserag repository.
update projects set slug = 'clauserag' where slug = 'lexirag';

update projects set
  title = 'AI Interview Copilot',
  tag = 'Flagship · Offline AI',
  summary = 'Practice a junior tech interview on your own computer. It asks questions, marks spoken or typed answers against a rubric and writes a practice plan.',
  body = '',
  highlights = array[
    'LangGraph workflow that pauses for each answer and saves every step, so a restart continues the same interview',
    'Custom MCP server that owns the question bank, rubrics and history',
    'Code checks that every quote used as evidence is really in the answer, then works out the score',
    'Marking agreed with hand marking on 98% of 46 key points, in a small test of 15 answers'
  ],
  tech_stack = array['Python','LangGraph','MCP','Faster-Whisper','Ollama','Streamlit','Docker'],
  problem = 'Practice interviews and get fair marking without sending your answers to a cloud service.',
  architecture = array[
    'Question | LangGraph picks a topic through the MCP server',
    'Answer | typed, or recorded and transcribed by Faster-Whisper',
    'Marking | local LLM finds key points, code checks the evidence',
    'Report | scores and a practice plan'
  ],
  hard_bug = '',
  limits = array[
    'Transcribes when a recording stops, not while you speak',
    '31 questions for three roles',
    'For one person on one computer'
  ],
  github_url = 'https://github.com/Aaasifff/ai-interview-copilot',
  status = 'shipped',
  updated_at = now()
where slug = 'ai-interview-copilot';

update projects set
  title = 'ClauseRAG',
  tag = 'RAG',
  summary = 'Answers plain-English questions about contracts and cites the document and page. It runs on your own computer, so confidential files stay there.',
  body = '',
  highlights = array[
    'Hybrid search: 75% vector similarity and 25% BM25 keyword match over clause-sized chunks',
    'Reads PDF, Word, text and Markdown files',
    'Got 15 of 15 test questions right and refused all 5 that had no answer, in a small test on two fictional contracts'
  ],
  tech_stack = array['Python','ChromaDB','BM25','Ollama','Streamlit','PyMuPDF'],
  problem = 'Ask questions about contracts without sending confidential documents to a cloud service.',
  architecture = array[
    'Upload | PDF, Word, text or Markdown',
    'Split | one chunk per clause',
    'Search | vector similarity plus BM25',
    'Answer | local LLM, with document and page'
  ],
  hard_bug = 'The code read ChromaDB squared L2 distance as cosine distance, so scores came out near -300 and the keyword part had no effect. Switching to cosine distance fixed it, with a test that fails under L2.',
  limits = array[
    'Scanned PDFs need OCR first',
    'Tested on short, tidy contracts only'
  ],
  github_url = 'https://github.com/Aaasifff/clauserag',
  status = 'shipped',
  updated_at = now()
where slug = 'clauserag';

update projects set
  title = 'Wayfound',
  tag = 'Web app',
  summary = 'A travel exploration app with a field-journal feel — describe where you want to go, get destinations, hidden gems, and tiered trip packages back as structured data.',
  body = '',
  highlights = array[
    'React page with a small Express server that keeps the API key private',
    'Asks Claude for a fixed structure and checks the reply before showing it',
    'Demo mode shows one hand-written sample without an API key'
  ],
  tech_stack = array['React','Express','Tailwind CSS','Anthropic API','Zod'],
  problem = 'Turn the name of a place into a short field guide.',
  architecture = array[
    'Place | typed by the visitor',
    'Express server | keeps the API key private',
    'Claude API | asked for a fixed structure',
    'Guide | checked, then shown'
  ],
  hard_bug = '',
  limits = array[
    'Not hosted online; runs on your own computer',
    'Tests use a stand-in API, so real guides are untested'
  ],
  github_url = 'https://github.com/Aaasifff/wayfound',
  status = 'shipped',
  updated_at = now()
where slug = 'wayfound';

update skills set name = 'Speech-to-text' where name = 'Real-time audio pipelines';

commit;
