// Second learning route: Python with a security focus. Every code sample runs in the built-in editor.
(() => {
const docs = (title, path) => [title, 'https://docs.python.org/3/' + path];

STAGES.push({ id: 'py-basics', track: 'python', title: 'Python basics', goal: 'Write small programs', weeks: '2 weeks', lessons: [
  L('py-hello', 'First program and variables', 20, 'Print text and store values.',
    ['Your code', 'Python', 'Variable', 'Screen'],
    [[0, 1, 'Python reads your code from top to bottom.'], [1, 2, 'name = "Sara" stores a value under a name.'], [2, 1, 'Later lines can use that name.'], [1, 3, 'print() shows the result.']],
    ['No compile step: you run the file directly.', 'A variable is a name for a value. You do not declare its type.', '# starts a comment. Python ignores it.', 'Spaces at the start of a line matter.'],
    String.raw`name = "Sara"
age = 20
# print shows values on the screen
print("Hello", name)
print("Next year you will be", age + 1)`,
    'Store your own name and city, then print one sentence with both.',
    [['Which line shows text on the screen?', 'print("Hi")', 'echo "Hi"', 'show("Hi")', 'print is the built-in function for output.'],
     ['What starts a comment in Python?', '#', '//', '<!--', 'Everything after # on the line is ignored.'],
     ['Do you declare a variable type?', 'No, Python works it out from the value', 'Yes, always', 'Only for text', 'Python is dynamically typed.']],
    [docs('Tutorial: an informal introduction', 'tutorial/introduction.html')]),

  L('py-types', 'Numbers and text', 25, 'Use numbers, strings and f-strings.',
    ['int / float', 'str', 'f-string', 'Result'],
    [[0, 2, 'A number goes inside the braces.'], [1, 2, 'Text joins it.'], [2, 3, 'The f-string builds one final sentence.'], [1, 3, 'String methods such as upper() return new text.']],
    ['int is a whole number. float has a decimal point.', '/ gives a float. // gives a whole result, rounded down.', 'Put f before the quotes to insert values with {}.', 'Text and numbers do not join with +. Convert with str() or use an f-string.'],
    String.raw`price = 19.5
count = 3
total = price * count
print(f"{count} items cost {total}")
print(7 / 2, 7 // 2, 7 % 2)
word = "secure"
print(word.upper(), len(word))`,
    'Calculate a 15 percent tip for a bill and print it with two decimals using {tip:.2f}.',
    [['What is 7 // 2?', '3', '3.5', '4', '// is floor division.'],
     ['Which builds text with a value inside?', 'f"Age {age}"', '"Age {age}"', '"Age $age"', 'The f prefix turns on the braces.'],
     ['What does len("cat") return?', '3', '2', '4', 'len counts the characters.']],
    [docs('Built-in types', 'library/stdtypes.html')]),

  L('py-if', 'Conditions', 20, 'Make decisions with if, elif and else.',
    ['Value', 'if', 'elif', 'else'],
    [[0, 1, 'The first test runs.'], [1, 2, 'If it is false, elif is tested.'], [2, 3, 'If all are false, else runs.'], [3, 0, 'Only one branch runs each time.']],
    ['A block is the indented lines under a colon.', '== compares. = assigns.', 'and, or, not combine tests.', 'Empty text, 0, None and empty lists count as false.'],
    String.raw`password = "cat123"

if len(password) < 8:
    print("Too short")
elif password.isalpha() or password.isdigit():
    print("Mix letters and numbers")
else:
    print("Long enough and mixed")`,
    'Change the program so it also rejects the word "password".',
    [['Which operator compares two values?', '==', '=', ':=', '= stores a value, == compares.'],
     ['What marks the lines inside an if block?', 'Indentation', 'Curly braces', 'The word end', 'Python uses indentation.'],
     ['How many branches of if/elif/else run?', 'One', 'All that are true', 'Two', 'Python stops at the first true test.']],
    [docs('Tutorial: if statements', 'tutorial/controlflow.html')]),

  L('py-loops', 'Loops', 25, 'Repeat work with for and while.',
    ['List', 'for', 'Body', 'Next item'],
    [[0, 1, 'for takes the first item.'], [1, 2, 'The indented body runs.'], [2, 3, 'Python moves to the next item.'], [3, 1, 'It repeats until no items are left.']],
    ['for goes over the items of a list, a string or a range.', 'range(3) gives 0, 1, 2.', 'while repeats as long as a test is true.', 'break leaves the loop. continue skips to the next round.'],
    String.raw`ports = [22, 80, 443]
for port in ports:
    if port == 80:
        print(port, "is not encrypted")
        continue
    print(port, "ok")

tries = 0
while tries < 3:
    tries += 1
print("Attempts:", tries)`,
    'Print the numbers from 1 to 20 that divide by 3.',
    [['What does range(3) give?', '0, 1, 2', '1, 2, 3', '0, 1, 2, 3', 'The end value is not included.'],
     ['What does break do?', 'Leaves the loop', 'Skips one item', 'Restarts the program', 'continue is the one that skips.'],
     ['When does a while loop stop?', 'When its test becomes false', 'After ten rounds', 'Never', 'A test that stays true loops forever.']],
    [docs('Tutorial: control flow', 'tutorial/controlflow.html')]),

  L('py-functions', 'Functions', 25, 'Name a piece of work and reuse it.',
    ['Call', 'Parameters', 'Body', 'return'],
    [[0, 1, 'The call sends values in.'], [1, 2, 'The body uses them.'], [2, 3, 'return sends one result back.'], [3, 0, 'The caller receives it.']],
    ['def defines a function.', 'Parameters can have default values.', 'A function without return gives None.', 'Small functions are easier to test.'],
    String.raw`def mask(secret, visible=4):
    hidden = "*" * (len(secret) - visible)
    return hidden + secret[-visible:]

print(mask("1234567812345678"))
print(mask("my-api-token", visible=2))`,
    'Write is_even(n) that returns True or False and test it with three numbers.',
    [['What does a function return without a return line?', 'None', '0', 'An error', 'None means no value.'],
     ['Which keyword defines a function?', 'def', 'fun', 'function', 'def is Python; fun is Kotlin.'],
     ['What is secret[-4:]?', 'The last four characters', 'The first four', 'Everything except four', 'A negative start counts from the end.']],
    [docs('Tutorial: defining functions', 'tutorial/controlflow.html#defining-functions')]),

  L('py-collections', 'Lists, dicts, sets and tuples', 30, 'Choose the right container.',
    ['list', 'dict', 'set', 'tuple'],
    [[0, 1, 'A list keeps order. A dict finds values by key.'], [1, 2, 'A set keeps only unique items.'], [2, 3, 'A tuple is a fixed group.'], [3, 0, 'Pick the container that fits the question.']],
    ['list: ordered and changeable.', 'dict: key to value.', 'set: unique items, fast membership test.', 'tuple: ordered and cannot change.'],
    String.raw`logins = ["ali", "mona", "ali", "ali", "omar"]
unique = set(logins)

count = {}
for user in logins:
    count[user] = count.get(user, 0) + 1

print(sorted(unique))
print(count)
point = (3, 4)
print(point[0])`,
    'Count how many times each word appears in a sentence.',
    [['Which removes duplicates?', 'set', 'list', 'tuple', 'A set cannot hold the same item twice.'],
     ['Which finds a value by a key?', 'dict', 'list', 'set', 'A dict maps keys to values.'],
     ['Can you change a tuple?', 'No', 'Yes', 'Only the first item', 'Tuples are immutable.']],
    [docs('Tutorial: data structures', 'tutorial/datastructures.html')])
] });

STAGES.push({ id: 'py-more', track: 'python', title: 'Python for real programs', goal: 'Errors, files, classes and modules', weeks: '2 weeks', lessons: [
  L('py-errors', 'Errors and exceptions', 25, 'Handle problems without crashing.',
    ['try', 'Problem', 'except', 'Continue'],
    [[0, 1, 'Code in try raises an exception.'], [1, 2, 'The matching except block runs.'], [2, 3, 'The program carries on.'], [0, 3, 'With no problem, except is skipped.']],
    ['Catch the specific exception you expect.', 'Avoid a bare except: it hides real bugs.', 'raise reports a problem yourself.', 'finally runs in every case.'],
    String.raw`def parse_port(text):
    port = int(text)
    if not 1 <= port <= 65535:
        raise ValueError("port out of range")
    return port

for item in ["443", "abc", "70000"]:
    try:
        print(parse_port(item))
    except ValueError as error:
        print(item, "->", error)`,
    'Write a safe divide function that handles division by zero.',
    [['Why catch a specific exception?', 'So other bugs are not hidden', 'It runs faster', 'It is required', 'A bare except swallows everything.'],
     ['Which exception does int("abc") raise?', 'ValueError', 'KeyError', 'IndexError', 'The value cannot be converted.'],
     ['What does raise do?', 'Reports an error', 'Ignores an error', 'Stops the computer', 'It creates an exception that callers can handle.']],
    [docs('Tutorial: errors and exceptions', 'tutorial/errors.html')]),

  L('py-files', 'Files and JSON', 30, 'Save data and read it back.',
    ['dict', 'json', 'File', 'Program'],
    [[0, 1, 'json turns a dict into text.'], [1, 2, 'The text is written to a file.'], [2, 1, 'Later the text is read.'], [1, 3, 'You get a dict again.']],
    ['Use with so the file closes by itself.', 'Modes: "r" read, "w" overwrite, "a" add.', 'JSON is a common text format for data.', 'Say the encoding: utf-8. In the editor, files live only until you close the page.'],
    String.raw`import json

settings = {"theme": "dark", "attempts": 3}

with open("settings.json", "w", encoding="utf-8") as file:
    json.dump(settings, file)

with open("settings.json", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded["theme"], loaded["attempts"])`,
    'Save a list of three tasks to a file and print them after reading.',
    [['Why use "with open(...)"?', 'The file is closed automatically', 'It encrypts the file', 'It is faster to type', 'Also when an error happens.'],
     ['Which mode overwrites a file?', 'w', 'r', 'a', 'a appends instead.'],
     ['What does json.load return for a JSON object?', 'A dict', 'A string', 'A file', 'JSON objects become dicts.']],
    [docs('Tutorial: reading and writing files', 'tutorial/inputoutput.html'), docs('json module', 'library/json.html')]),

  L('py-classes', 'Classes and dataclasses', 30, 'Group data with behaviour.',
    ['Class', 'Object A', 'Object B', 'Method'],
    [[0, 1, 'A class is the plan. This object is built from it.'], [0, 2, 'Another object has its own data.'], [1, 3, 'A method works with the data of its object.'], [3, 1, 'self means "this object".']],
    ['__init__ sets up a new object.', 'Methods receive self first.', '@dataclass writes __init__ and printing for you.', 'Start with functions. Use a class when data and actions belong together.'],
    String.raw`from dataclasses import dataclass

@dataclass
class Account:
    user: str
    failed: int = 0

    def fail(self):
        self.failed += 1

    def locked(self):
        return self.failed >= 3

a = Account("nour")
for _ in range(3):
    a.fail()
print(a, a.locked())`,
    'Add a reset() method and a success() method that calls it.',
    [['What is self?', 'The object the method works on', 'The class name', 'A module', 'It is passed automatically.'],
     ['What does @dataclass add?', 'An __init__ and a readable print form', 'A database', 'A screen', 'It uses the annotated fields.'],
     ['Do two objects share "failed" here?', 'No, each has its own', 'Yes', 'Only sometimes', 'Instance fields belong to the object.']],
    [docs('Tutorial: classes', 'tutorial/classes.html'), docs('dataclasses', 'library/dataclasses.html')]),

  L('py-modules', 'Modules, pip and virtual environments', 25, 'Reuse code and keep projects separate.',
    ['Your file', 'Standard library', 'pip package', '.venv'],
    [[1, 0, 'import brings in a module that ships with Python.'], [2, 3, 'pip installs extra packages into a virtual environment.'], [3, 0, 'Your project uses only its own packages.'], [0, 1, 'Look in the standard library first.']],
    ['A module is a .py file you can import.', 'A virtual environment keeps each project\'s packages apart.', 'Check a package name carefully: fake look-alike packages exist.', 'Write your dependencies in requirements.txt or pyproject.toml.'],
    String.raw`# On your computer, in a terminal:
#   python3 -m venv .venv
#   source .venv/bin/activate      (Windows: .venv\Scripts\activate)
#   python -m pip install requests

import platform
from collections import Counter

print(platform.python_version())
print(Counter("mississippi").most_common(2))`,
    'Create a virtual environment on your computer and install one package.',
    [['Why use a virtual environment?', 'Each project keeps its own packages', 'It makes Python faster', 'It hides your code', 'Versions do not clash.'],
     ['What does pip do?', 'Installs packages', 'Runs tests', 'Edits code', 'pip is the package installer.'],
     ['A risk when installing packages?', 'A look-alike name can be malicious', 'They are always safe', 'They remove Python', 'This is called typosquatting.']],
    [docs('Tutorial: virtual environments and packages', 'tutorial/venv.html')])
] });

STAGES.push({ id: 'py-sec', track: 'python', title: 'Python for security', goal: 'Small defensive tools', weeks: '2 weeks', lessons: [
  L('py-hash', 'Hashing and password storage', 30, 'Store password checks, not passwords.',
    ['Password', 'Salt', 'Slow hash', 'Stored value'],
    [[0, 2, 'The password goes into a slow hash function.'], [1, 2, 'A random salt is added.'], [2, 3, 'Only the salt and the result are saved.'], [0, 3, 'At login you hash again and compare.']],
    ['A hash is one way. It is not encryption.', 'A fast hash such as plain SHA-256 is not enough for passwords.', 'Use a slow function (scrypt, Argon2, PBKDF2) with a unique random salt.', 'Compare with hmac.compare_digest. In the online editor this example takes several seconds: slow is the point.'],
    String.raw`import hashlib, hmac, secrets

def make(password):
    salt = secrets.token_bytes(16)
    key = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)
    return salt, key

def check(password, salt, key):
    again = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)
    return hmac.compare_digest(again, key)

salt, key = make("correct horse")
print(check("correct horse", salt, key))
print(check("wrong", salt, key))`,
    'Show that the same password gives a different result with a new salt.',
    [['Why add a salt?', 'So equal passwords give different hashes', 'To make login faster', 'To recover the password', 'It also defeats precomputed tables.'],
     ['Can you turn a hash back into the password?', 'No, hashing is one way', 'Yes, with the salt', 'Yes, with a key', 'Attackers can only guess and compare.'],
     ['Which is right for passwords?', 'A slow function such as PBKDF2 or Argon2', 'Base64', 'Plain SHA-256 once', 'Slowness makes guessing expensive.']],
    [docs('hashlib', 'library/hashlib.html'), ['OWASP password storage', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html']]),

  L('py-regex', 'Search logs', 30, 'Find suspicious lines with regular expressions.',
    ['Log lines', 'Pattern', 'Matches', 'Alert'],
    [[0, 1, 'Each line is compared with the pattern.'], [1, 2, 'Matching parts are captured.'], [2, 3, 'Count them and raise an alert.'], [0, 3, 'You decide what is suspicious.']],
    ['A regular expression describes a text pattern.', 'Write patterns as raw strings: r"...".', '( ) captures a part you want.', 'Logs can hold personal data. Handle them with care.'],
    String.raw`import re
from collections import Counter

log = """
10:01 FAIL user=admin ip=10.0.0.5
10:02 OK user=mona ip=10.0.0.8
10:03 FAIL user=root ip=10.0.0.5
10:04 FAIL user=admin ip=10.0.0.5
"""

fails = Counter(re.findall(r"FAIL .* ip=([\d.]+)", log))
for ip, total in fails.items():
    if total >= 3:
        print("Check", ip, "failed", total, "times")`,
    'Also count which user names failed.',
    [['What does ( ) do in a pattern?', 'Captures that part', 'Adds a comment', 'Repeats the line', 'findall returns the captured text.'],
     [String.raw`What does \d match?`, 'A digit', 'A letter', 'A space', 'd stands for digit.'],
     ['Why use r"..." for patterns?', 'Backslashes stay as written', 'It makes search faster', 'It ignores case', 'A raw string does not process escapes.']],
    [docs('Regular expression HOWTO', 'howto/regex.html')]),

  L('py-secrets', 'Safe randomness and secrets', 20, 'Create tokens that cannot be guessed.',
    ['secrets', 'Token', 'Environment', 'Program'],
    [[0, 1, 'secrets produces a value that is hard to predict.'], [2, 3, 'API keys are read from the environment.'], [1, 3, 'The program uses them.'], [3, 2, 'Keys never go into the code or Git.']],
    ['Use secrets, not random, for tokens and passwords.', 'Do not write keys in source files.', 'Read them from environment variables or a secret manager.', 'Do not print real secrets in logs.'],
    String.raw`import os
import secrets
import string

token = secrets.token_urlsafe(32)
print("Token length:", len(token))

alphabet = string.ascii_letters + string.digits
print("".join(secrets.choice(alphabet) for _ in range(16)))

key = os.environ.get("API_KEY")
print("API key set" if key else "API key missing")`,
    'Write a function that makes a 6 digit one-time code with secrets.',
    [['Which module is for security tokens?', 'secrets', 'random', 'math', 'random is predictable by design.'],
     ['Where should an API key live?', 'In an environment variable or secret store', 'In the source code', 'In a public README', 'Code gets shared.'],
     ['Should you print a real key to logs?', 'No', 'Yes', 'Only at night', 'Logs are often copied and kept.']],
    [docs('secrets', 'library/secrets.html')]),

  L('py-audit', 'Audit your app\'s manifest', 40, 'Write a tool that flags risky Android settings.',
    ['Manifest', 'ElementTree', 'Rules', 'Report'],
    [[0, 1, 'The XML file is read into a tree.'], [1, 2, 'Each rule checks one setting.'], [2, 3, 'Every problem becomes a line in the report.'], [3, 0, 'Fix your app and run it again.']],
    ['This connects Python with the mobile security stage.', 'Android attributes use a namespace.', 'Check: debuggable, cleartext traffic, exported components.', 'Use it on your own app. A flag means "look here", not "proven bug".'],
    String.raw`import xml.etree.ElementTree as ET

manifest = """<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:debuggable="true" android:usesCleartextTraffic="false">
    <activity android:name=".AdminActivity" android:exported="true"/>
  </application>
</manifest>"""

A = "{http://schemas.android.com/apk/res/android}"
app = ET.fromstring(manifest).find("application")

for flag in ("debuggable", "usesCleartextTraffic"):
    if app.get(A + flag) == "true":
        print("RISK:", flag, "is true")

for part in app:
    if part.get(A + "exported") == "true":
        print("CHECK: exported", part.tag, part.get(A + "name"))`,
    'Add a rule for android:allowBackup.',
    [['What should debuggable be in a release build?', 'false', 'true', 'Any value', 'A debuggable release lets others inspect the app.'],
     ['Does exported="true" always mean a bug?', 'No, it means you should check why', 'Yes, always', 'It has no effect', 'The launcher activity must be exported.'],
     ['Which standard module reads this XML?', 'xml.etree.ElementTree', 'json', 're only', 'ElementTree parses XML. Use it on files you trust.']],
    [docs('ElementTree', 'library/xml.etree.elementtree.html')])
] });

RESOURCES.push(['Learn Python', [
  ['The Python Tutorial', 'https://docs.python.org/3/tutorial/', 'The official course.'],
  ['Python for Beginners', 'https://www.python.org/about/gettingstarted/', 'Where to start.'],
  ['OWASP Cheat Sheets', 'https://cheatsheetseries.owasp.org/', 'Short defensive guides.']
]]);
})();
