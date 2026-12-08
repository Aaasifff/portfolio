-- ============================================================================
-- Content + project detail fields, December 2026.
-- Review, then run ONCE in Supabase > SQL Editor, BEFORE deploying this branch.
-- Changes show on the live site within about a minute of running.
-- ============================================================================

begin;

-- 1. New project detail fields (empty fields are hidden on the site).
alter table projects add column if not exists problem text not null default '';
alter table projects add column if not exists architecture text[] not null default '{}';
alter table projects add column if not exists hard_bug text not null default '';
alter table projects add column if not exists limits text[] not null default '{}';

-- 2. Profile.
update profile set
  name = 'Asif Haneefa',
  title = 'Junior AI & Python Developer',
  roles = array['Junior AI & Python Developer'],
  location = 'Dubai, UAE',
  -- Draft wording: edit it, or delete this line to keep your current intro.
  hero_intro = 'I build Python and AI applications: speech-to-text, local LLMs and retrieval-augmented generation (RAG).',
  updated_at = now();

-- 3. RP2 internship (skipped if it is already there).
insert into experience (role, organization, start_date, end_date, is_current, description, sort_order)
select 'Data Science Intern', 'RP2 (Rounded Professional Program)', '2026-02-01', '2026-11-30', false,
       'Worked on data science projects using SQL.', 0
where not exists (select 1 from experience where organization ilike 'RP2%');

-- 4. Project details. The "problem" lines are drafts based on the existing
--    summaries: edit any wording that is not how you would say it.
update projects set
  problem = 'Get live coaching during interview practice without sending your audio to a cloud service.',
  architecture = array[
    'Audio capture | microphone input, own thread',
    'Transcription | Faster-Whisper with VAD filter, own thread',
    'Inference | local LLM through Ollama, own thread',
    'Interface | Streamlit chat-style transcript and hints'
  ],
  hard_bug = 'Whisper produced made-up text from background noise. A voice activity detection (VAD) filter plus regex cleanup of the transcript fixed it.',
  highlights = array_remove(highlights, 'Solved Whisper hallucinating on background noise using a VAD filter plus regex cleanup'),
  updated_at = now()
where slug = 'ai-interview-copilot';

update projects set
  problem = 'Ask questions about contracts without sending confidential documents to a cloud API.',
  architecture = array[
    'Upload | contract documents',
    'Embeddings | Ollama, local',
    'Retrieval | find the relevant passages',
    'Answer | local LLM through Ollama'
  ],
  tag = 'RAG',
  updated_at = now()
where slug = 'lexirag';

update projects set
  problem = 'Turn a plain description of the trip you want into destinations, hidden gems and packages.',
  architecture = array[
    'Description | where you want to go',
    'React app | single file, Tailwind CSS',
    'Anthropic API | returns structured JSON',
    'Results | destinations, hidden gems, customs, trip packages'
  ],
  updated_at = now()
where slug = 'wayfound';

commit;
