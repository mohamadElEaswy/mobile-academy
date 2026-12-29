STAGES.push({ id: 'project', title: 'Final project', goal: 'Build one app and audit it', weeks: '3 weeks', lessons: [
  L('p-build', 'Build a secure notes app', 60, 'Use everything you learned in one app.',
    ['Plan', 'Shared logic', 'Shared UI', 'Secure storage', 'Release'],
    [[0, 1, 'Plan the screens, then write shared models and logic with tests.'], [1, 2, 'Build the screens with Compose Multiplatform.'], [2, 3, 'Encrypt sensitive notes with a platform key.'], [3, 4, 'Make a release build and try it on a real device.']],
    ['Screens: list, editor, settings, lock.', 'Data: Room or SQLDelight. Secrets: Keystore and Keychain.', 'Languages: English and Arabic.', 'Put it on GitHub with a clear README. This is your portfolio.'],
    `notes-app/
  shared/       models, repository, ViewModels, Compose UI, tests
  androidApp/   entry point, Keystore implementation
  iosApp/       entry point
  README.md     what it does, screenshots, how to run`,
    'Finish the app. Make sure a friend can build it using only your README.',
    [['Where should note logic live?', 'In the shared module', 'Copied into each app', 'In the README', 'Write once, test once.'],
     ['Where do you keep the encryption key on Android?', 'Android Keystore', 'In source code', 'In strings.xml', 'Keys in code can be extracted.'],
     ['Why write a README?', 'So others can understand and run the project', 'It encrypts the app', 'The compiler requires it', 'It also shows your work.']],
    [['Compose Multiplatform samples', 'https://github.com/JetBrains/compose-multiplatform'], ['Now in Android', 'https://github.com/android/nowinandroid']]),

  L('p-audit', 'Audit your app and report', 60, 'Test your own app and write a clear report.',
    ['Scope', 'Static', 'Dynamic', 'Report', 'Fix and retest'],
    [[0, 1, 'Set the scope: your app, its debug and release builds.'], [1, 2, 'Read the APK, then watch it run.'], [2, 3, 'Write each finding with proof.'], [3, 4, 'Fix, then test again to confirm.']],
    ['One finding, one section.', 'Include: title, risk, steps to repeat, proof, fix, MASVS group.', 'Use plain language: the reader may not be a security expert.', 'Say what you did not test.'],
    `Finding: Auth token written to logs
Severity: High
MASVS: STORAGE
Steps:
  1. Run the app and sign in with a test account
  2. adb logcat | grep -i token
Proof: the full token appears (value hidden in this report)
Fix: remove the log line, never log request headers
Retest: token no longer appears`,
    'Audit your notes app and publish a short report with at least three checks and their results.',
    [['What makes a finding useful?', 'Clear steps to repeat it and a fix', 'Only a scary title', 'A very long story', 'The developer must be able to act.'],
     ['Should you paste real tokens in a report?', 'No, hide them', 'Yes, in full', 'Yes, on social media', 'Reports get shared.'],
     ['After a fix, what next?', 'Retest it', 'Delete the report', 'Nothing', 'Confirm the problem is gone.']],
    [['MASTG tests', 'https://mas.owasp.org/MASTG/tests/']])
] });
