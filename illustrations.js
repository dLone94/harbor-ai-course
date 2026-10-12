// Everyday pictures support the same example used by each lesson and activity.
export const illustrations = {
  "javascript": {
    "src": "./assets/illustrations/javascript.webp",
    "alt": "A doorbell press starts a sequence of instructions and a visible response.",
    "caption": "Press the bell. Follow the instructions.",
    "explanation": "A doorbell responds because something connects the press to an action. JavaScript does that for a website: your tap can start a search and change the screen.",
    "notes": [
      "The button stands for an action you take, such as pressing Ask.",
      "The instructions tell the website what to do when that action happens.",
      "The response is something you can see, such as “Searching recipes…”."
    ]
  },
  "nodejs": {
    "src": "./assets/illustrations/nodejs.webp",
    "alt": "A coordinator receives requests while a helper retrieves a file.",
    "caption": "Keep the work moving behind the counter.",
    "explanation": "A coordinator can take another request while a file is being fetched. Node.js lets JavaScript run on a computer outside the browser and handle work like this.",
    "notes": [
      "Incoming requests are messages from the website asking for help.",
      "While a file or connection is waiting, other ready work can continue.",
      "When the result arrives, the program sends a reply to the website."
    ]
  },
  "threejs": {
    "src": "./assets/illustrations/threejs.webp",
    "alt": "A small film studio with an avatar, lights, and a camera.",
    "caption": "A tiny film studio inside the browser.",
    "explanation": "A film studio needs a subject, lights, and a camera. Three.js uses the same ideas to draw a 3D scene. New pictures with different poses make the avatar appear to move.",
    "notes": [
      "The character is built from shapes with surfaces such as metal or fabric.",
      "Lights and a camera determine how the character looks from your viewpoint.",
      "Three.js draws the pictures; separate AI software produces the answer."
    ]
  },
  "react": {
    "src": "./assets/illustrations/react.webp",
    "alt": "Reusable screen pieces fit together into a website, with one answer piece changing.",
    "caption": "Build a screen from familiar pieces.",
    "explanation": "Imagine reusing the same building blocks for every screen. React calls these pieces components. An answer card keeps its layout while the words inside it change.",
    "notes": [
      "A question box, answer card, and avatar panel can each be a reusable component.",
      "The screen remembers current information, such as the latest answer.",
      "React updates the pieces that need to show the new information."
    ]
  },
  "nextjs": {
    "src": "./assets/illustrations/nextjs.webp",
    "alt": "A building floor plan and signs guide visitors to different rooms.",
    "caption": "Each address leads to the right room.",
    "explanation": "A building has different rooms, and signs help you find the one you want. A website has different pages. Next.js helps connect an address such as /recipes/soup to the tomato-soup page.",
    "notes": [
      "Choosing a room stands for choosing a website address.",
      "The room for /recipes/soup stands for the tomato-soup page.",
      "React still builds the reusable screen pieces inside that page."
    ]
  },
  "typescript": {
    "src": "./assets/illustrations/typescript.webp",
    "alt": "A round peg fits a round hole, while a triangular piece sits aside beneath a magnifying glass.",
    "caption": "Check that the pieces fit.",
    "explanation": "The round peg fits the round hole; the triangle does not. The shapes stand for kinds of information. TypeScript checks that code uses the kind it expects, such as a number for a book page.",
    "notes": [
      "Matching shapes represent the expected kind of value: a page number should be a number, such as 12.",
      "A value of the wrong kind is flagged so the developer can fix it.",
      "The running app still needs to check information arriving from outside."
    ]
  },
  "python": {
    "src": "./assets/illustrations/python.webp",
    "alt": "An apple-cover cookbook and instruction cards lead by an arrow to a box of apple, soup, and bread recipe cards.",
    "caption": "Give the computer a recipe to follow.",
    "explanation": "A recipe sets out steps in order. A Python program does the same for a computer. It could read your recipe collection and divide the text into useful sections for a search.",
    "notes": [
      "The cookbook is the starting information the program reads.",
      "The instruction cards stand for steps written by the developer.",
      "The recipe-card box stands for shorter sections saved for a later search."
    ]
  },
  "fastapi": {
    "src": "./assets/illustrations/fastapi.webp",
    "alt": "A reception desk checks a request form and passes it to the right worker.",
    "caption": "A reception desk for a Python program.",
    "explanation": "A receptionist checks a request and sends it to the right person. FastAPI gives a Python program a similar entrance for questions from another app and a way to return replies.",
    "notes": [
      "The browser sends a request, such as a question for the recipe book search.",
      "FastAPI checks the required details and directs the request to the right code.",
      "The Python program does the work and sends back an answer."
    ]
  },
  "api": {
    "src": "./assets/illustrations/api.webp",
    "alt": "A restaurant menu and order form connect a customer’s request to a returned order.",
    "caption": "A menu tells you what you can ask for.",
    "explanation": "Ordering soup from a menu follows agreed rules: say what you want and receive a reply. An API gives programs agreed rules too. A recipe app can request the tomato-soup recipe from a recipe service.",
    "notes": [
      "The menu represents the requests the other program accepts.",
      "The soup order represents a request in the expected format, just as the app requests a tomato-soup recipe.",
      "The returned soup stands for the reply. The app receives recipe information rather than a physical meal."
    ]
  },
  "sdk": {
    "src": "./assets/illustrations/sdk.webp",
    "alt": "A tool bag holds a screwdriver, measuring tape, ruler, and instructions beside a picture frame that needs a repair.",
    "caption": "Start with a prepared tool bag.",
    "explanation": "A useful tool bag saves you from making every tool yourself. An SDK is a collection of ready-made code and other development tools for working with a service or platform.",
    "notes": [
      "The bag has tools ready for a job, such as fixing the picture frame.",
      "A helper function can handle the details of making a request.",
      "The developer still chooses what the app should ask the service to do."
    ]
  },
  "pytorch": {
    "src": "./assets/illustrations/pytorch.webp",
    "alt": "Labelled cat and dog photographs sit beside a laptop where a wrong dog guess for a cat is corrected and model settings are updated.",
    "caption": "Learn from examples and useful corrections.",
    "explanation": "A model practises telling cat photos from dog photos. It compares its guess with the correct label, then changes learned numbers to reduce its mistakes. PyTorch provides tools to do these training calculations.",
    "notes": [
      "The labelled photos provide examples of the result the model should learn to produce.",
      "The laptop guesses dog for a cat. Comparing the guess with the cat label supplies feedback.",
      "The sliders stand for learned numbers, not named controls a model actually uses. Training adjusts these numbers before another try."
    ]
  },
  "ollama": {
    "src": "./assets/illustrations/ollama.webp",
    "alt": "A laptop app labelled Ollama shows a downloaded model ready to use, a Hello message, and a Hi reply.",
    "caption": "An app and a downloaded model on your laptop.",
    "explanation": "Ollama is software you install on your computer. You download a supported model, then your app can ask it a question. The picture shows the work happening inside the laptop.",
    "notes": [
      "The Ollama window represents installed software. It is an illustration of the idea, not an exact product screenshot.",
      "Model ready means a software model has been downloaded. You do not need to buy an extra model device.",
      "Hello and Hi show a request and reply on the same computer. It still needs enough memory and speed."
    ]
  },
  "llm": {
    "src": "./assets/illustrations/llm.webp",
    "alt": "Text pieces continue into a longer response produced by a trained text system.",
    "caption": "Build a response from learned text patterns.",
    "explanation": "An LLM is software that generates text using patterns learned during training. Ask it for a birthday message and it builds a draft piece by piece. Read the draft before using it.",
    "notes": [
      "The starting tiles stand for your request: write a birthday message.",
      "The next tiles represent pieces added to the draft, such as Happy birthday.",
      "The model follows learned patterns. A smooth-sounding draft can still contain a mistake."
    ]
  },
  "tokens": {
    "src": "./assets/illustrations/tokens.webp",
    "alt": "A sentence-like row is assembled from whole tiles and split tile pieces.",
    "caption": "A sentence is made of smaller tiles.",
    "explanation": "Models handle text in pieces called tokens. Think of them as sentence tiles: a tile might be a whole word, part of a word, or punctuation. Tokens help measure how much text fits.",
    "notes": [
      "The sentence is divided into pieces before the model works with it.",
      "A long word such as “chocolate” may use more than one token.",
      "The exact pieces depend on the model’s text-splitting system."
    ]
  },
  "context": {
    "src": "./assets/illustrations/context.webp",
    "alt": "A small desk holds a question card, two soup-recipe pages, and a blank reply sheet, with extra pages outside its edge.",
    "caption": "A small desk has only so much room.",
    "explanation": "You can only keep so many pages on a small desk. A model also has limited space for the text it uses for one request. Keep useful information in reach and leave room for the reply.",
    "notes": [
      "The question card asks about tomato soup. Two useful recipe pages take space on the desk.",
      "The blank sheet leaves room for the reply. The real limit is measured in tokens, the model’s text pieces.",
      "The extra stack stays outside. The desk stands for working space for this request."
    ]
  },
  "inference": {
    "src": "./assets/illustrations/inference.webp",
    "alt": "An apple picture enters a prepared card box and comes out as a matching apple result card.",
    "caption": "Use a skill after the practice is finished.",
    "explanation": "Learning to do a job and doing the job are different steps. Inference is the doing step: a trained model uses its existing settings to produce a new result.",
    "notes": [
      "The prepared box stands for a model that has already been trained.",
      "The apple card stands for new information given to that model.",
      "The matching result shows the model putting its existing skill to use."
    ]
  },
  "rag": {
    "src": "./assets/illustrations/rag.webp",
    "alt": "A highlighted tomato-soup recipe in an open cookbook connects by a ribbon to a matching soup answer card.",
    "caption": "Look up the recipe before answering.",
    "explanation": "To answer a recipe question, open the right page first. RAG does this for an AI reply: search finds useful information, and the model receives that information to help write its answer.",
    "notes": [
      "The cookbook page stands for information found by a search.",
      "The ribbon connects the soup recipe to the reply based on it.",
      "The reply can link back to the page. Looking it up does not retrain the model."
    ]
  },
  "embeddings": {
    "src": "./assets/illustrations/embeddings.webp",
    "alt": "Nearby cards say quick dinner and easy evening meal, while weekend gardening sits farther away; each card has a different number list.",
    "caption": "Different words, a similar meaning.",
    "explanation": "Quick dinner and easy evening meal use different words, but both are about a simple meal. Embeddings turn text into number lists so software can compare meanings, rather than just match identical words.",
    "notes": [
      "The two meal cards are close together because their meanings are related, even though their words and drawings differ.",
      "Weekend gardening is farther away because it is about a different subject.",
      "The numbers are simplified examples. Real lists are much longer, and a similar meaning does not guarantee a correct result."
    ]
  },
  "vector-db": {
    "src": "./assets/illustrations/vector-db.webp",
    "alt": "An apple search card points into a cabinet of food, garden, and travel cards, then to an apple result with a source bookmark.",
    "caption": "A cabinet that finds related ideas.",
    "explanation": "A recipe helper asks for a vegetarian soup. A vector database compares the question’s number list with saved ones and finds related recipes. It can also return where each recipe came from.",
    "notes": [
      "The food picture on the query card stands for a recipe question, such as finding a vegetarian soup.",
      "The food, garden, and travel drawers stand for saved information with number lists for meaning comparisons.",
      "The result keeps its source bookmark. A separate ingredient filter can require vegetarian recipes; meaning similarity alone cannot guarantee that."
    ]
  },
  "mcp": {
    "src": "./assets/illustrations/mcp.webp",
    "alt": "An assistant connects to compatible tools through matching plugs and a common dock.",
    "caption": "Use a common connector for the tools.",
    "explanation": "A common plug shape makes compatible devices easier to connect. MCP, the Model Context Protocol, gives compatible AI apps a shared way to find and use tools and information.",
    "notes": [
      "A tool provider describes operations such as searching the recipe book library.",
      "A compatible app can use the shared protocol to call those operations.",
      "Connection is not permission: the app and tool still enforce allowed access."
    ]
  },
  "agents": {
    "src": "./assets/illustrations/agents.webp",
    "alt": "A friendly robot holds a checked plan beside a soup question, a cookbook with a magnifier, and a soup answer card.",
    "caption": "Make a plan, take a step, check the result.",
    "explanation": "An agent is an AI system that can choose steps toward a goal. Asked for tomato soup and a shopping list, it can search the cookbook, read the ingredients, then draft a list.",
    "notes": [
      "The soup question is the goal. The checklist stands for a plan.",
      "The cookbook and magnifier show an allowed search for the tomato-soup recipe.",
      "The checklist can become a draft shopping list. The app limits actions and decides when to stop; writing a list does not buy anything."
    ]
  },
  "finetuning": {
    "src": "./assets/illustrations/finetuning.webp",
    "alt": "Extra reviewed practice examples adjust a trained model, followed by a separate new test.",
    "caption": "Extra practice for a particular job.",
    "explanation": "Fine-tuning continues the training of an existing model on selected examples. It changes learned settings to adapt its behaviour, such as using a consistent answer format.",
    "notes": [
      "Reviewed examples demonstrate the behaviour you want the model to learn.",
      "Additional training changes learned numbers inside the model.",
      "New examples test whether it improved. Giving it a cookbook page for one reply is a different process."
    ]
  },
  "git": {
    "src": "./assets/illustrations/git.webp",
    "alt": "Project save points follow a main path, with a separate experiment path that can rejoin it.",
    "caption": "Save your work and try a separate path.",
    "explanation": "Git records save points in a project’s history. A branch gives an experiment its own line of work, so you can compare a new button colour with the working website.",
    "notes": [
      "A commit records the file changes you have chosen to save.",
      "A branch lets you try a change without immediately combining it with the main version.",
      "A merge combines changes; saving locally does not automatically publish the website."
    ]
  },
  "github": {
    "src": "./assets/illustrations/github.webp",
    "alt": "A shared project room keeps saved code versions and supports review of a proposed change.",
    "caption": "A shared room for storing and reviewing code.",
    "explanation": "GitHub keeps Git projects online and gives people tools to review proposed changes. Git records the versions; GitHub is the service where the project can be stored and shared.",
    "notes": [
      "A push sends recorded versions from a computer to the online repository.",
      "A pull request presents changes so they can be checked before being combined.",
      "Private source code can still supply a public website through an authorized hosting service."
    ]
  },
  "npm": {
    "src": "./assets/illustrations/npm.webp",
    "alt": "A project checklist selects packaged tools from a supplier and prepares a finished website.",
    "caption": "Get the tools on your project checklist.",
    "explanation": "npm is like a supplier for reusable JavaScript tools. It installs packages a project needs and runs commands the project defines, such as preparing the finished website.",
    "notes": [
      "The project’s package.json file lists packages and commands.",
      "A lockfile records the exact package versions chosen for installation.",
      "The build command prepares website files; hosting publishes them separately."
    ]
  },
  "vercel": {
    "src": "./assets/illustrations/vercel.webp",
    "alt": "Project files become a hosted website that visitors open on a phone and computer.",
    "caption": "Give the finished website an address.",
    "explanation": "Vercel prepares and hosts website files at an online address. When it is authorized to read your GitHub project, it can build an updated version and publish it for visitors.",
    "notes": [
      "The source files come from the connected project, such as a GitHub repository.",
      "The build prepares the files that visitors’ browsers will load.",
      "Visitors open the website address on their devices; a separate model on your PC is not automatically hosted."
    ]
  },
  "frontend": {
    "src": "./assets/illustrations/frontend.webp",
    "alt": "A customer touches the Soup choice on a café ordering screen beside a Toast choice and a soup confirmation card.",
    "caption": "What you see and tap.",
    "explanation": "The café menu is the part the customer uses. A website’s frontend is similar: the screens, buttons and forms you interact with. Tapping a choice can show that it was selected and send an order for processing.",
    "notes": [
      "The ordering screen stands for the part of an app you can see.",
      "The hand choosing Soup stands for your click or tap.",
      "The highlighted choice and confirmation show feedback on the screen."
    ]
  },
  "backend": {
    "src": "./assets/illustrations/backend.webp",
    "alt": "A soup order card leads to a cook preparing soup and then to a finished bowl on a tray.",
    "caption": "Work happens behind the counter.",
    "explanation": "The café kitchen takes an order and prepares the result. An app’s backend handles work behind its screens: checking requests, reading saved information and sending back a result the screen can show.",
    "notes": [
      "The soup card stands for a request arriving from the app.",
      "The kitchen stands for the programs doing the requested work.",
      "The finished bowl stands for the result returned to the screen."
    ]
  },
  "server": {
    "src": "./assets/illustrations/server.webp",
    "alt": "A laptop requests a Menu page; a waiter carries the request and returns a menu page from a stored menu.",
    "caption": "Ask for a page. Get a page.",
    "explanation": "A waiter brings the menu you asked for. A web server plays a similar role for your browser: a program running on a computer receives a request and sends back a page, file or other reply.",
    "notes": [
      "The coral arrow shows the browser’s request for the Menu page.",
      "The waiter represents a computer program responding to that request.",
      "The teal arrow shows the requested page being returned to the browser."
    ]
  },
  "database": {
    "src": "./assets/illustrations/database.webp",
    "alt": "A tomato-soup recipe card marked 20 min is saved in a recipe cabinet; a matching 20 min card is retrieved beside a magnifier.",
    "caption": "Save it so you can find it again.",
    "explanation": "An organized recipe cabinet lets you save a recipe and find it later. A database stores information in an organized form so a program can add, look up and update records such as the tomato-soup recipe.",
    "notes": [
      "Putting the recipe card into its drawer stands for saving a record.",
      "The soup and toast drawers stand for organized information.",
      "Finding the saved soup card retrieves its stored details, including 20 minutes."
    ]
  },
  "cloud": {
    "src": "./assets/illustrations/cloud.webp",
    "alt": "A phone and laptop display the same apple photo album, connected by network paths to remote computer racks.",
    "caption": "Your photos, available on another device.",
    "explanation": "A photo saved to an online album can appear on your phone and laptop. Cloud services use real computers in other locations to store information or run programs, which your devices reach over a network.",
    "notes": [
      "The phone sends the apple photo to the remote computers.",
      "The network connections let another device reach the saved album.",
      "The laptop opens the same photo from those computers."
    ]
  },
  "frontier-model": {
    "src": "./assets/illustrations/frontier-model.webp",
    "alt": "Planning, explanation and checking task cards lead along a path to a coral boundary; an unfinished puzzle waits beyond it.",
    "caption": "Harder tasks push the current boundary.",
    "explanation": "A frontier model is near the leading edge of current AI capabilities. The task cards represent challenges used to test what it can do. That edge changes as models improve, and difficult tasks can still expose mistakes.",
    "notes": [
      "The cards stand for tested skills such as planning, explaining and checking.",
      "The line marks an illustration of the current capability boundary.",
      "The unfinished puzzle reminds you that a capable model still has limits."
    ]
  },
  "multimodal": {
    "src": "./assets/illustrations/multimodal.webp",
    "alt": "The written word apple, an apple photo and a microphone audio card feed one model, which returns an apple answer.",
    "caption": "Words, pictures, and sound together.",
    "explanation": "You can communicate the same apple with a written word, a picture or speech. A multimodal model can work with more than one kind of information. The kinds it accepts and produces depend on the particular model.",
    "notes": [
      "The word card represents written text.",
      "The photo and microphone represent image and audio information.",
      "The shared model combines the supported inputs to produce a reply."
    ]
  },
  "open-weights": {
    "src": "./assets/illustrations/open-weights.webp",
    "alt": "A downloadable package contains learned numbers 0.2, 0.7 and minus 0.1; a Licence document leads to the same model numbers on a laptop.",
    "caption": "A downloadable model, with rules to read.",
    "explanation": "Open weights means a model’s learned numerical values are made available to download. You may be able to run that model on a suitable computer. Read its licence to understand the permitted uses and conditions.",
    "notes": [
      "The number cards stand for learned model values, rather than the original training examples.",
      "The Licence document represents rules you must check before using the download.",
      "The laptop stands for running the model with suitable software and enough computing power."
    ]
  },
  "parameters": {
    "src": "./assets/illustrations/parameters.webp",
    "alt": "An apple photo passes through a model panel with three sample numbers, 0.2, 0.7 and minus 0.1, to an apple result.",
    "caption": "Learned numbers help shape the result.",
    "explanation": "Parameters are numerical values inside a model that training adjusts. This picture uses three sample numbers to make the idea visible. Real models have many more, which help turn new input into a prediction or response.",
    "notes": [
      "The apple photo is the new information sent to the trained model.",
      "The three displayed numbers are an illustration, rather than a working apple-recognition recipe.",
      "Training adjusts parameters; an ordinary question normally uses their existing values."
    ]
  },
  "hallucinations": {
    "src": "./assets/illustrations/hallucinations.webp",
    "alt": "A cookbook says 20 min for soup; a confident-looking answer says 5 min. A magnifier compares the conflicting times beside an alert.",
    "caption": "A confident answer can still be wrong.",
    "explanation": "The recipe says 20 minutes, but the answer confidently says 5. An AI hallucination is a made-up or incorrect claim presented as if it were reliable. Checking the actual recipe exposes the mismatch.",
    "notes": [
      "The cookbook is the source saying the recipe takes 20 minutes.",
      "The answer’s confident appearance does not make its 5-minute claim correct.",
      "The magnifier stands for checking an important claim against its source."
    ]
  }
};
