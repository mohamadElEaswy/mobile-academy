STAGES.push({ id: 'android', title: 'Android with Jetpack Compose', goal: 'Build real Android apps', weeks: '5 weeks', lessons: [
  L('a-app', 'How an Android app is made', 30, 'Know the main parts of a project.',
    ['Kotlin code', 'Resources', 'Manifest', 'Gradle build', 'APK / AAB'],
    [[0, 3, 'Gradle compiles your Kotlin code.'], [1, 3, 'It adds images, texts and other resources.'], [2, 3, 'The manifest declares what the app contains and which permissions it asks for.'], [3, 4, 'The result is an APK to install, or an AAB to upload to Google Play.']],
    ['AndroidManifest.xml lists activities, services, receivers, providers and permissions.', 'An Activity is a screen entry point. Compose apps often have just one.', 'minSdk is the oldest Android you support. targetSdk is the version you have adapted to.', 'Since 31 August 2026, new apps and updates on Google Play must target API 36 or higher (watches, cars and TV differ).'],
    `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application android:label="My App">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,
    'Open your project and find the manifest, MainActivity, build.gradle.kts and the res folder.',
    [['Where are app permissions declared?', 'AndroidManifest.xml', 'strings.xml', 'MainActivity only', 'The manifest declares permissions.'],
     ['Which file type do you upload to Google Play for a new app?', 'AAB', 'ZIP of the source code', 'EXE', 'New apps are published as Android App Bundles.'],
     ['What is minSdk?', 'The oldest Android version the app installs on', 'The newest Android version', 'The app size limit', 'Phones older than minSdk cannot install it.']],
    [['App fundamentals', 'https://developer.android.com/guide/components/fundamentals'], ['Play target API requirement', 'https://developer.android.com/google/play/requirements/target-sdk']]),

  L('a-lifecycle', 'Activity lifecycle', 25, 'Know when your screen is visible, hidden or destroyed.',
    ['onCreate', 'onStart', 'onResume', 'onPause', 'onStop', 'onDestroy'],
    [[0, 1, 'The activity is created, then becomes visible.'], [1, 2, 'Now the user can interact with it.'], [2, 3, 'Something comes in front: it loses focus.'], [3, 4, 'It is no longer visible.'], [4, 5, 'It may be destroyed. A screen rotation also does this, then creates it again.']],
    ['Android, not your code, calls these functions.', 'Rotating the phone recreates the activity by default.', 'Keep screen data in a ViewModel so rotation does not lose it.', 'The system can kill a background app. Save important data.'],
    `class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Log.d("Life", "onCreate")
        setContent { App() }
    }
    override fun onResume() { super.onResume(); Log.d("Life", "onResume") }
    override fun onStop() { super.onStop(); Log.d("Life", "onStop") }
}`,
    'Log every lifecycle function, then rotate the emulator and read the order in Logcat.',
    [['Which is called first?', 'onCreate', 'onResume', 'onStop', 'onCreate sets up the activity.'],
     ['What happens on rotation by default?', 'The activity is destroyed and created again', 'Nothing', 'The app is uninstalled', 'A configuration change recreates the activity.'],
     ['When can the user interact with the screen?', 'After onResume', 'After onStop', 'After onDestroy', 'Resumed means in the foreground.']],
    [['Activity lifecycle', 'https://developer.android.com/guide/components/activities/activity-lifecycle']]),

  L('a-compose', 'Compose: UI as functions', 35, 'Build a screen from composable functions.',
    ['Screen', 'Column', 'Text', 'Button', 'Modifier'],
    [[0, 1, 'The screen calls a Column, which stacks items vertically.'], [1, 2, 'Inside it, a Text shows words.'], [1, 3, 'Below it, a Button reacts to taps.'], [4, 1, 'A Modifier sets size, padding and behaviour.']],
    ['A @Composable function describes UI. It does not return a view object.', 'Column is vertical, Row is horizontal, Box stacks on top.', 'Modifier order matters: padding before or after background looks different.', 'Use @Preview to see a composable without running the app.'],
    `@Composable
fun Profile(name: String, onFollow: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Text(name, style = MaterialTheme.typography.headlineMedium)
        Button(onClick = onFollow) { Text("Follow") }
    }
}

@Preview(showBackground = true)
@Composable
fun ProfilePreview() = Profile("Nour", onFollow = {})`,
    'Build a business card with a name, a job title and a row of two buttons.',
    [['What does Column do?', 'Places children vertically', 'Places children horizontally', 'Stores data', 'Row is the horizontal one.'],
     ['What marks a function that describes UI?', '@Composable', '@Override', '@Database', 'Only composables can call other composables.'],
     ['Does the order of modifiers matter?', 'Yes, they apply one after another', 'No, never', 'Only on tablets', 'Each modifier wraps the next.']],
    [['Compose tutorial', 'https://developer.android.com/develop/ui/compose/tutorial'], ['Modifiers', 'https://developer.android.com/develop/ui/compose/modifiers']]),

  L('a-state', 'State and recomposition', 35, 'Make the screen react to changes.',
    ['Tap', 'State', 'Recompose', 'Screen'],
    [[0, 1, 'The user taps. The code changes the state value.'], [1, 2, 'Compose notices which functions read that state.'], [2, 3, 'Those functions run again and the screen shows the new value.'], [3, 0, 'The screen waits for the next tap.']],
    ['You do not edit views. You change state and Compose redraws.', 'remember keeps a value across recompositions.', 'rememberSaveable also survives rotation.', 'State hoisting: pass the value down and events up. It makes composables reusable.'],
    `@Composable
fun CounterScreen() {
    var count by rememberSaveable { mutableIntStateOf(0) }
    Counter(count = count, onAdd = { count++ })
}

@Composable
fun Counter(count: Int, onAdd: () -> Unit) {
    Button(onClick = onAdd) { Text("Tapped $count times") }
}`,
    'Build a tip calculator: a text field for the bill and a text showing 15 percent.',
    [['What triggers recomposition?', 'A change to state that the composable reads', 'Touching any pixel', 'A timer every second', 'Compose tracks state reads.'],
     ['Which survives screen rotation?', 'rememberSaveable', 'remember', 'A local variable', 'It saves into the instance state bundle.'],
     ['What is state hoisting?', 'Moving state up to the caller', 'Deleting state', 'Saving state on a server', 'Value goes down, events go up.']],
    [['State in Compose', 'https://developer.android.com/develop/ui/compose/state']]),

  L('a-lists', 'Lists and navigation', 30, 'Show many items and move between screens.',
    ['List screen', 'Tap item', 'NavController', 'Detail screen'],
    [[0, 1, 'LazyColumn builds only the items near the screen.'], [1, 2, 'Tapping an item asks to navigate, with the item id.'], [2, 3, 'The detail screen opens with that id.'], [3, 0, 'Back returns to the list.']],
    ['LazyColumn is for long lists. Column builds everything at once.', 'Give each item a stable key.', 'Navigation Compose keeps a stack of screens. Navigation 3 is the newer Compose-first library.', 'Pass ids between screens, not large objects.'],
    `@Serializable data object Home
@Serializable data class Detail(val id: Int)

@Composable
fun App() {
    val nav = rememberNavController()
    NavHost(nav, startDestination = Home) {
        composable<Home> {
            LazyColumn {
                items((1..100).toList(), key = { it }) { id ->
                    Text("Item $id",
                        Modifier.fillMaxWidth().clickable { nav.navigate(Detail(id)) }.padding(16.dp))
                }
            }
        }
        composable<Detail> { entry ->
            Text("Detail of " + entry.toRoute<Detail>().id)
        }
    }
}`,
    'Make a list of five fruits. Tapping one opens a screen with its name.',
    [['Why use LazyColumn for 1000 items?', 'It builds only what is needed on screen', 'It sorts them', 'It stores them in a database', 'Lazy means on demand.'],
     ['What should you pass to a detail screen?', 'A small id', 'The whole database', 'The activity', 'Load the data from the id.'],
     ['What does the back button do in navigation?', 'Returns to the previous screen in the stack', 'Closes the phone', 'Reloads the app', 'Screens are kept in a back stack.']],
    [['Lists in Compose', 'https://developer.android.com/develop/ui/compose/lists'], ['Navigation', 'https://developer.android.com/guide/navigation']]),

  L('a-arch', 'ViewModel and app architecture', 35, 'Separate the screen from the logic.',
    ['UI', 'ViewModel', 'Repository', 'Network / DB'],
    [[0, 1, 'The UI sends an event: "load users".'], [1, 2, 'The ViewModel asks the repository.'], [2, 3, 'The repository gets data from the network or database.'], [3, 1, 'Data returns to the ViewModel, which updates its state.'], [1, 0, 'The UI observes the state and redraws.']],
    ['The UI shows state and sends events. It does not fetch data.', 'The ViewModel survives rotation and holds screen state.', 'The repository is the single door to data.', 'Data flows one way: events up, state down.'],
    `class UsersViewModel(private val repo: UsersRepository) : ViewModel() {
    private val _state = MutableStateFlow<List<String>>(emptyList())
    val state = _state.asStateFlow()

    fun load() = viewModelScope.launch {
        _state.value = repo.names()
    }
}

@Composable
fun UsersScreen(vm: UsersViewModel) {
    val names by vm.state.collectAsStateWithLifecycle()
    LaunchedEffect(Unit) { vm.load() }
    LazyColumn { items(names) { Text(it) } }
}`,
    'Move your counter into a ViewModel and confirm it survives rotation.',
    [['Where should screen logic live?', 'In the ViewModel', 'Inside Text()', 'In the manifest', 'It keeps the UI simple and testable.'],
     ['What is a repository?', 'The layer that provides data', 'A screen', 'An icon set', 'It hides where data comes from.'],
     ['Which direction do events travel?', 'From UI up to the ViewModel', 'From database to user', 'They do not travel', 'State goes down, events go up.']],
    [['Guide to app architecture', 'https://developer.android.com/topic/architecture'], ['ViewModel', 'https://developer.android.com/topic/libraries/architecture/viewmodel']]),

  L('a-data', 'Network and local storage', 40, 'Load data from a server and keep it offline.',
    ['Server', 'HTTP client', 'Room database', 'UI'],
    [[1, 0, 'The client sends an HTTPS request.'], [0, 1, 'The server answers with JSON.'], [1, 2, 'The app saves the data in the local database.'], [2, 3, 'The UI reads from the database, so it works offline.']],
    ['Retrofit and Ktor are common HTTP clients. Ktor also works in KMP.', 'kotlinx.serialization turns JSON into data classes.', 'Room is for structured data. DataStore is for small settings.', 'Add the INTERNET permission for network access.'],
    `@Entity
data class Note(@PrimaryKey(autoGenerate = true) val id: Long = 0, val text: String)

@Dao
interface NoteDao {
    @Query("SELECT * FROM Note ORDER BY id DESC")
    fun all(): Flow<List<Note>>

    @Insert
    suspend fun add(note: Note)
}

@Database(entities = [Note::class], version = 1)
abstract class AppDb : RoomDatabase() {
    abstract fun notes(): NoteDao
}`,
    'Build a notes app: add a note, save it with Room, and see it after restarting the app.',
    [['Which is for structured local data?', 'Room', 'Logcat', 'Modifier', 'Room is a layer over SQLite.'],
     ['Which fits a dark-mode setting?', 'DataStore', 'A new server', 'The manifest', 'DataStore stores small preferences.'],
     ['Why show data from the database?', 'The app works without a connection', 'It removes the need for code', 'It hides the app', 'This is called offline-first.']],
    [['Room', 'https://developer.android.com/training/data-storage/room'], ['DataStore', 'https://developer.android.com/topic/libraries/architecture/datastore']]),

  L('a-test', 'Testing and release', 30, 'Check your app and prepare it for users.',
    ['Unit test', 'UI test', 'Release build', 'Sign', 'Play Console'],
    [[0, 1, 'Fast unit tests check logic. UI tests check screens.'], [1, 2, 'When tests pass, make a release build.'], [2, 3, 'Sign it with your private key.'], [3, 4, 'Upload the signed bundle and test with real users first.']],
    ['Unit tests run on your computer. UI tests run on a device or emulator.', 'Release builds should enable code shrinking with R8.', 'Never put your signing key or passwords in Git.', 'Use internal or closed testing before production.'],
    `// Unit test (src/test)
class PriceTest {
    @Test
    fun addsTax() {
        assertEquals(115.0, withTax(100.0), 0.001)
    }
}

fun withTax(price: Double) = price * 1.15

// Terminal
// ./gradlew test            unit tests
// ./gradlew bundleRelease   release AAB`,
    'Write two unit tests for your tip calculator logic.',
    [['Which test is fastest?', 'Unit test', 'UI test on a phone', 'Manual testing', 'Unit tests need no device.'],
     ['Where should the signing key password be kept?', 'Outside the repository, as a secret', 'In a public Git repo', 'Inside strings.xml', 'Anyone with the key and password can sign as you.'],
     ['What does R8 do in release builds?', 'Shrinks and obfuscates code', 'Draws the UI', 'Hosts the server', 'It also removes unused code.']],
    [['Test your app', 'https://developer.android.com/training/testing'], ['Publish your app', 'https://developer.android.com/studio/publish']])
] });
