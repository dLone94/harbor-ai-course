// "Like I'm 5" explanations: short sentences, everyday objects, no jargon.
// Each still has to be true; when a picture simplifies, the lesson adds the detail.
export const explainLevels = [
  {id: 'five', label: 'Like I’m 5', kicker: 'Explained like you’re 5'},
  {id: 'simple', label: 'Simple', kicker: 'In simple words'},
  {id: 'detail', label: 'More detail', kicker: 'In more detail'}
];
export const defaultExplainLevel = 'five';

export const eli5 = {
  javascript: 'JavaScript is a way to tell a web page what to do. When you press a button and something happens, JavaScript made it happen. It is like telling a toy robot: “When I clap, wave your arm.”',
  nodejs: 'JavaScript usually lives inside a web page. Node.js lets the same instructions run on a computer by themselves, with no web page open. It is like taking a recipe out of the book and into a real kitchen, so someone can cook it.',
  threejs: 'Three.js lets a web page show things in 3D, like a toy you can turn around to see its back. You pick the shapes, the lights and where the camera looks. Three.js draws it for you.',
  react: 'React is like LEGO for app screens. You make one piece, like a card for a to-do item, and use it again and again. When something changes, React swaps in the right pieces for you.',
  nextjs: 'Next.js is a big kit for building a whole website. It has the LEGO pieces from React. It also has a plan for all the rooms, which are the pages, and the pipes that connect them.',
  typescript: 'TypeScript is JavaScript with a helper who checks your work. If you write “banana” in the box for your age, it says “Oops, that should be a number!” It catches the mistake before anything breaks.',
  python: 'Python is a language for talking to computers. People have different languages, like English and French, and computers do too. Python uses easy words, so many beginners and AI builders like it.',
  fastapi: 'FastAPI helps a Python program answer other apps. It is like a front desk. It takes the note someone hands in, checks it is filled out right, and hands back an answer.',
  api: 'An API is like a menu at a restaurant. The menu shows what you can order and how to ask for it. Your app reads the menu, orders something, like today’s weather, and the kitchen sends it back.',
  sdk: 'An SDK is a ready-made kit, like a LEGO box with all the pieces and the instruction booklet. You don’t have to make every piece yourself. You open the box and start building.',
  pytorch: 'PyTorch is a toolbox for teaching computers. You show the computer lots of examples. It guesses, learns when it was wrong, and slowly gets better, just like practising for a spelling test.',
  ollama: 'Ollama lets you keep an AI on your own computer. It is like having a game installed instead of playing it on the internet. You download the AI once, and then you can talk to it at home.',
  llm: 'An LLM is a computer program that has read a huge amount of text. Now it is very good at guessing the next word, like when you finish “Once upon a…”. By guessing word after word, it writes whole answers. It can still be wrong.',
  tokens: 'An AI does not read whole words like you do. It cuts text into little pieces called tokens, like cutting a long sandwich into bites. Short words are one bite. Long words can be two or three bites.',
  context: 'An AI can only look at so much at once. Think of a small table that only fits a few sheets of paper. That table is the context window. If you pile on too much, some sheets fall off and the AI can’t see them.',
  inference: 'Inference is when the AI answers you. It did all its learning before. Now it just uses what it knows, like a cook making dinner from recipes they already learned. Answering you does not teach it anything new.',
  rag: 'RAG means the AI looks things up before it answers. It is like checking a book before you answer a hard question at school. The answer then comes from the book, not only from memory. It can still make mistakes, so check it.',
  embeddings: 'Embeddings turn words into numbers that show what they mean. Words that mean similar things get similar numbers, like putting all the animal books on one shelf. That is how a computer can find “dog” when you search for “puppy”.',
  'vector-db': 'A vector database is a special library that finds things by meaning. You ask for “something about sleepy cats”. It finds the right notes, even if they never use those exact words.',
  mcp: 'MCP is like one plug shape that fits many things. Instead of a different cable for every toy, everything uses the same plug. With MCP, AI helpers can plug into many tools in the same way.',
  agents: 'An AI agent is a helper that does several steps on its own to finish a job. It can look at things, use tools and check its work, like someone tidying a room step by step. You decide what it is allowed to touch.',
  finetuning: 'Fine-tuning is extra practice for an AI that already knows a lot. It is like a good singer practising one special song for a show. After the practice, the AI is better at that one kind of job.',
  git: 'Git takes snapshots of your work, like saving a video game. If you make a mistake, you can go back to an earlier save. It also shows exactly what changed between saves.',
  github: 'GitHub is a place on the internet where people keep their Git projects. Friends can look at the work, suggest changes and say “looks good!” before the changes are added.',
  npm: 'npm is like a giant shop of ready-made code pieces, and they are free. Instead of building everything yourself, you ask npm for a piece and it adds it to your project.',
  vercel: 'Vercel puts your website on the internet so other people can visit it. It is like taking your drawing off your desk and hanging it up where everyone can see it.',
  frontend: 'The frontend is the part of an app you can see and touch. That means the buttons, words, pictures and boxes to type in. It is like the front of a shop, where you look around and choose.',
  backend: 'The backend is the hidden part of an app that does the work. It is like the kitchen behind a restaurant. You don’t see it, but it checks your order, makes it and keeps things safe.',
  server: 'A server is a computer that waits for questions and sends back answers. When you open a website, your phone asks a server, “Can I have this page?” The server sends it back.',
  database: 'A database is a tidy cupboard where an app keeps its things. It can hold your to-do list or your name. Even when you close the app, the cupboard keeps everything safe.',
  cloud: 'The cloud is other people’s computers that you use over the internet. Your photos can be kept there. Then you can see them on your phone and on your tablet.',
  'frontier-model': 'A frontier model is one of the newest and strongest AIs right now. It is like the fastest runner in this year’s race. Next year, a newer one will probably be even better.',
  multimodal: 'A multimodal AI understands more than words. You can show it a picture and ask about it. It is like showing a doctor where it hurts instead of only telling them.',
  'open-weights': 'Open weights means you can download the AI’s “brain files”. It is like getting the whole song file instead of only hearing it on the radio. You can run it on your own computer, if you follow its rules.',
  parameters: 'Parameters are millions of tiny dials inside an AI. While it learns, the dials are turned a little at a time. Together, all the dial settings decide how the AI answers.',
  hallucinations: 'Sometimes an AI makes things up and says them like they are true. It is like a friend who happily gives you directions to a shop that doesn’t exist. That is called a hallucination. Always check answers that matter.',
  prompt: 'A prompt is what you ask or tell the AI. The clearer you ask, the better the answer. Asking for “a red apple, cut into slices” works better than just asking for “food”.',
  'system-prompts': 'A system prompt is a hidden rule the app gives the AI before you start. It is like a teacher telling a helper, “Always use easy words.” You don’t see the rule, but the AI tries to follow it.',
  'api-keys': 'An API key is like a secret password that an app shows to a service. The service checks it and says, “OK, you may come in.” Like any password, you should never share it.',
  attention: 'Self-attention is how an AI works out which words go together. In “the crane flew away”, the word “flew” tells you the crane is a bird, not a big machine. The AI looks at nearby words in the same way.',
  pretraining: 'Pre-training is the AI’s school time. It reads a huge amount and slowly learns. Inference comes later, when it uses what it learned to answer you. School first, answering later.',
  temperature: 'Temperature is a dial for how surprising the AI’s answers are. Turned down, it picks the safest, most usual words. Turned up, it gets more creative and playful. It does not make the AI more correct.',
  json: 'JSON is a neat way to write information with labels. It is like a lunchbox where every food has its own little box with a name on it. That makes it easy for a computer to find “apple” or “sandwich”.'
};
