// Shared helpers. Each content file adds one stage.
// Lesson:  L(id, title, minutes, goal, nodes, steps, points, code, task, quiz, resources)
// Step:    [fromBox, toBox, caption]
// Quiz:    [question, CORRECT answer, wrong, wrong, reason]
window.STAGES = [];
window.L = (id, title, mins, goal, nodes, steps, points, code, task, quiz, res) =>
  ({ id, title, mins, goal, anim: { nodes, steps }, points, code, task, quiz, res });

window.RESOURCES = [
  ['Learn Kotlin', [
    ['Kotlin documentation', 'https://kotlinlang.org/docs/home.html', 'The official reference.'],
    ['Tour of Kotlin', 'https://kotlinlang.org/docs/kotlin-tour-welcome.html', 'Short and runs in the browser.'],
    ['Kotlin Playground', 'https://play.kotlinlang.org/', 'Run code with nothing installed.'],
    ['Kotlin Koans', 'https://play.kotlinlang.org/koans', 'Small exercises with checks.']
  ]],
  ['Learn Android', [
    ['Android Basics with Compose', 'https://developer.android.com/courses/android-basics-compose/course', 'Google\'s free beginner course.'],
    ['Android developer guides', 'https://developer.android.com/guide', 'The official guides.'],
    ['Android Studio download', 'https://developer.android.com/studio', 'The IDE.'],
    ['Now in Android sample', 'https://github.com/android/nowinandroid', 'A real app to read.']
  ]],
  ['Learn KMP and Compose Multiplatform', [
    ['Kotlin Multiplatform quickstart', 'https://kotlinlang.org/docs/multiplatform/quickstart.html', 'Start here.'],
    ['Compose Multiplatform versions', 'https://kotlinlang.org/docs/multiplatform/compose-compatibility-and-versioning.html', 'Check before upgrading.'],
    ['Supported platforms', 'https://kotlinlang.org/docs/multiplatform/supported-platforms.html', 'What is stable or beta.'],
    ['Compose Multiplatform samples', 'https://github.com/JetBrains/compose-multiplatform', 'Source and examples.'],
    ['klibs.io', 'https://klibs.io/', 'Find multiplatform libraries.']
  ]],
  ['Learn mobile security', [
    ['OWASP Mobile Application Security', 'https://mas.owasp.org/', 'Home of MASVS, MASWE and MASTG.'],
    ['OWASP Mobile Top 10', 'https://owasp.org/www-project-mobile-top-10/', 'The ten main risks.'],
    ['Android security guidelines', 'https://developer.android.com/privacy-and-security/security-tips', 'How to build safely.'],
    ['Apple Platform Security', 'https://support.apple.com/guide/security/welcome/web', 'How iOS protects data.'],
    ['PortSwigger Web Security Academy', 'https://portswigger.net/web-security', 'Free labs for the server side.']
  ]],
  ['Practice apps and tools', [
    ['OWASP MAS Crackmes', 'https://mas.owasp.org/crackmes/', 'Apps made to be broken.'],
    ['OWASP reference apps', 'https://mas.owasp.org/MASTG/apps/', 'Vulnerable apps for practice.'],
    ['InsecureBankv2', 'https://github.com/dineshshetty/Android-InsecureBankv2', 'Older vulnerable bank app.'],
    ['jadx', 'https://github.com/skylot/jadx', 'Read APK code.'],
    ['Apktool', 'https://apktool.org/', 'Decode APK resources.'],
    ['Frida', 'https://frida.re/docs/android/', 'Watch and change a running app.'],
    ['MobSF', 'https://github.com/MobSF/Mobile-Security-Framework-MobSF', 'Automatic first scan.'],
    ['Burp Suite Community', 'https://portswigger.net/burp/communitydownload', 'See app network traffic.']
  ]]
];

STAGES.push({ id: 'start', title: 'Start here', goal: 'Set up your tools', weeks: '2 days', lessons: [
  L('setup', 'Install your tools', 30, 'Get one app running on an emulator.',
    ['Android Studio', 'Android SDK', 'Emulator', 'Your app'],
    [[0, 1, 'Android Studio downloads the SDK: the libraries and tools for Android.'], [1, 2, 'The SDK creates an emulator: a virtual phone on your computer.'], [0, 3, 'You create a project with the Empty Activity template.'], [3, 2, 'Press Run. The app is built and installed on the virtual phone.']],
    ['Android Studio is the editor. It includes a JDK, so you do not install Java yourself.', 'The SDK Manager installs Android versions. The Device Manager creates emulators.', 'A real phone also works: enable Developer options, then USB debugging.', 'To build the iOS part later you need a Mac with Xcode.'],
    `# Check that your computer sees the phone or emulator
adb devices

# Build and install from the project folder (macOS or Linux)
./gradlew installDebug`,
    'Install Android Studio, create an Empty Activity project, change the greeting to your name and run it.',
    [['What is an emulator?', 'A virtual phone that runs on your computer', 'A code editor', 'A tool that uploads apps to Google Play', 'The emulator lets you run and test apps without a real phone.'],
     ['Which computer can build and run an iOS app with Xcode?', 'A Mac', 'Windows', 'Linux', 'Xcode runs only on macOS.'],
     ['What does "adb devices" do?', 'Lists connected phones and emulators', 'Deletes an app', 'Creates a new project', 'adb is the Android Debug Bridge.']],
    [['Install Android Studio', 'https://developer.android.com/studio/install'], ['Run on a real device', 'https://developer.android.com/studio/run/device']])
] });
