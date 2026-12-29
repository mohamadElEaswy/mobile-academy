STAGES.push({ id: 'cmp', title: 'Compose Multiplatform', goal: 'One UI for many platforms', weeks: '2 weeks', lessons: [
  L('c-shared', 'One UI, many platforms', 30, 'Write a screen once and start it on each platform.',
    ['App() in common', 'Android', 'iOS', 'Desktop', 'Web'],
    [[0, 1, 'Android starts App() inside setContent.'], [0, 2, 'iOS starts it with ComposeUIViewController.'], [0, 3, 'Desktop starts it inside a Window.'], [0, 4, 'Web starts it in a ComposeViewport.']],
    ['Compose Multiplatform is made by JetBrains and builds on Jetpack Compose.', 'Version 1.13.0 (December 2026): Android, iOS and desktop are stable. Web with Wasm is Beta.', 'What you learned in Compose works here: state, layouts, modifiers.', 'Each platform has a small entry point.'],
    `// commonMain
@Composable
fun App() = MaterialTheme { Text("Hello from shared UI") }

// androidApp
setContent { App() }

// iosMain
fun MainViewController() = ComposeUIViewController { App() }

// desktopApp
fun main() = application {
    Window(onCloseRequest = ::exitApplication) { App() }
}

// webApp
@OptIn(ExperimentalComposeUiApi::class)
fun main() { ComposeViewport { App() } }`,
    'Move your counter screen into shared code and run it on two platforms.',
    [['Which targets are stable in Compose Multiplatform 1.13?', 'Android, iOS and desktop', 'Only web', 'None', 'Web with Wasm is still Beta.'],
     ['What starts shared Compose UI on iOS?', 'ComposeUIViewController', 'AndroidManifest', 'WebView', 'It wraps the UI in a UIViewController.'],
     ['Do Compose concepts like state still apply?', 'Yes', 'No, everything is different', 'Only on web', 'It is the same programming model.']],
    [['Create a Compose Multiplatform app', 'https://kotlinlang.org/docs/multiplatform/compose-multiplatform-create-first-app.html'], ['Supported platforms', 'https://kotlinlang.org/docs/multiplatform/supported-platforms.html']]),

  L('c-resources', 'Shared resources and languages', 25, 'Share texts, images and fonts.',
    ['composeResources', 'Res class', 'English', 'Arabic', 'Screen'],
    [[0, 1, 'The build reads the resource folder and generates the Res class.'], [2, 1, 'English texts are in values.'], [3, 1, 'Arabic texts are in values-ar.'], [1, 4, 'The screen picks the text for the device language.']],
    ['Put files in commonMain/composeResources.', 'Use stringResource and painterResource with Res.', 'Add a values-ar folder for Arabic. Arabic reads right to left, so test the layout.', 'Use start and end, not left and right.'],
    `<!-- composeResources/values/strings.xml -->
<resources>
    <string name="hello">Hello</string>
</resources>

<!-- composeResources/values-ar/strings.xml -->
<resources>
    <string name="hello">مرحبا</string>
</resources>

// Kotlin
@Composable
fun Greeting() {
    Text(stringResource(Res.string.hello), Modifier.padding(start = 16.dp))
}`,
    'Add English and Arabic strings and change the device language to check both.',
    [['Where do shared resources go?', 'commonMain/composeResources', 'androidApp only', 'The Xcode build folder', 'The plugin generates Res from there.'],
     ['Which folder holds Arabic strings?', 'values-ar', 'values-arabic-only', 'ar-code', 'The suffix is the language code.'],
     ['Why use start instead of left?', 'It flips correctly for right-to-left languages', 'It is faster', 'Left does not exist', 'start follows the reading direction.']],
    [['Multiplatform resources', 'https://kotlinlang.org/docs/multiplatform/compose-multiplatform-resources.html']]),

  L('c-arch', 'Navigation and ViewModel in shared code', 35, 'Structure a multiplatform app.',
    ['Screen', 'ViewModel', 'Repository', 'Platform code'],
    [[0, 1, 'The shared screen sends events to a shared ViewModel.'], [1, 2, 'The ViewModel asks a shared repository.'], [2, 3, 'Only small platform parts are different.'], [2, 0, 'State comes back to the screen.']],
    ['ViewModel and Navigation have multiplatform versions.', 'Use the same one-way data flow as on Android.', 'Keep platform code behind interfaces.', 'Test shared logic once in commonTest.'],
    `// commonMain
class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count = _count.asStateFlow()
    fun add() = _count.update { it + 1 }
}

// commonTest
class CounterTest {
    @Test
    fun addIncreasesCount() {
        val vm = CounterViewModel()
        vm.add()
        assertEquals(1, vm.count.value)
    }
}`,
    'Add a second screen with navigation and one test in commonTest.',
    [['Where do you test shared logic?', 'commonTest', 'iosApp assets', 'The manifest', 'commonTest runs on the targets.'],
     ['Where should platform differences sit?', 'Behind interfaces or expect/actual', 'Inside every button', 'In strings.xml', 'This keeps shared code clean.'],
     ['Can a ViewModel be shared?', 'Yes', 'No', 'Only for web', 'There is a multiplatform ViewModel.']],
    [['Common ViewModel', 'https://kotlinlang.org/docs/multiplatform/compose-viewmodel.html'], ['Navigation in Compose Multiplatform', 'https://kotlinlang.org/docs/multiplatform/compose-navigation.html']]),

  L('c-native', 'Use native views and ship', 35, 'Mix platform views and release your app.',
    ['Shared UI', 'Native map / camera', 'Android build', 'iOS build', 'Stores'],
    [[0, 1, 'When a platform view is needed, embed it in the shared UI.'], [0, 2, 'Build a signed AAB for Android.'], [0, 3, 'Archive the app in Xcode for iOS.'], [3, 4, 'Upload to App Store Connect and Google Play.']],
    ['AndroidView embeds Android views. UIKitView embeds UIKit views.', 'Test on real devices: keyboard, scrolling, accessibility and back gestures.', 'Each store has its own rules, signing and review.', 'iOS publishing needs a paid Apple Developer account.'],
    `// iosMain
@OptIn(ExperimentalForeignApi::class)
@Composable
fun NativeSwitch() {
    UIKitView(
        factory = { UISwitch() },
        modifier = Modifier.size(width = 60.dp, height = 40.dp)
    )
}`,
    'Embed one native view on one platform and keep the rest shared.',
    [['What embeds a UIKit view in Compose?', 'UIKitView', 'AndroidView', 'LazyColumn', 'AndroidView is the Android one.'],
     ['Why test on a real device?', 'Feel and behaviour differ from emulators', 'Stores require no testing', 'Emulators cannot show text', 'Performance and input differ.'],
     ['What do you need to publish on the App Store?', 'An Apple Developer account', 'A rooted iPhone', 'Only an APK', 'Apple requires membership.']],
    [['UIKit integration', 'https://kotlinlang.org/docs/multiplatform/compose-uikit-integration.html'], ['Publishing multiplatform apps', 'https://kotlinlang.org/docs/multiplatform/multiplatform-publish-apps.html']])
] });
