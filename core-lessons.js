// New concepts append to the legacy course so full-review answer indices stay stable.
import {lessonFramework} from './lesson-framework.js';
const question = (prompt, options, answer, optionFeedback) => ({prompt, options, answer, explanation: optionFeedback[answer], optionFeedback});
const sources = [
  {title: 'Official Codex documentation', url: 'https://learn.chatgpt.com/docs/codex/cli'},
  {title: 'How Claude Code works', url: 'https://code.claude.com/docs/en/how-claude-code-works'}
];
const make = (data) => {
  const learning = lessonFramework[data.id];
  return {
    ...data,
    tagline: learning.hook, oneSentence: learning.hook, whyItMatters: learning.whyItMatters,
    analogy: learning.hook, takeaway: learning.hook, learning,
    visualGuide: [...data.steps], pictureGuide: [...data.steps],
    pictureCaption: data.visualCaption,
    example: data.aiUse, codingSources: sources.map(source => ({...source}))
  };
};
export const coreLessons = [
  make({
    id: 'prompt', title: 'Prompts', chapter: 2, kind: 'text',
    definition: 'A prompt is the task and information you give an AI for a particular request. Describe what you want, include the material it needs, and say how the result should look. The model can still misunderstand or invent details, so decide what evidence will show that the answer is useful.',
    labels: ['Vague request', 'Clear request', 'Check result'],
    steps: ['Start with a vague request about a meeting note.', 'Ask for the task, owner, and due date from the supplied note.', 'Check that Alex, Send draft, and Friday match the note.'],
    visualCaption: 'A precise extraction request turns a meeting note into fields you can check.',
    aiPrompt: 'Extract the task, owner, and due date from this note: Alex will send the draft Friday. Use only the note and mark any missing field as unknown.',
    aiUse: 'Ask Codex or Claude Code to help write a clear extraction instruction and check the resulting fields against the supplied meeting note.',
    learningOutcome: 'Write a request that states the task, relevant information, and a checkable result.',
    aiExample: 'Give a coding helper a bug report, the affected screen, and a visible success condition so its proposed fix can be checked.',
    misconception: 'A longer prompt is not always better. Relevant details and a clear check matter more than repeated instructions or demands for confidence.',
    code: 'Task: extract task, owner, due date.\nNote: Alex will send the draft Friday.\nRule: mark missing details as unknown.',
    terms: [{term: 'Prompt', meaning: 'The task and information supplied for a request.'}, {term: 'Constraint', meaning: 'A rule the answer should follow, such as using only a supplied note.'}],
    source: 'https://platform.openai.com/docs/guides/prompt-engineering',
    questions: [
      question('An AI gives a vague summary of your meeting note. Which request makes the result easiest to check?',
        ['Extract the task, owner, and date using only this note', 'Make the response more impressive and sound completely certain', 'Add helpful details even if the note does not mention them'], 0,
        ['Named fields and a supplied source make it possible to compare the answer with the note and identify missing details.', 'A confident writing style does not define the task or provide evidence that the answer matches the meeting note.', 'Invented details may sound useful but can create tasks or commitments that nobody actually agreed to in the meeting.']),
      question('The note names a task but no owner. What should your extraction prompt ask the model to do?',
        ['Choose the person who seems most likely to own it', 'Mark the owner as unknown rather than inventing a name', 'Remove the task because one of its fields is missing'], 1,
        ['A plausible guess can assign work to the wrong person; the supplied note does not establish who owns this task.', 'Marking the owner as unknown preserves the actual task and makes the missing information visible for a person to resolve.', 'The task can still be useful even with an unknown owner; silently dropping it hides information the note does contain.'])
    ],
    exam: question('A coding helper must fix a broken Save button. Which prompt gives a useful success condition?',
      ['Make the app feel modern and say when everything looks finished', 'Improve the save code using whichever changes seem most interesting', 'Make Save add the typed task and verify it appears after reload'], 2,
      ['Appearance and a completion claim do not demonstrate that the Save button stores a task or that the task survives reopening.', 'An open-ended improvement request can miss the actual broken behaviour and gives no concrete check of the requested fix.', 'The prompt describes the action and a visible persistence check, so the proposed change can be judged against a concrete result.'])
  }),
  make({
    id: 'system-prompts', title: 'System prompts', chapter: 2, kind: 'text',
    definition: 'A system prompt gives an AI service instructions about how an assistant should behave, such as its role, tone, or use of supplied evidence. The user’s prompt then asks for a particular task. Services define their own instruction priorities, and instructions alone are not reliable access controls.',
    labels: ['House rules', 'User request', 'Guided reply'],
    steps: ['Set the rule to explain unfamiliar terms in plain language.', 'Add the user question asking what an API is.', 'Read a reply that follows the plain-language instruction.'],
    visualCaption: 'Shared instructions shape how the assistant answers a particular user question.',
    aiPrompt: 'Draft system instructions for a beginner helper: explain unfamiliar terms plainly, use supplied evidence, and say when necessary information is missing. Test them with a question about an API.',
    aiUse: 'Codex or Claude Code can help write and test instructions for your app’s assistant, while separate code enforces its real permissions.',
    learningOutcome: 'Distinguish shared assistant instructions from a user’s immediate task and real access controls.',
    aiExample: 'A support helper is instructed to use the supplied policy and say when evidence is missing; test it with a question the policy does not answer.',
    misconception: 'Telling the assistant to keep a secret is not a security boundary. Keep secrets out of prompts and enforce permissions in trusted software.',
    code: 'System: Explain unfamiliar terms in plain language.\nUser: What is an API?\nAssistant: An API is a way for programs to ask each other for things.',
    terms: [{term: 'System instruction', meaning: 'A shared behaviour rule supplied by the application or service.'}, {term: 'User prompt', meaning: 'The current request from the person using the assistant.'}],
    source: 'https://platform.openai.com/docs/guides/text',
    questions: [
      question('You want a support assistant to explain unfamiliar terms in every answer. Where should the app put that instruction?',
        ['Only inside the first example answer shown to the user', 'Inside an API key that the assistant can read directly', 'In the shared instructions sent with the assistant’s requests'], 2,
        ['An example shown once to a user does not ensure the instruction is supplied when the app makes later model requests.', 'An API key is a credential for access, not a place to store behaviour rules; it should not be exposed to the assistant.', 'Shared instructions set the intended behaviour across requests; the app should still test that the assistant follows them reliably.']),
      question('The system prompt says “never reveal private records.” What else must a real app do?',
        ['Check access in trusted code before reading or returning records', 'Assume the written instruction prevents every unwanted disclosure', 'Place all private records in every prompt so the model can choose'], 0,
        ['Trusted permission checks limit which records can be retrieved and returned, even if a model misunderstands or ignores an instruction.', 'A model instruction can influence behaviour but cannot replace enforced permission checks on real private information.', 'Supplying unnecessary private records increases exposure; the app should retrieve only information the caller is allowed to access.'])
    ],
    exam: question('A policy assistant receives no policy document. Its instructions require evidence. Which response best follows that design?',
      ['Invent a likely policy and present it as the company rule', 'Explain that the policy is missing and ask for the relevant source', 'Quote a remembered policy from an unrelated company without saying so'], 1,
      ['A plausible company policy can still be false; no supplied evidence establishes what this particular company actually allows.', 'Acknowledging the missing source makes the limit visible and lets the user provide evidence before relying on a specific policy answer.', 'A different company’s policy does not establish this company’s rule, even if the quotation itself happens to be accurate.'])
  }),
  make({
    id: 'api-keys', title: 'API keys', chapter: 1, kind: 'request',
    definition: 'An API key is a credential that a program sends to a service to identify the caller or project. The service checks whether it is accepted and what requests are allowed. For a public web app, secret keys belong on a trusted server, not in the downloadable browser code or a chat message.',
    labels: ['Send request', 'Check access', 'Return result'],
    steps: ['Send a prepared request with or without the example access badge.', 'Let the service check whether the key is accepted and the action is allowed.', 'Read the allowed response or the explanatory access error.'],
    visualCaption: 'An accepted key and allowed operation let a protected request proceed.',
    aiPrompt: 'Design an app connection that keeps the AI service key on the server, checks caller permission, and returns a clear message when the service rejects a request.',
    aiUse: 'Codex or Claude Code can help implement server-side key handling and test missing-key and rejected-request behaviour without putting a real secret in the browser.',
    learningOutcome: 'Explain what a service key does and choose a safe place for a real secret key.',
    aiExample: 'A browser sends its summarization request to your server; that server checks access and adds the private AI service key when contacting the provider.',
    misconception: 'A valid key is not an unlimited pass. Permissions, spending limits, rate limits, and request validation can still prevent the operation.',
    code: '// Browser sends a request to your server.\n// Your server supplies the private service credential.\n// Never embed a real secret in public page code.',
    terms: [{term: 'Credential', meaning: 'A secret or proof used to establish access.'}, {term: '401 Unauthorized', meaning: 'An HTTP response often used when the request lacks accepted authentication.'}, {term: '403 Forbidden', meaning: 'An HTTP response often used when the requested action is not permitted.'}],
    source: 'https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety',
    questions: [
      question('Where should a public website keep its private AI service key?',
        ['In the page source so the browser can attach it', 'In trusted server configuration used when making service requests', 'In the text of every prompt so the model can verify it'], 1,
        ['Visitors can inspect downloaded page code and recover a key embedded there, even when the code is compressed or renamed.', 'Trusted server configuration keeps the service secret out of downloaded browser code while the server handles authorised requests.', 'A model prompt is not an authentication mechanism and is not an appropriate place to store or reveal a private service key.']),
      question('The teaching API returns 401 because no valid key was included. What does that result illustrate?',
        ['The requested summary must contain too many output tokens', 'The AI model cannot understand the words in the prompt', 'The service rejected the request because accepted authentication was missing'], 2,
        ['Token limits are a separate request constraint; this example specifically reports that the caller did not present an accepted credential.', 'A missing-credential response occurs before this teaching service processes the prompt, so it says nothing about understanding its text.', 'The missing or rejected badge stops the protected operation, illustrating why a service checks authentication before doing the requested work.'])
    ],
    exam: question('A key was accidentally included in a public app bundle. What should the builder do?',
      ['Revoke the exposed key, replace it securely, and move secret handling to the server', 'Rename the key variable and publish the same credential again', 'Tell the assistant to keep the already-published key secret'], 0,
      ['Revoking the exposed credential stops future use of that key; a secure replacement and server-side handling address the source of the exposure.', 'Changing a variable name does not hide a credential that people can read from a downloaded file, and the exposed key remains usable.', 'A written instruction cannot recall a credential already published in browser code or stop others from making requests with it.'])
  }),
  make({
    id: 'attention', title: 'Self-attention', chapter: 2, kind: 'context',
    definition: 'Self-attention is a calculation used inside transformer models. It builds a representation for a token by weighting information from other allowed positions in the input. Different layers and attention heads can capture different relationships; the calculation is not conscious focus or a guarantee of correct reasoning.',
    labels: ['Read sentence', 'Connect words', 'Use context'],
    steps: ['Read a sentence containing the word crane and its surrounding words.', 'Notice how lifted steel points to a machine while spread wings points to a bird.', 'Use those word relationships to illustrate why nearby context changes meaning.'],
    visualCaption: 'The words around crane help distinguish a lifting machine from a bird.',
    aiPrompt: 'Explain how a transformer can use surrounding words to distinguish a crane lifting steel from a crane spreading wings. Label any attention picture as a simplified illustration.',
    aiUse: 'Codex or Claude Code can build a small teaching diagram connecting ambiguous words to context, without claiming to expose the helper’s actual internal attention.',
    learningOutcome: 'Describe how weighting relationships between words helps a model use the current context.',
    aiExample: 'A beginner diagram highlights lifted steel beside crane and contrasts it with spread wings, showing how the same word can mean different things.',
    misconception: 'The name attention does not mean awareness. A teaching highlight is not a measurement of a real model’s internal calculations.',
    code: 'The crane lifted steel.  → machine context\nThe crane spread wings. → bird context\n// Simplified relationships, not measured model attention.',
    terms: [{term: 'Self-attention', meaning: 'A calculation that combines information from allowed positions within the same input.'}, {term: 'Transformer', meaning: 'A model architecture built with attention and other learned calculations.'}, {term: 'Attention head', meaning: 'One of several attention calculations that can learn different relationships.'}],
    source: 'https://arxiv.org/abs/1706.03762',
    questions: [
      question('In “The crane spread its wings,” which context most directly suggests a bird rather than a machine?',
        ['The nearby phrase about spreading its wings', 'The fact that crane has five written letters', 'The presence of a full stop after the sentence'], 0,
        ['The relationship between crane and wings supplies information about meaning; attention calculations can combine such contextual information.', 'The number of letters is the same for both meanings of crane and does not distinguish a bird from a lifting machine.', 'Punctuation helps structure text, but the full stop does not explain which meaning of crane is intended in this example.']),
      question('A lesson highlights links between words to explain self-attention. What should a learner conclude?',
        ['The model is consciously choosing to think about each highlighted word', 'The diagram illustrates weighted relationships rather than proving the model’s exact reasoning', 'A highlighted relationship guarantees that every generated answer is correct'], 1,
        ['Self-attention is a numerical calculation; familiar language about focus should not be taken as evidence that the model has awareness.', 'A simplified diagram helps explain how context can be combined, but it does not reveal or validate an actual model’s complete internal reasoning.', 'Useful relationships can still lead to an incorrect answer; a teaching diagram does not establish that the output matches reliable evidence.'])
    ],
    exam: question('Why can a transformer use an earlier word when predicting the next part of a sentence?',
      ['It reads every private document on the computer before answering', 'It changes all of its learned weights after every word you type', 'Its attention calculations can combine information from allowed earlier positions'], 2,
      ['A model only receives the information its application provides or permitted tools retrieve; attention does not grant access to private files.', 'Ordinary inference uses existing learned weights; combining context does not require training the model again for each typed word.', 'Attention combines relevant information from positions the model is allowed to use, which helps a new prediction depend on the supplied context.'])
  }),
  make({
    id: 'pretraining', title: 'Pre-training vs. inference', chapter: 2, kind: 'weights',
    definition: 'Pre-training is a model’s initial broad learning stage, using many examples to adjust its learned numerical settings. A language model often learns by predicting pieces of text and using errors to update those settings. Inference is the later process of using the trained settings to produce a result for a new request.',
    labels: ['Predict', 'Learn', 'Use learning'],
    steps: ['Predict the next word in the example The sun rises in the east.', 'Compare with the training example and illustrate a learned number changing from 0.42 to 0.48.', 'Use the resulting setting during inference without another training update.'],
    visualCaption: 'Training changes a toy learned number; inference uses the resulting number.',
    aiPrompt: 'Create a teaching example that distinguishes training updates from using an already-trained model. Label the numbers as illustrative and explain why answering does not automatically retrain weights.',
    aiUse: 'Codex or Claude Code can help build a separate toy training experiment and show how its update step differs from running the trained example.',
    learningOutcome: 'Distinguish learning broad patterns before release from generating a reply at request time.',
    aiExample: 'Compare a toy training loop that updates a number after an error with a prediction function that only reads the saved number for a new input.',
    misconception: 'A chat message does not automatically become a weight update during inference. Providers may separately store or use data under their policies; that is a different process.',
    code: 'Training: examples → prediction error → update weights\nInference: new input + learned weights → output\n// A toy number change illustrates training, not a real model trace.',
    terms: [{term: 'Pre-training', meaning: 'Initial broad learning that adjusts a model’s learned settings.'}, {term: 'Inference', meaning: 'Using trained settings to produce a result for a new input.'}, {term: 'Training data', meaning: 'Examples used to guide changes to the learned settings.'}],
    source: 'https://huggingface.co/learn/llm-course/chapter1/4',
    questions: [
      question('Which activity changes a language model’s learned settings during pre-training?',
        ['Showing a finished answer in a browser window', 'Sending a new chat request to an already-trained model', 'Comparing predictions with training examples and applying learning updates'], 2,
        ['Displaying an answer is part of the application interface; it does not establish that the model’s learned settings are being updated.', 'A normal request uses the current learned settings during inference; it does not itself perform the training update described here.', 'Training uses examples and prediction errors to guide numerical updates, gradually changing the patterns captured in the model’s learned settings.']),
      question('You ask a trained model to summarize a new article. What is the model doing while it generates that reply?',
        ['Using its current learned settings together with the supplied article', 'Automatically replacing its training data with your entire article', 'Permanently learning every sentence by updating all its weights'], 0,
        ['Inference applies the model’s existing learned settings to the current request and context; a separate training process would be needed for weight updates.', 'The article is request context, not an automatic replacement for the examples that were used during the model’s earlier training.', 'Providing text for an answer does not mean every sentence is permanently stored through a weight update during ordinary generation.'])
    ],
    exam: question('A company’s policy changed yesterday. Why might a model trained earlier answer with the old rule?',
      ['Its learned settings automatically include every company update as soon as it happens', 'Its earlier training may not contain the change and no current source was supplied', 'Using a newer-looking chat interface always removes outdated information'], 1,
      ['Training does not continuously absorb every later change; the application needs a way to supply current evidence when the answer depends on it.', 'A model can generate from older learned patterns unless current information is supplied or retrieved, so the policy should be checked against its source.', 'The appearance of the interface does not update the underlying learned settings or establish that the correct current policy was retrieved.'])
  }),
  make({
    id: 'temperature', title: 'Temperature', chapter: 2, kind: 'text',
    definition: 'Temperature is a generation setting that changes the relative chances of possible next tokens. Lower values usually concentrate choices on higher-probability options; higher values allow more variety. Supported ranges and behaviour vary by service, and neither a low nor a high value guarantees truth or a useful answer.',
    labels: ['Same prompt', 'Adjust variety', 'Compare wording'],
    steps: ['Ask for a friendly name for a task app using the same prompt.', 'Move the variety setting from focused to more adventurous.', 'Compare Task Helper with more varied names such as Task Garden or Pocket Comet.'],
    visualCaption: 'A variety setting changes the prepared names suggested for the same task app.',
    aiPrompt: 'Show focused and more varied sample names for a task app using one prompt. Explain that the temperature setting changes sampling variety, not whether statements are true.',
    aiUse: 'Codex or Claude Code can build a client-side slider that compares prepared focused and creative completions without making any model requests.',
    learningOutcome: 'Choose a variety setting for a task while keeping accuracy checks separate.',
    aiExample: 'For a naming exercise, compare several playful candidates; for field extraction, use a focused setup and validate every returned field against the source.',
    misconception: 'Temperature is not an intelligence or truth dial. Even a low setting may produce wrong facts, and exact repeatability depends on more than this one setting.',
    code: 'Prompt: Name a friendly task app.\nFocused sample: Task Helper\nMore varied samples: Task Garden; Pocket Comet\n// Prepared samples, not live model output.',
    terms: [{term: 'Sampling', meaning: 'Choosing from possible next pieces of text using their calculated chances.'}, {term: 'Temperature', meaning: 'A setting that changes how concentrated or varied those choices are.'}],
    source: 'https://platform.openai.com/docs/api-reference/chat/create',
    questions: [
      question('You want a wider range of names for a task app. What can a higher temperature help change?',
        ['Whether every proposed name is legally available to use', 'How varied the model’s next-word choices can be', 'Whether all factual claims in the response are guaranteed true'], 1,
        ['A sampling setting does not check trademarks or domain availability; those questions need appropriate searches and independent checks.', 'A higher setting can spread choices across more possibilities, which may produce more varied wording for a creative naming task.', 'Temperature controls sampling variety rather than truth; factual claims still need reliable evidence regardless of the selected value.']),
      question('A reply generated at a low temperature states an incorrect company policy. What is the right next step?',
        ['Trust the reply because focused settings cannot produce false statements', 'Increase temperature until the answer sounds more interesting and complete', 'Check the actual policy source and correct the unsupported answer'], 2,
        ['Low temperature can make output more focused, but it does not supply missing facts or guarantee that the generated policy is accurate.', 'More varied wording does not establish the real company rule; changing the style of the answer cannot replace the missing evidence.', 'The authoritative policy supplies the evidence needed to verify the claim; a generation setting cannot establish whether that claim is true.'])
    ],
    exam: question('Your app extracts dates from a note. Which design best separates generation settings from reliability?',
      ['Use a focused setup and check the returned dates against the supplied note', 'Use the lowest setting and accept every returned date without validation', 'Use the highest setting so the model invents dates whenever information is missing'], 0,
      ['A focused setup may reduce unnecessary variety, while source checks independently verify that each returned date is actually supported by the note.', 'A low setting does not prevent an unsupported or incorrect date; a structured task still needs validation against the supplied evidence.', 'Inventing dates creates unsupported information; missing details should be made visible rather than filled in through more varied generation.'])
  }),
  make({
    id: 'json', title: 'Structured output (JSON)', chapter: 1, kind: 'code',
    definition: 'JSON is a text format for organised data, using named fields, lists, numbers, text, and values such as true or false. An AI app can request structured output so its code can read predictable fields. A schema describes the expected shape, but correct formatting does not establish that the contained information is true or safe to act on.',
    labels: ['Loose reply', 'Named fields', 'Validate'],
    steps: ['Start with an informal reply about the Send draft task.', 'Put the title and done status into named JSON fields.', 'Check that title is text and done is a true-or-false value.'],
    visualCaption: 'A task becomes named fields whose shape can be checked before use.',
    aiPrompt: 'Return a task with title as text and done as true or false. Use only the supplied note. Validate both the field types and whether the values match the note.',
    aiUse: 'Codex or Claude Code can help define a response schema and write checks that reject malformed fields before your app stores or acts on model output.',
    learningOutcome: 'Recognise named JSON fields and distinguish valid structure from trustworthy content.',
    aiExample: 'A task extractor returns a title and completion status; the app checks the field types and source evidence before adding that task to the saved list.',
    misconception: 'Valid JSON is not proof of a correct answer. A perfectly formatted response can contain invented facts or values that should not trigger an action.',
    code: '{\n  "title": "Send draft",\n  "done": false\n}',
    terms: [{term: 'JSON', meaning: 'A text format for representing organised information.'}, {term: 'Field', meaning: 'A named part of an object, such as title.'}, {term: 'Schema', meaning: 'Rules describing required fields and the types of values they may contain.'}, {term: 'Boolean', meaning: 'A value that is either true or false.'}],
    source: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON',
    questions: [
      question('Why ask a model to return a task as named JSON fields?',
        ['So app code can read and validate the expected pieces of information', 'So every returned task is guaranteed to match the user’s real intent', 'So the app can skip all checks before changing saved records'], 0,
        ['Named fields give code a predictable way to find and validate values, such as checking that title is text and done is true or false.', 'Structured fields make a reply easier to process, but the content may still be wrong or unsupported by the user’s actual request.', 'Formatting does not establish permission or correctness; the app must still validate the information before changing real saved records.']),
      question('The schema requires done to be true or false, but the reply contains "done": "perhaps". What should the app do?',
        ['Treat any nonempty word as a confirmed completed task', 'Hide the field from the screen and save it unchanged', 'Reject or repair the invalid field before using the task'], 2,
        ['A nonempty word does not establish a true-or-false value, and interpreting it as completion could change the task incorrectly.', 'Hiding a malformed value does not make the saved record valid; the mismatch remains and can break later processing or display.', 'The returned value does not match the required type, so validation should catch it before the app relies on or stores that completion status.'])
    ],
    exam: question('A model returns valid JSON saying a task is done, but the supplied note says it is unfinished. What does this show?',
      ['Any response that parses as JSON has already passed factual verification', 'The schema automatically rewrites every source document to match the response', 'Correct structure and correct content are separate checks that the app needs'], 2,
      ['Parsing verifies that the text follows JSON syntax; it does not establish that the completion claim matches the actual supplied note.', 'A schema defines expected data shape; it does not change evidence or make an unsupported status accurate by altering source documents.', 'The fields can have valid types while containing a false status, so the app must check both the response shape and its support in the source.'])
  })
];
