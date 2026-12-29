STAGES.push({ id: 'sec', title: 'Mobile app security', goal: 'Find weaknesses and fix them', weeks: '6 weeks', lessons: [
  L('s-rules', 'Rules and mindset', 20, 'Test legally and think like a defender.',
    ['Permission', 'Scope', 'Test', 'Report', 'Fix'],
    [[0, 1, 'First get written permission, and agree what may be tested.'], [1, 2, 'Test only inside that scope.'], [2, 3, 'Write down what you found and how to repeat it.'], [3, 4, 'The owner fixes it. You check the fix.']],
    ['Testing apps or servers without permission can be a crime.', 'Practice on your own apps and on apps made for practice.', 'Assume the attacker controls the phone and can read your app.', 'So the server must check every important decision.'],
    `Practice checklist
[ ] It is my app, a practice app, or I have written permission
[ ] I use a test emulator, not my main phone
[ ] I use fake data and test accounts
[ ] I know which servers are out of scope`,
    'Download one OWASP crackme and set up an emulator that you use only for security practice.',
    [['Which app may you test freely?', 'A practice app made for it, or your own', 'Any app on the store', 'A bank app you use', 'You need permission for anything else.'],
     ['Where must important checks happen?', 'On the server', 'Only in the app', 'In the app icon', 'The app can be modified by its holder.'],
     ['What is "scope"?', 'What you are allowed to test', 'The screen size', 'A Kotlin keyword only', 'Stay inside what was agreed.']],
    [['OWASP crackmes', 'https://mas.owasp.org/crackmes/'], ['OWASP reference apps', 'https://mas.owasp.org/MASTG/apps/']]),

  L('s-owasp', 'The OWASP map', 30, 'Use the standard names for risks and tests.',
    ['MASVS', 'MASWE', 'MASTG', 'Your report'],
    [[0, 1, 'MASVS says what a secure app must do.'], [1, 2, 'MASWE lists the weaknesses that break those requirements.'], [2, 3, 'MASTG explains how to test for them.'], [3, 0, 'Your report links each finding back to a requirement.']],
    ['MASVS groups: STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY.', 'MASWE is the weakness list. MASTG is the testing guide.', 'Mobile Top 10 (2024): credentials, supply chain, authentication and authorization, input and output validation, communication, privacy, binary protections, misconfiguration, data storage, cryptography.', 'Use the Top 10 to learn the risks and MASVS to check an app.'],
    `Mobile Top 10 (2024)
M1  Improper Credential Usage
M2  Inadequate Supply Chain Security
M3  Insecure Authentication/Authorization
M4  Insufficient Input/Output Validation
M5  Insecure Communication
M6  Inadequate Privacy Controls
M7  Insufficient Binary Protections
M8  Security Misconfiguration
M9  Insecure Data Storage
M10 Insufficient Cryptography`,
    'Pick an app idea and write one risk for each of five MASVS groups.',
    [['What is MASVS?', 'A list of security requirements for mobile apps', 'A code editor', 'An Android version', 'It is the verification standard.'],
     ['Which document explains how to test?', 'MASTG', 'The manifest', 'Gradle', 'MASTG is the testing guide.'],
     ['A token saved in a plain file is mainly which risk?', 'Insecure data storage', 'Binary protections', 'Supply chain', 'This is M9 in the 2024 list.']],
    [['MASVS', 'https://mas.owasp.org/MASVS/'], ['MASTG', 'https://mas.owasp.org/MASTG/'], ['Mobile Top 10', 'https://owasp.org/www-project-mobile-top-10/']]),

  L('s-static', 'Look inside an APK', 40, 'Read an app without running it.',
    ['APK', 'Unpack', 'Manifest', 'Code', 'Findings'],
    [[0, 1, 'An APK is a ZIP file with code, resources and a manifest.'], [1, 2, 'Apktool decodes the manifest and resources.'], [1, 3, 'jadx turns the compiled code back into readable Java.'], [3, 4, 'Search for keys, URLs, weak settings and risky calls.']],
    ['This is static analysis: the app does not run.', 'Anything inside the APK can be read, including hidden API keys.', 'Check: debuggable, allowBackup, cleartext traffic, exported components.', 'MobSF gives a fast first report. Confirm every result yourself.'],
    `# Use your own app or a practice APK
jadx -d out_code app.apk        # readable code
apktool d app.apk -o out_res    # manifest and resources

grep -rniE "api[_-]?key|secret|password" out_code out_res
grep -n "exported\\|debuggable\\|usesCleartextTraffic" out_res/AndroidManifest.xml

# Who signed it?
apksigner verify --print-certs app.apk`,
    'Build your own app, put a fake key in the code, then find it with jadx.',
    [['What is static analysis?', 'Studying the app without running it', 'Testing only on a moving phone', 'Deleting the app', 'You read files and code.'],
     ['Is a secret API key safe inside an APK?', 'No, it can be extracted', 'Yes, always', 'Yes, if the variable name is long', 'Keep real secrets on your server.'],
     ['Which tool shows readable code from an APK?', 'jadx', 'Figma', 'adb devices', 'jadx is a decompiler.']],
    [['jadx', 'https://github.com/skylot/jadx'], ['Apktool', 'https://apktool.org/'], ['MobSF', 'https://github.com/MobSF/Mobile-Security-Framework-MobSF']]),

  L('s-storage', 'Secure storage and cryptography', 40, 'Protect data saved on the phone.',
    ['Keystore key', 'Secret data', 'AES-GCM', 'Encrypted file', 'Attacker'],
    [[1, 2, 'Your secret goes into an AES-GCM cipher.'], [0, 2, 'The key lives in the Android Keystore. The app can use it but not export it.'], [2, 3, 'Only encrypted bytes and the random IV are saved.'], [4, 3, 'An attacker who copies the file cannot read it without the key.']],
    ['Best protection: do not store what you do not need.', 'Never log passwords or tokens. Never write them to shared storage.', 'The Jetpack security-crypto library (EncryptedSharedPreferences) is deprecated. Use the Keystore directly, or DataStore with a well-known crypto library such as Tink.', 'Never invent your own encryption.'],
    `private fun newKey(): SecretKey {
    val gen = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
    gen.init(
        KeyGenParameterSpec.Builder("token_key",
            KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .build()
    )
    return gen.generateKey()   // create once, then load it from the Keystore
}

fun encrypt(key: SecretKey, data: ByteArray): Pair<ByteArray, ByteArray> {
    val cipher = Cipher.getInstance("AES/GCM/NoPadding")
    cipher.init(Cipher.ENCRYPT_MODE, key)
    return cipher.iv to cipher.doFinal(data)
}`,
    'On a debug build of your app, run "adb shell run-as your.package ls -R" and check no secret is stored in plain text.',
    [['What does the Android Keystore do?', 'Keeps keys so the app can use them without exporting them', 'Stores app screenshots', 'Publishes apps', 'Keys can be backed by hardware.'],
     ['Is EncryptedSharedPreferences recommended for new code?', 'No, the library is deprecated', 'Yes, it is the newest', 'Only for images', 'security-crypto was deprecated in 1.1.0.'],
     ['Is Base64 encryption?', 'No, anyone can decode it', 'Yes', 'Only on iOS', 'It is only a text format.']],
    [['Android Keystore', 'https://developer.android.com/privacy-and-security/keystore'], ['Cryptography', 'https://developer.android.com/privacy-and-security/cryptography']]),

  L('s-network', 'Secure network traffic', 40, 'Stop others reading or changing your data.',
    ['App', 'TLS tunnel', 'Attacker on Wi-Fi', 'Server'],
    [[0, 1, 'The app opens an HTTPS connection.'], [1, 3, 'TLS checks the server certificate and encrypts the data.'], [2, 1, 'Someone on the same Wi-Fi sees only encrypted bytes.'], [3, 0, 'The answer returns through the same protected tunnel.']],
    ['Use HTTPS only. Apps targeting API 28 or higher block cleartext HTTP by default.', 'Never accept all certificates or skip hostname checks.', 'Pinning accepts only known keys. Keep a backup pin, or updates can lock users out.', 'Apps targeting API 24 or higher do not trust user-added certificates by default. To inspect your own debug build with a proxy, use debug-overrides.'],
    `<!-- res/xml/network_security_config.xml -->
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />

    <!-- Applies only to debuggable builds: lets your proxy work -->
    <debug-overrides>
        <trust-anchors>
            <certificates src="user" />
        </trust-anchors>
    </debug-overrides>
</network-security-config>

<!-- AndroidManifest.xml -->
<application android:networkSecurityConfig="@xml/network_security_config" />`,
    'Proxy your own debug app through Burp Suite on an emulator and read one request.',
    [['What protects data on public Wi-Fi?', 'TLS (HTTPS) with certificate checks', 'A longer app name', 'Dark mode', 'TLS encrypts and verifies the server.'],
     ['Is it safe to trust every certificate to fix an error?', 'No, it allows interception', 'Yes', 'Yes, in production only', 'This is a serious and common bug.'],
     ['Why keep a backup pin?', 'So a key change does not break the app', 'To make pinning slower', 'To store passwords', 'Without it, rotation can cut off users.']],
    [['Network security configuration', 'https://developer.android.com/privacy-and-security/security-config'], ['Burp Suite Community', 'https://portswigger.net/burp/communitydownload']]),

  L('s-platform', 'Components, intents, links and WebView', 40, 'Close the doors other apps can use.',
    ['Other app', 'Intent', 'Exported activity', 'WebView', 'Your data'],
    [[0, 1, 'Another app sends an intent.'], [1, 2, 'An exported component accepts it.'], [2, 3, 'Unchecked input is passed to a WebView.'], [3, 4, 'A hostile page may now reach your data.']],
    ['Set android:exported="false" unless other apps must use it.', 'Treat everything in an intent or deep link as untrusted input.', 'Use verified App Links for your own web domain.', 'In WebView, load only trusted pages and be very careful with addJavascriptInterface.'],
    `<activity
    android:name=".AdminActivity"
    android:exported="false" />

// Check input from a deep link
val url = intent.data
val safe = url?.scheme == "https" && url.host == "example.com"
if (safe) webView.loadUrl(url.toString())

# Try your own app from the terminal
adb shell am start -a android.intent.action.VIEW -d "https://example.com/item/1" your.package`,
    'List every exported component in your app and explain why each must be exported.',
    [['What does exported="true" mean?', 'Other apps can start the component', 'The app is published', 'The file is backed up', 'Limit it to what is needed.'],
     ['How should deep link data be treated?', 'As untrusted input', 'As always safe', 'As a password', 'Anyone can craft a link.'],
     ['What is risky in a WebView?', 'A JavaScript bridge open to untrusted pages', 'Showing your own static text', 'Using HTTPS', 'The page could call app functions.']],
    [['Android security best practices', 'https://developer.android.com/privacy-and-security/security-tips'], ['App Links', 'https://developer.android.com/training/app-links']]),

  L('s-auth', 'Login, tokens and biometrics', 35, 'Prove who the user is, and what they may do.',
    ['User', 'App', 'Auth server', 'API', 'Data'],
    [[0, 1, 'The user signs in.'], [1, 2, 'The server checks the credentials and returns tokens.'], [1, 3, 'The app sends the access token with each request.'], [3, 4, 'The API checks the token and checks that this user may see this data.']],
    ['Authentication: who you are. Authorization: what you may do.', 'Changing an id in a request must not show another user\'s data. The server enforces this.', 'Use short-lived access tokens. Protect refresh tokens with the Keystore.', 'Biometric checks are stronger when they unlock a Keystore key, not just a true/false value.'],
    `// Weak: the decision is only in the app and can be patched
if (user.isAdmin) showAdminData()

// Strong: the server decides
// GET /orders/1042
// Server: is the token valid?
//         does order 1042 belong to this user?
//         if not -> 403 or 404`,
    'For your app, write down each API call and the check the server must do.',
    [['What is authorization?', 'Deciding what a user may do', 'Proving identity', 'Encrypting images', 'Identity is authentication.'],
     ['A user changes /orders/1 to /orders/2 and sees another order. What failed?', 'Server-side authorization', 'The screen theme', 'Code shrinking', 'This is called IDOR or broken object level authorization.'],
     ['What makes a biometric check stronger?', 'Tying it to a Keystore key', 'A bigger fingerprint icon', 'Storing the fingerprint image yourself', 'Use BiometricPrompt with a CryptoObject.']],
    [['Biometric authentication', 'https://developer.android.com/identity/sign-in/biometric-auth'], ['Web Security Academy: access control', 'https://portswigger.net/web-security/access-control']]),

  L('s-dynamic', 'Watch a running app', 45, 'Observe and change behaviour on a test device.',
    ['Your laptop', 'adb', 'Test emulator', 'Frida', 'App process'],
    [[0, 1, 'adb connects your laptop to the emulator.'], [1, 2, 'You read logs and files and start components.'], [0, 3, 'Frida injects a script into the app.'], [3, 4, 'The script shows or changes what a function returns.']],
    ['This is dynamic analysis: the app is running.', 'frida-server needs root. Use an emulator image without Google Play, which allows adb root.', 'The frida-server version on the device must match the Frida on your computer.', 'Read logs: apps often leak data there.'],
    `adb logcat --pid=$(adb shell pidof -s your.package)

# hook.js, for your own practice app
Java.perform(function () {
  var Check = Java.use("com.example.practice.RootCheck");
  Check.isRooted.implementation = function () {
    console.log("isRooted() was called");
    return false;
  };
});

# Run it
frida -U -f com.example.practice -l hook.js`,
    'Make a practice app with a function that returns false, and use Frida to make it return true.',
    [['What is dynamic analysis?', 'Studying an app while it runs', 'Reading only the source', 'Drawing a diagram', 'You observe behaviour.'],
     ['What can Frida do?', 'Hook functions in a running app', 'Publish to the store', 'Design screens', 'It is an instrumentation toolkit.'],
     ['What does this prove about checks inside the app?', 'They can be bypassed by someone who controls the device', 'They are unbreakable', 'They replace server checks', 'Client checks only raise the effort.']],
    [['Frida on Android', 'https://frida.re/docs/android/'], ['adb', 'https://developer.android.com/tools/adb']]),

  L('s-resilience', 'Reverse engineering and protections', 30, 'Make attacks harder, and know the limits.',
    ['Your code', 'R8', 'APK', 'Play Integrity', 'Server'],
    [[0, 1, 'R8 shrinks the code and renames classes.'], [1, 2, 'The APK is harder to read, but still readable.'], [2, 3, 'The app asks Play Integrity for a signed verdict.'], [3, 4, 'Your server verifies the verdict and decides.']],
    ['Obfuscation slows an attacker. It does not protect secrets.', 'Root and tamper checks can be bypassed.', 'Verify integrity verdicts on the server, never only in the app.', 'Fix real weaknesses first. Add resilience after.'],
    `// androidApp/build.gradle.kts
android {
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
}`,
    'Decompile your debug and release APKs with jadx and compare the class names.',
    [['What does obfuscation give you?', 'It makes reading code harder', 'Perfect secrecy', 'Encrypted servers', 'It is a delay, not a lock.'],
     ['Where should a Play Integrity verdict be checked?', 'On your server', 'Only in the app', 'In the app icon', 'App code can be patched.'],
     ['Which comes first?', 'Fixing real weaknesses', 'Adding more root checks', 'Renaming the app', 'Resilience is an extra layer.']],
    [['Shrink and obfuscate', 'https://developer.android.com/build/shrink-code'], ['Play Integrity API', 'https://developer.android.com/google/play/integrity']]),

  L('s-ios', 'iOS security basics', 30, 'Know how iOS protects apps and data.',
    ['App sandbox', 'Keychain', 'ATS', 'Server'],
    [[0, 1, 'The app keeps secrets in the Keychain.'], [0, 2, 'Network calls pass through App Transport Security.'], [2, 3, 'ATS requires secure HTTPS connections by default.'], [1, 0, 'Each app is isolated in its own sandbox.']],
    ['Store secrets in the Keychain, not in UserDefaults.', 'Do not disable App Transport Security to hide an error.', 'Apps must be code signed.', 'Shared KMP code follows the same rules: use platform secure storage through expect/actual or an interface.'],
    `// Info.plist: the setting to AVOID
// NSAppTransportSecurity > NSAllowsArbitraryLoads = YES

// commonMain: one contract
interface SecureStore {
    fun save(key: String, value: String)
    fun read(key: String): String?
}
// androidMain -> implement with Android Keystore
// iosMain     -> implement with iOS Keychain`,
    'Find where your KMP app would store a token on each platform.',
    [['Where do secrets belong on iOS?', 'Keychain', 'UserDefaults', 'A public file', 'Keychain is made for secrets.'],
     ['What does ATS require by default?', 'Secure HTTPS connections', 'A root phone', 'A blue icon', 'It blocks insecure connections.'],
     ['What is the app sandbox?', 'Isolation between apps', 'A game mode', 'A test server', 'Apps cannot freely read each other.']],
    [['Apple Platform Security', 'https://support.apple.com/guide/security/welcome/web'], ['Keychain services', 'https://developer.apple.com/documentation/security/keychain-services']]),

  L('s-supply', 'Dependencies and privacy', 30, 'Control the code and data you bring in.',
    ['Your app', 'Library', 'Its libraries', 'User data', 'Third party'],
    [[0, 1, 'You add one library.'], [1, 2, 'It brings more libraries with it.'], [3, 1, 'Each one runs with your app\'s permissions.'], [1, 4, 'Some may send data to other companies.']],
    ['Every dependency is code you ship and are responsible for.', 'Pin versions, update them, and remove unused ones.', 'Ask for the fewest permissions possible.', 'Your privacy policy and store data forms must match what the app really does.'],
    `# See everything your app really includes
./gradlew :androidApp:dependencies --configuration releaseRuntimeClasspath

# Check versions for known problems at https://osv.dev
# Keep versions in one place: gradle/libs.versions.toml`,
    'Print your dependency list and write why you need each direct dependency.',
    [['Do libraries get your app permissions?', 'Yes', 'No', 'Only on iOS', 'They run inside your app.'],
     ['What is a transitive dependency?', 'A library pulled in by another library', 'A deleted file', 'A test account', 'You did not add it directly.'],
     ['Best permission strategy?', 'Ask only for what you need', 'Ask for everything at start', 'Hide permissions', 'Less access means less risk.']],
    [['Permissions best practices', 'https://developer.android.com/training/permissions/requesting'], ['OSV vulnerability database', 'https://osv.dev/']])
] });
