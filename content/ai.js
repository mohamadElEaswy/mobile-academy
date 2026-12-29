// Third learning route: artificial intelligence. Python samples run in the built-in editor (no libraries needed).
(() => {
const py = lesson => Object.assign(lesson, { lang: 'python' });

STAGES.push({ id: 'ai-base', track: 'ai', title: 'How AI works', goal: 'The ideas, in plain words', weeks: '2 weeks', lessons: [
  py(L('ai-what', 'AI, machine learning, deep learning', 20, 'Know what each word means.',
    ['AI', 'Machine learning', 'Deep learning', 'LLM'],
    [[0, 1, 'AI is the wide goal: machines doing tasks that need judgement.'], [1, 2, 'Machine learning learns rules from examples.'], [2, 3, 'Deep learning uses large neural networks.'], [3, 0, 'A large language model is one kind of deep learning.']],
    ['Normal program: you write the rules.', 'Machine learning: you give examples and the computer finds the rules.', 'Deep learning needs more data and computing power.', 'Not every problem needs AI. Try simple code first.'],
    String.raw`# Rules written by a person
def is_spam_rules(text):
    return "free money" in text.lower()

# "Learned" from examples: which words appear only in spam?
spam = ["win free prize now", "free money now"]
normal = ["lunch at noon", "see the report now"]
spam_words = set(" ".join(spam).split()) - set(" ".join(normal).split())

print(is_spam_rules("Claim your FREE MONEY"))
print(sorted(spam_words))`,
    'Add two more example messages and see how the learned words change.',
    [['In machine learning, where do the rules come from?', 'From examples', 'Only from a person typing them', 'From the screen size', 'The model learns patterns from data.'],
     ['Which is widest?', 'AI', 'Deep learning', 'LLM', 'The others sit inside AI.'],
     ['Should every problem use AI?', 'No, simple code is often better', 'Yes', 'Only on phones', 'Rules are cheaper and easier to check.']],
    [['Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course']])),

  py(L('ai-data', 'Data, training and testing', 25, 'Check that a model really learned.',
    ['Data', 'Training set', 'Model', 'Test set'],
    [[0, 1, 'Part of the data is used to train.'], [1, 2, 'The model adjusts itself to those examples.'], [3, 2, 'New examples it never saw test it.'], [2, 0, 'Poor results send you back to the data.']],
    ['Never test on the data you trained with.', 'Overfitting: the model memorises instead of learning.', 'Bad or one-sided data gives bad or one-sided results.', 'Accuracy alone can mislead when one class is rare.'],
    String.raw`# 1 = fraud. Only 2 of 100 payments are fraud.
truth = [1, 1] + [0] * 98
guess = [0] * 100          # a model that always says "not fraud"

correct = sum(t == g for t, g in zip(truth, guess))
found = sum(t == 1 and g == 1 for t, g in zip(truth, guess))

print("accuracy:", correct / len(truth))
print("fraud found:", found, "of", sum(truth))`,
    'Change the guesses so the model finds one fraud, and compare both numbers.',
    [['Why keep a separate test set?', 'To see how the model does on new data', 'To make training slower', 'To save disk space', 'Training scores are too optimistic.'],
     ['What is overfitting?', 'Memorising the training data and failing on new data', 'Using too little memory', 'A faster model', 'It does not generalise.'],
     ['A model is 98% accurate but finds no fraud. Is it useful?', 'No', 'Yes', 'Only at night', 'Check the measure that matters.']],
    [['Overfitting', 'https://developers.google.com/machine-learning/crash-course/overfitting/overfitting']])),

  py(L('ai-neural', 'Neural networks', 30, 'See one neuron learn.',
    ['Inputs', 'Weights', 'Sum', 'Output', 'Error'],
    [[0, 1, 'Each input is multiplied by a weight.'], [1, 2, 'The results are added with a bias.'], [2, 3, 'A function turns the sum into an output.'], [3, 4, 'The output is compared with the right answer.'], [4, 1, 'The weights are adjusted. Repeat many times.']],
    ['A neuron is a small calculation.', 'A network is many neurons in layers.', 'Training means changing the weights to reduce the error.', 'Large models have billions of weights.'],
    String.raw`# One neuron learns the logical AND
data = [([0, 0], 0), ([0, 1], 0), ([1, 0], 0), ([1, 1], 1)]
w, b = [0.0, 0.0], 0.0

def predict(x):
    return 1 if x[0] * w[0] + x[1] * w[1] + b > 0 else 0

for epoch in range(20):
    for x, target in data:
        error = target - predict(x)
        w[0] += 0.1 * error * x[0]
        w[1] += 0.1 * error * x[1]
        b += 0.1 * error

print([predict(x) for x, _ in data], w, b)`,
    'Change the targets to logical OR and train again.',
    [['What changes during training?', 'The weights', 'The input data', 'The computer screen', 'Training tunes weights to lower the error.'],
     ['What is a layer?', 'A group of neurons at the same step', 'A file type', 'A phone part', 'Networks stack layers.'],
     ['What tells the model it was wrong?', 'The difference from the right answer', 'The file size', 'The font', 'That is the error or loss.']],
    [['Neural networks', 'https://developers.google.com/machine-learning/crash-course/neural-networks']]))
] });

STAGES.push({ id: 'ai-llm-stage', track: 'ai', title: 'Language models and RAG', goal: 'Use LLMs well', weeks: '3 weeks', lessons: [
  py(L('ai-llm', 'How large language models work', 30, 'Understand tokens, context and mistakes.',
    ['Your text', 'Tokens', 'Model', 'Next token'],
    [[0, 1, 'The text is cut into tokens: words or pieces of words.'], [1, 2, 'The model reads them all as its context.'], [2, 3, 'It gives a probability to each possible next token.'], [3, 1, 'One is chosen, added to the text, and the step repeats.']],
    ['An LLM predicts the next token, many times.', 'The context window is how much it can read at once.', 'It can state false things with confidence. This is called hallucination.', 'It only knows its training data plus what you put in the context.'],
    String.raw`# A tiny "language model": count which word follows which
text = "the cat sat on the mat and the cat ran".split()

follows = {}
for a, b in zip(text, text[1:]):
    follows.setdefault(a, []).append(b)

def next_word(word):
    options = follows.get(word, [])
    return max(set(options), key=options.count) if options else "?"

print(next_word("the"))
print(next_word("sat"))`,
    'Use a longer paragraph and generate ten words in a row.',
    [['What does an LLM produce at each step?', 'The next token', 'A whole database', 'A compiled app', 'It repeats this to write text.'],
     ['What is hallucination?', 'A confident but false answer', 'A slow answer', 'A short answer', 'Always check important facts.'],
     ['What is the context window?', 'How much text the model can consider at once', 'The app window', 'The training time', 'Text beyond it is not seen.']],
    [['LLMs crash course', 'https://developers.google.com/machine-learning/crash-course/llm']])),

  L('ai-prompt', 'Writing good prompts', 20, 'Ask so the answer is useful.',
    ['Goal', 'Context', 'Format', 'Answer', 'Check'],
    [[0, 1, 'Say what you want and why.'], [1, 2, 'Give the facts and say how to answer.'], [2, 3, 'The model writes a reply.'], [3, 4, 'You check it.'], [4, 1, 'Add what was missing and ask again.']],
    ['Be specific: audience, length, format.', 'Give examples when the format matters.', 'Ask it to say when it does not know.', 'Never paste passwords or private data.'],
    `Weak:
  Explain coroutines.

Better:
  I am a beginner learning Android.
  Explain Kotlin coroutines in under 120 words,
  with one short code example.
  If something depends on the version, say so.`,
    'Rewrite one of your own questions with a goal, context and format, then compare the answers.',
    [['Which prompt is better?', 'One with goal, context and format', 'One word only', 'One in all capitals', 'The model cannot guess your situation.'],
     ['Should you paste an API key into a prompt?', 'No', 'Yes', 'Only a long one', 'Treat prompts as data you share.'],
     ['What do you do with an important answer?', 'Verify it', 'Trust it always', 'Delete your code', 'Models make mistakes.']],
    [['Prompt engineering overview', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview']]),

  py(L('ai-embed', 'Embeddings and search by meaning', 30, 'Turn text into numbers you can compare.',
    ['Text', 'Embedding model', 'Vector', 'Nearest'],
    [[0, 1, 'A sentence goes into an embedding model.'], [1, 2, 'It returns a list of numbers.'], [2, 3, 'Texts with similar meaning have close vectors.'], [3, 0, 'You get back the closest texts.']],
    ['A vector is a list of numbers.', 'Cosine similarity measures how alike two vectors point.', 'A vector database stores them and finds neighbours fast.', 'The sample below counts words. Real embeddings capture meaning, so "car" and "automobile" come out close.'],
    String.raw`import math
from collections import Counter

def vector(text):
    return Counter(text.lower().split())

def cosine(a, b):
    dot = sum(a[w] * b[w] for w in a)
    size = math.sqrt(sum(v*v for v in a.values())) * math.sqrt(sum(v*v for v in b.values()))
    return dot / size if size else 0

q = vector("how to reset my password")
for doc in ["reset your password in settings", "our office opens at nine"]:
    print(round(cosine(q, vector(doc)), 2), doc)`,
    'Add a sentence that means the same but uses different words, and see the weakness of word counting.',
    [['What is an embedding?', 'Numbers that represent meaning', 'A screenshot', 'A password', 'Similar texts get similar vectors.'],
     ['What does cosine similarity compare?', 'The direction of two vectors', 'Their file names', 'Their age', 'Higher means more alike.'],
     ['Why is word counting weaker than real embeddings?', 'It misses words with the same meaning', 'It is too accurate', 'It cannot count', 'It only matches identical words.']],
    [['Embeddings', 'https://developers.google.com/machine-learning/crash-course/embeddings']])),

  py(L('ai-rag', 'RAG: answer from your own documents', 40, 'Give the model the right facts first.',
    ['Question', 'Search', 'Documents', 'Prompt', 'Model'],
    [[0, 1, 'The question is used to search.'], [1, 2, 'The most relevant pieces are found.'], [2, 3, 'They are placed in the prompt with the question.'], [3, 4, 'The model answers using them.'], [4, 0, 'The answer cites its sources.']],
    ['RAG means Retrieval Augmented Generation.', 'Documents are cut into chunks and indexed.', 'It reduces wrong answers but does not remove them.', 'Only retrieve documents the user is allowed to see.'],
    String.raw`docs = {
    "refunds.txt": "Refunds are possible within 14 days of purchase.",
    "hours.txt": "Support is open from 9 to 17, Sunday to Thursday.",
}

def retrieve(question):
    words = set(question.lower().split())
    return max(docs, key=lambda n: len(words & set(docs[n].lower().split())))

question = "how many days do refunds take"
name = retrieve(question)
prompt = f"""Answer only from the source. If it is not there, say you do not know.
Source ({name}): {docs[name]}
Question: {question}"""
print(prompt)`,
    'Add a third document and a question that none of them answers. What should happen?',
    [['What happens first in RAG?', 'Relevant text is retrieved', 'The model is retrained', 'The app is compiled', 'Then it is added to the prompt.'],
     ['Does RAG retrain the model?', 'No', 'Yes, on every question', 'Only on weekends', 'It changes what the model reads, not its weights.'],
     ['What must retrieval respect?', 'What the user is allowed to see', 'Alphabetical order only', 'Screen brightness', 'Otherwise private documents leak.']],
    [['Embeddings guide', 'https://platform.claude.com/docs/en/build-with-claude/embeddings']])),

  py(L('ai-agents', 'Tools and agents', 30, 'Let a model take actions, safely.',
    ['User', 'Model', 'Tool', 'Result', 'Answer'],
    [[0, 1, 'The user asks for something.'], [1, 2, 'The model requests a tool with arguments.'], [2, 3, 'Your code checks and runs it.'], [3, 1, 'The result goes back to the model.'], [1, 4, 'It answers, or asks for another tool.']],
    ['The model only asks. Your code runs the tool.', 'An agent repeats this loop until the task is done.', 'Give the fewest tools and permissions possible.', 'Ask a person before risky actions.'],
    String.raw`def get_time(city):
    return {"cairo": "14:00", "london": "12:00"}.get(city.lower(), "unknown")

TOOLS = {"get_time": get_time}

# Pretend the model asked for this:
request = {"tool": "get_time", "args": {"city": "Cairo"}}

if request["tool"] in TOOLS:            # allow only known tools
    result = TOOLS[request["tool"]](**request["args"])
    print("tool result:", result)
else:
    print("refused")`,
    'Ask for a tool that is not in the list and confirm it is refused.',
    [['Who actually runs a tool?', 'Your program', 'The model itself on its own', 'The user\'s keyboard', 'So you can check the request.'],
     ['A safe default for permissions?', 'The fewest needed', 'All of them', 'Admin', 'Limits the damage of a mistake.'],
     ['Before deleting data, an agent should', 'Get a person\'s approval', 'Just do it', 'Hide it', 'Risky actions need a human.']],
    [['Tool use overview', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview']]))
] });

STAGES.push({ id: 'ai-apps', track: 'ai', title: 'Seeing, hearing and shipping', goal: 'OCR, voice and safe AI in apps', weeks: '3 weeks', lessons: [
  L('ai-ocr', 'OCR: read text from images', 35, 'Turn a picture of text into text.',
    ['Camera', 'Clean image', 'Find text', 'Read letters', 'Your app'],
    [[0, 1, 'A sharp, straight, well lit image matters most.'], [1, 2, 'The engine finds lines of text.'], [2, 3, 'It recognises the characters.'], [3, 4, 'Your app gets the text and checks it.']],
    ['OCR means Optical Character Recognition.', 'ML Kit runs on the phone. Its text recognition covers Latin, Chinese, Devanagari, Japanese and Korean scripts, not Arabic.', 'For Arabic, look at Tesseract or a cloud service and test on your own images.', 'Validate the result: OCR confuses similar characters such as 0 and O.'],
    `// Android, ML Kit (Latin script)
val recognizer =
    TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)

recognizer.process(InputImage.fromBitmap(bitmap, 0))
    .addOnSuccessListener { result -> showText(result.text) }
    .addOnFailureListener { error -> showError(error.message) }`,
    'Scan a printed page and count the wrong characters in good light and in bad light.',
    [['What does OCR do?', 'Turns images of text into text', 'Turns text into speech', 'Compresses video', 'It reads characters from pictures.'],
     ['What helps accuracy most?', 'A clear, well lit, straight image', 'A louder speaker', 'A dark theme', 'Poor input gives poor output.'],
     ['Does ML Kit text recognition read Arabic script?', 'No', 'Yes, by default', 'Only on tablets', 'Choose an engine that supports your language.']],
    [['ML Kit text recognition', 'https://developers.google.com/ml-kit/vision/text-recognition/v2'], ['Tesseract OCR', 'https://github.com/tesseract-ocr/tesseract']]),

  py(L('ai-speech', 'Speech recognition and voice', 35, 'Turn speech into text, and measure quality.',
    ['Microphone', 'Audio', 'Speech model', 'Text', 'Voice reply'],
    [[0, 1, 'The microphone records sound.'], [1, 2, 'A model reads the audio in small pieces.'], [2, 3, 'It writes the most likely words.'], [3, 4, 'Text to speech can read an answer back.']],
    ['Speech to text is also called ASR. Text to speech is TTS.', 'Android has SpeechRecognizer and needs the RECORD_AUDIO permission.', 'Accents, dialects and noise change accuracy. Test with real users.', 'Word Error Rate counts wrong, missing and extra words. Lower is better.'],
    String.raw`def word_error_rate(truth, guess):
    a, b = truth.split(), guess.split()
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        prev, row[0] = row[0], i
        for j, y in enumerate(b, 1):
            prev, row[j] = row[j], min(row[j] + 1, row[j-1] + 1, prev + (x != y))
    return row[-1] / len(a)

print(word_error_rate("open the camera please", "open a camera"))`,
    'Dictate five sentences to your phone and compute the error rate.',
    [['What is ASR?', 'Automatic speech recognition', 'A screen size', 'An image format', 'Speech becomes text.'],
     ['A lower word error rate means', 'Better transcription', 'Worse transcription', 'Louder audio', 'Fewer mistakes.'],
     ['Which permission does recording need on Android?', 'RECORD_AUDIO', 'CAMERA', 'INTERNET only', 'The user must allow the microphone.']],
    [['SpeechRecognizer', 'https://developer.android.com/reference/android/speech/SpeechRecognizer'], ['Text to speech', 'https://developer.android.com/reference/android/speech/tts/TextToSpeech']])),

  L('ai-mobile', 'AI on the phone or on a server', 30, 'Choose where the model runs.',
    ['Your app', 'On device', 'Server', 'Result'],
    [[0, 1, 'A small model can run on the phone.'], [0, 2, 'A large model runs on a server.'], [1, 3, 'On device: private and works offline.'], [2, 3, 'Server: stronger, but needs a network and costs money.']],
    ['ML Kit offers ready tasks. LiteRT runs your own models.', 'Apple offers Core ML, Vision and Speech.', 'Never ship a paid API key inside the app. Call your own server.', 'Tell users what leaves their phone.'],
    `// Safe design for a cloud model
app  ->  your server  ->  AI provider
          - holds the API key
          - checks who the user is
          - limits how much they can use`,
    'For one feature idea, write why it should run on the phone or on a server.',
    [['A benefit of on-device AI?', 'Data can stay on the phone', 'Unlimited model size', 'No testing needed', 'It also works offline.'],
     ['Where should a provider API key live?', 'On your server', 'Inside the APK', 'In a screenshot', 'Anything in the app can be extracted.'],
     ['A cost of server models?', 'They need a network connection', 'They never update', 'They cannot read text', 'And usually cost per use.']],
    [['ML Kit', 'https://developers.google.com/ml-kit'], ['LiteRT', 'https://ai.google.dev/edge/litert']]),

  py(L('ai-eval', 'Test an AI system', 30, 'Measure instead of guessing.',
    ['Test cases', 'System', 'Answers', 'Score', 'Improve'],
    [[0, 1, 'Run fixed questions through the system.'], [1, 2, 'Collect its answers.'], [2, 3, 'Score them against what you expected.'], [3, 4, 'Change one thing.'], [4, 0, 'Run the same cases again.']],
    ['Write test cases from real use, including hard ones.', 'Include questions it should refuse or say "I do not know".', 'Read failures, not only the score.', 'Run tests again after any change of prompt or model.'],
    String.raw`def assistant(question):          # stand-in for your real system
    return "14 days" if "refund" in question else "I do not know"

cases = [
    ("refund period?", "14 days"),
    ("who is the CEO?", "I do not know"),
    ("can I return it after a month?", "No, the limit is 14 days"),
]

passed = 0
for question, expected in cases:
    answer = assistant(question)
    passed += answer == expected
    print("PASS" if answer == expected else "FAIL", question, "->", answer)
print(passed, "of", len(cases))`,
    'Add five cases and improve the function until they pass, without breaking the old ones.',
    [['Why keep a fixed test set?', 'To compare changes fairly', 'To make answers longer', 'To avoid reading output', 'Same cases, comparable scores.'],
     ['Should tests include unanswerable questions?', 'Yes', 'No', 'Only in production', 'You want it to admit not knowing.'],
     ['After changing the prompt you should', 'Run the tests again', 'Delete the tests', 'Assume it is better', 'One fix can break another case.']],
    [['Define success and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests']])),

  py(L('ai-security', 'AI security', 35, 'Protect apps that use models.',
    ['Document', 'Hidden order', 'Model', 'Your checks', 'Action'],
    [[0, 2, 'The model reads a document or web page.'], [1, 2, 'It hides text that tries to give orders. This is prompt injection.'], [2, 3, 'The model may ask for a harmful action.'], [3, 4, 'Your code blocks what is not allowed.']],
    ['No prompt fully prevents injection. Limit what the model can do.', 'Treat model output as untrusted input: never run it blindly.', 'Keep secrets out of prompts.', 'The OWASP Top 10 for LLM Applications (2025) lists prompt injection first.'],
    String.raw`ALLOWED = {"search_docs"}                 # read-only tools only

def run(tool, user_approved=False):
    if tool not in ALLOWED and not user_approved:
        return f"blocked: {tool}"
    return f"ran: {tool}"

# A web page told the model to do this:
print(run("send_all_contacts"))
print(run("search_docs"))`,
    'List every action your AI feature can take and mark which need approval.',
    [['What is prompt injection?', 'Text that tries to take control of the model', 'A faster model', 'A UI library', 'It can hide in documents and pages.'],
     ['How should model output be treated?', 'As untrusted input', 'As trusted code', 'As a password', 'Validate before using it.'],
     ['The strongest protection?', 'Limit permissions and require approval', 'Asking the model politely', 'A longer app name', 'Controls outside the model hold even if it is fooled.']],
    [['OWASP GenAI Security Project', 'https://genai.owasp.org/llm-top-10/']])),

  L('ai-ethics', 'Privacy, bias and honesty', 20, 'Use AI responsibly.',
    ['People', 'Data', 'Model', 'Decision', 'Appeal'],
    [[0, 1, 'People share data.'], [1, 2, 'The model learns from it, including its bias.'], [2, 3, 'It influences a decision.'], [3, 4, 'People need a way to question it.'], [4, 0, 'Fix the data or the process.']],
    ['Collect only what you need, with consent.', 'Test results across different groups of people.', 'Tell users when they are talking to AI.', 'Important decisions need human review.'],
    `Before you ship, answer:
[ ] What data do we send, and where?
[ ] Did the user agree?
[ ] Who could this treat unfairly?
[ ] How does a person correct a wrong result?`,
    'Answer the four questions for your project idea.',
    [['Where can bias come from?', 'The training data', 'The screen color', 'The keyboard', 'Models repeat patterns in data.'],
     ['Should users know they are talking to AI?', 'Yes', 'No', 'Only experts', 'Honesty builds trust.'],
     ['A decision that affects someone\'s job should', 'Have human review', 'Be fully automatic', 'Be secret', 'People must be able to challenge it.']],
    [['Google ML: fairness', 'https://developers.google.com/machine-learning/crash-course/fairness']]),

  L('ai-project', 'Project: ask my notes', 90, 'Build a small RAG app.',
    ['Scan note', 'OCR', 'Index', 'Ask by voice', 'Answer'],
    [[0, 1, 'Photograph a note and read it with OCR.'], [1, 2, 'Store chunks with their embeddings.'], [3, 2, 'Ask a question by voice and search.'], [2, 4, 'Answer from the notes and show which one.']],
    ['Start with typed text. Add OCR and voice later.', 'Show the source of every answer.', 'Keep keys on a server.', 'Write ten test questions before you start.'],
    `ask-my-notes/
  app/       Compose Multiplatform screens
  server/    search + model call (holds the key)
  tests/     questions with expected sources`,
    'Build the first version with three notes and ten test questions.',
    [['What should you build first?', 'The simplest version with typed text', 'Every feature at once', 'Only the icon', 'Add one thing at a time.'],
     ['Why show sources?', 'So users can check the answer', 'To fill space', 'To hide errors', 'Answers can be wrong.'],
     ['Where is the model key kept?', 'On the server', 'In the app', 'In the notes', 'The app can be inspected.']],
    [['Retrieval augmented generation cookbook', 'https://github.com/anthropics/claude-cookbooks']])
] });

RESOURCES.push(['Learn AI', [
  ['Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'Free and practical.'],
  ['Hugging Face courses', 'https://huggingface.co/learn', 'LLMs, agents, audio and vision.'],
  ['Claude developer docs', 'https://platform.claude.com/docs/en/intro', 'Building with an LLM.'],
  ['ML Kit', 'https://developers.google.com/ml-kit', 'On-device OCR and more.'],
  ['OWASP GenAI Security', 'https://genai.owasp.org/', 'Risks and defences.']
]]);
})();
