STAGES.push({ id: 'kmp', title: 'Kotlin Multiplatform (KMP)', goal: 'Share code between Android, iOS and more', weeks: '3 weeks', lessons: [
  L('m-what', 'What KMP is', 20, 'Understand what is shared and what is not.',
    ['Shared Kotlin', 'Android app', 'iOS app', 'Desktop', 'Web'],
    [[0, 1, 'Shared code compiles for Android.'], [0, 2, 'The same code compiles to a native framework for iOS.'], [0, 3, 'It also runs on desktop through the JVM.'], [0, 4, 'And on the web with Kotlin/Wasm or Kotlin/JS.']],
    ['KMP shares code. You choose how much: only logic, or logic and UI.', 'With only logic shared, iOS UI stays in SwiftUI.', 'Compose Multiplatform is the option for sharing the UI too.', 'You still need to know each platform for platform features.'],
    `// commonMain: runs everywhere
class Cart {
    private val prices = mutableListOf<Double>()

    fun add(price: Double) {
        require(price >= 0) { "Price cannot be negative" }
        prices += price
    }

    fun total(): Double = prices.sum()
}`,
    'List five parts of an app you use daily. Mark which parts could be shared and which are platform-specific.',
    [['What does KMP share by itself?', 'Kotlin code, such as business logic', 'Only images', 'The phone hardware', 'UI sharing is added with Compose Multiplatform.'],
     ['Can an iOS app keep SwiftUI and still use KMP?', 'Yes, for shared logic', 'No, never', 'Only on Android', 'Sharing only logic is a common choice.'],
     ['Do you still need platform knowledge?', 'Yes, for platform-specific features', 'No, KMP hides everything', 'Only for web', 'Permissions, sensors and stores differ.']],
    [['Kotlin Multiplatform overview', 'https://kotlinlang.org/docs/multiplatform/get-started.html']]),

  L('m-structure', 'Project structure and source sets', 30, 'Know where each file goes.',
    ['commonMain', 'androidMain', 'iosMain', 'androidApp', 'iosApp'],
    [[0, 1, 'The Android build takes commonMain plus androidMain.'], [0, 2, 'The iOS build takes commonMain plus iosMain.'], [1, 3, 'The androidApp module uses the shared module.'], [2, 4, 'The iosApp Xcode project uses the built framework.']],
    ['A current project has a shared module and separate app modules: androidApp, iosApp, desktopApp, webApp.', 'commonMain cannot use Android or iOS APIs.', 'With Android Gradle Plugin 9, the shared module uses the Android KMP library plugin and the app stays a separate module.', 'Older tutorials show one composeApp module. The idea is the same, the folders differ.'],
    `// shared/build.gradle.kts (short version)
plugins {
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.androidMultiplatformLibrary)
}

kotlin {
    android {
        namespace = "com.example.shared"
        compileSdk = 36
    }
    iosArm64()
    iosSimulatorArm64()

    sourceSets {
        commonMain.dependencies { implementation(libs.kotlinx.coroutines.core) }
        commonTest.dependencies { implementation(kotlin("test")) }
    }
}`,
    'Create a KMP project with the Kotlin Multiplatform plugin in your IDE and find commonMain.',
    [['Where does code for every platform go?', 'commonMain', 'androidMain', 'iosApp', 'commonMain is compiled for all targets.'],
     ['Can commonMain import android.content.Context?', 'No', 'Yes', 'Only in release', 'Android APIs exist only in Android source sets.'],
     ['Which tool builds the iOS app?', 'Xcode', 'Apktool', 'Logcat', 'iosApp is an Xcode project.']],
    [['Project structure', 'https://kotlinlang.org/docs/multiplatform/multiplatform-discover-project.html'], ['Quickstart', 'https://kotlinlang.org/docs/multiplatform/quickstart.html']]),

  L('m-expect', 'expect and actual', 30, 'Call platform features from shared code.',
    ['expect (common)', 'actual Android', 'actual iOS', 'Shared code'],
    [[3, 0, 'Shared code calls the expected function.'], [0, 1, 'On Android, the Android actual runs.'], [0, 2, 'On iOS, the iOS actual runs.'], [2, 3, 'Shared code gets the answer without knowing the platform.']],
    ['expect declares. actual implements for each platform.', 'The compiler fails if a platform misses its actual.', 'An interface plus dependency injection is often simpler for larger features, and easier to test.', 'Look for a library before writing platform code.'],
    `// commonMain
expect fun platformName(): String

fun welcome() = "Running on " + platformName()

// androidMain
actual fun platformName(): String =
    "Android " + android.os.Build.VERSION.RELEASE

// iosMain
import platform.UIKit.UIDevice

actual fun platformName(): String =
    UIDevice.currentDevice.systemName() + " " + UIDevice.currentDevice.systemVersion`,
    'Add an expect function that returns the device language and implement it for both platforms.',
    [['Where is the expect declaration?', 'commonMain', 'androidMain', 'The manifest', 'actual versions live in platform source sets.'],
     ['What if iOS has no actual?', 'The build fails', 'It returns null silently', 'Android code is used', 'Every target needs an implementation.'],
     ['What is a good alternative for bigger features?', 'An interface with platform implementations', 'Copying the whole app', 'Removing iOS', 'Interfaces are easy to replace in tests.']],
    [['Expected and actual declarations', 'https://kotlinlang.org/docs/multiplatform/multiplatform-expect-actual.html']]),

  L('m-libs', 'Networking and storage in KMP', 40, 'Use libraries that work on every platform.',
    ['commonMain', 'Ktor', 'Server', 'Serialization', 'Database'],
    [[0, 1, 'Shared code asks Ktor to make a request.'], [1, 2, 'Ktor uses a native engine on each platform.'], [2, 3, 'The JSON answer becomes Kotlin objects.'], [3, 4, 'You save them with Room or SQLDelight.']],
    ['Ktor: HTTP. kotlinx.serialization: JSON. Coroutines and Flow: async.', 'Room and SQLDelight both support multiplatform databases.', 'Koin is a common dependency injection library.', 'A plain Java library will not work in commonMain.'],
    `@Serializable
data class Todo(val id: Int, val title: String, val completed: Boolean)

class TodoApi(private val client: HttpClient) {
    suspend fun get(id: Int): Todo =
        client.get("https://jsonplaceholder.typicode.com/todos/$id").body()
}

fun createClient() = HttpClient {
    install(ContentNegotiation) { json(Json { ignoreUnknownKeys = true }) }
}`,
    'Fetch one todo in shared code and print its title on Android.',
    [['Which library is common for HTTP in KMP?', 'Ktor', 'Apktool', 'Logcat', 'Ktor has engines for each platform.'],
     ['Can commonMain use any Java library?', 'No, it must support multiplatform', 'Yes, all of them', 'Only old ones', 'Java libraries do not run on iOS.'],
     ['What does kotlinx.serialization do?', 'Converts between objects and formats like JSON', 'Draws buttons', 'Signs the app', 'It generates converters at compile time.']],
    [['Ktor with KMP', 'https://ktor.io/docs/client-create-multiplatform-application.html'], ['klibs.io', 'https://klibs.io/']]),

  L('m-ios', 'Connect shared code to iOS', 35, 'Use Kotlin from Swift.',
    ['Kotlin shared', 'Framework', 'Xcode', 'SwiftUI', 'iPhone'],
    [[0, 1, 'Kotlin/Native compiles shared code into a framework.'], [1, 2, 'Xcode links the framework.'], [2, 3, 'Swift code imports it and calls your classes.'], [3, 4, 'Run on a simulator or an iPhone.']],
    ['iOS builds need a Mac with Xcode.', 'Swift imports the framework by its name, often Shared.', 'Keep the public API small and simple: it is easier to use from Swift.', 'Running on a real iPhone needs code signing with an Apple ID.'],
    `// Swift file in iosApp
import SwiftUI
import Shared

struct ContentView: View {
    let cart = Cart()

    var body: some View {
        Button("Add item") {
            cart.add(price: 10)
            print(cart.total())
        }
    }
}`,
    'Run your project on an iOS simulator and show a value from shared code.',
    [['What does iOS receive from the shared module?', 'A native framework', 'An APK', 'Java bytecode', 'Kotlin/Native builds Apple frameworks.'],
     ['Which language calls the framework in a SwiftUI app?', 'Swift', 'XML', 'Gradle', 'Swift imports it like other frameworks.'],
     ['What do you need to build for iOS?', 'A Mac with Xcode', 'Only Android Studio on Windows', 'A rooted phone', 'Apple tools run on macOS.']],
    [['Integration methods for iOS', 'https://kotlinlang.org/docs/multiplatform/multiplatform-ios-integration-overview.html']])
] });
