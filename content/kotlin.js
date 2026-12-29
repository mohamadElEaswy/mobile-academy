STAGES.push({ id: 'kotlin', title: 'Kotlin', goal: 'The language for everything that follows', weeks: '3 weeks', lessons: [
  L('k-values', 'Values and types', 20, 'Store data with val and var.',
    ['val name', 'var score', 'New value', 'Compiler'],
    [[2, 1, 'A var can get a new value.'], [2, 0, 'A val cannot. It is set once.'], [0, 3, 'The compiler stops you with an error before the app runs.'], [1, 3, 'The compiler also checks types: a number stays a number.']],
    ['val is read-only. var can change. Use val unless you must change it.', 'Kotlin guesses the type: val age = 20 is an Int.', 'Text templates put values inside a string with $.', 'Common types: Int, Long, Double, Boolean, String.'],
    `fun main() {
    val name = "Sara"
    var score = 10
    score = score + 5
    println("$name has $score points")   // Sara has 15 points
}`,
    'In Kotlin Playground, store your name and birth year, then print your age.',
    [['Which keyword makes a value you cannot reassign?', 'val', 'var', 'let', 'val is assigned once.'],
     ['What type is: val x = 3.5', 'Double', 'Int', 'String', 'A decimal number is a Double by default.'],
     ['What does "Hi $name" do?', 'Puts the value of name into the text', 'Prints the text $name', 'Causes an error', 'This is a string template.']],
    [['Basic types', 'https://kotlinlang.org/docs/basic-types.html'], ['Tour: Hello world', 'https://kotlinlang.org/docs/kotlin-tour-hello-world.html']]),

  L('k-null', 'Null safety', 25, 'Handle missing values without crashing.',
    ['String?', 'Check ?.', 'Default ?:', 'Result'],
    [[0, 1, 'A String? may hold text or null.'], [1, 3, 'If it has text, ?. reads it.'], [1, 2, 'If it is null, ?. gives null.'], [2, 3, '?: supplies a default value instead.']],
    ['String cannot be null. String? can.', '?. calls only when the value is not null.', '?: gives a fallback value.', '!! says "trust me, not null" and crashes if wrong. Avoid it.'],
    `fun main() {
    val nickname: String? = null
    val length = nickname?.length ?: 0
    println(length)                  // 0

    if (nickname != null) {
        println(nickname.uppercase())  // safe here
    }
}`,
    'Write a function that takes String? and returns the text, or "Guest" when it is null.',
    [['What does a?.length return when a is null?', 'null', '0', 'It crashes', 'The safe call returns null.'],
     ['What is ?: used for?', 'A fallback value when the left side is null', 'Comparing two values', 'Declaring a class', 'It is called the Elvis operator.'],
     ['What happens with !! on a null value?', 'The app throws an exception', 'It returns an empty string', 'Nothing', '!! throws NullPointerException on null.']],
    [['Null safety', 'https://kotlinlang.org/docs/null-safety.html']]),

  L('k-functions', 'Functions and lambdas', 25, 'Reuse code and pass behaviour around.',
    ['Input list', 'filter', 'map', 'Output'],
    [[0, 1, 'filter receives each number and a rule: keep even ones.'], [1, 2, 'Only 2 and 4 continue to map.'], [2, 3, 'map changes each item: multiply by 10.'], [2, 3, 'The result is a new list: 20, 40. The input did not change.']],
    ['fun defines a function. Parameters have types.', 'A lambda is a small function written inside { }.', 'When a lambda has one parameter, its name is it.', 'If the last argument is a lambda, write it outside the parentheses. Compose uses this everywhere.'],
    `fun greet(name: String, greeting: String = "Hello") = "$greeting, $name"

fun main() {
    println(greet("Omar"))
    println(greet("Omar", greeting = "Hi"))

    val result = listOf(1, 2, 3, 4)
        .filter { it % 2 == 0 }
        .map { it * 10 }
    println(result)   // [20, 40]
}`,
    'From a list of names, keep the ones longer than 3 letters and print them in capitals.',
    [['What does filter do?', 'Keeps the items that match a rule', 'Changes every item', 'Sorts the list', 'filter selects; map transforms.'],
     ['In { it * 2 }, what is "it"?', 'The single parameter of the lambda', 'A global variable', 'The list', 'Kotlin names a single parameter it.'],
     ['Why can greet("Omar") skip greeting?', 'greeting has a default value', 'Parameters are always optional', 'It is private', 'Default arguments can be left out.']],
    [['Functions', 'https://kotlinlang.org/docs/functions.html'], ['Lambdas', 'https://kotlinlang.org/docs/lambdas.html']]),

  L('k-classes', 'Classes, data and sealed types', 30, 'Model the things in your app.',
    ['UiState', 'Loading', 'Success', 'Error', 'when'],
    [[0, 1, 'A screen is first Loading.'], [0, 2, 'Data arrives: the state is Success.'], [0, 3, 'Or something fails: the state is Error.'], [0, 4, 'when must handle every case, or the code does not compile.']],
    ['data class gives you equals, toString and copy for free.', 'An interface lists what a type can do.', 'A sealed interface allows only a fixed set of types.', 'when on a sealed type needs no else if all cases are covered.'],
    `data class User(val name: String, val age: Int)

sealed interface UiState {
    data object Loading : UiState
    data class Success(val user: User) : UiState
    data class Error(val message: String) : UiState
}

fun describe(state: UiState) = when (state) {
    UiState.Loading -> "Please wait"
    is UiState.Success -> "Hello " + state.user.name
    is UiState.Error -> state.message
}`,
    'Model a payment with three states: Pending, Paid and Failed. Print a message for each.',
    [['What does a data class add automatically?', 'equals, toString and copy', 'A database table', 'A user interface', 'These come from the constructor properties.'],
     ['Why use a sealed interface for screen state?', 'The compiler checks every case is handled', 'It makes the app faster to download', 'It encrypts the data', 'The set of subtypes is fixed.'],
     ['How do you change one field of a data class?', 'Use copy(age = 30)', 'Assign to a val', 'Use delete()', 'copy creates a new object with changes.']],
    [['Data classes', 'https://kotlinlang.org/docs/data-classes.html'], ['Sealed classes', 'https://kotlinlang.org/docs/sealed-classes.html']]),

  L('k-coroutines', 'Coroutines', 35, 'Do slow work without freezing the screen.',
    ['Main thread', 'launch', 'IO thread', 'Server', 'Screen'],
    [[0, 1, 'The main thread draws the screen. It starts a coroutine.'], [1, 2, 'withContext(Dispatchers.IO) moves slow work off the main thread.'], [2, 3, 'The request waits for the server. The screen stays responsive.'], [3, 0, 'The result comes back to the main thread.'], [0, 4, 'The screen updates.']],
    ['A suspend function can pause without blocking the thread.', 'Start coroutines inside a scope, such as viewModelScope. Cancelling the scope cancels them.', 'Use Dispatchers.IO for blocking file and network calls.', 'Blocking the main thread for long makes Android show "App not responding".'],
    `import kotlinx.coroutines.*

suspend fun loadName(): String {
    delay(1000)          // pretend this is the network
    return "Lina"
}

fun main() = runBlocking {
    val a = async { loadName() }
    val b = async { loadName() }
    println(a.await() + " and " + b.await())  // about 1 second, not 2
}`,
    'Write two suspend functions with different delays and run them in parallel with async.',
    [['What can a suspend function do?', 'Pause without blocking the thread', 'Run only on the main thread', 'Never return a value', 'Suspension frees the thread.'],
     ['Where should a blocking network call run?', 'Dispatchers.IO', 'Dispatchers.Main', 'Inside onDraw', 'IO is meant for blocking input and output.'],
     ['What happens when viewModelScope is cancelled?', 'Its coroutines are cancelled', 'The phone restarts', 'Nothing changes', 'This is called structured concurrency.']],
    [['Coroutines basics', 'https://kotlinlang.org/docs/coroutines-basics.html'], ['Coroutines on Android', 'https://developer.android.com/kotlin/coroutines']]),

  L('k-flow', 'Flow: values over time', 30, 'Receive many values, one after another.',
    ['flow', 'map', 'collect', 'Screen'],
    [[0, 1, 'The flow emits the first value.'], [1, 2, 'Operators change it on the way.'], [2, 3, 'collect receives it and shows it.'], [0, 3, 'Then the next value travels the same path.']],
    ['A suspend function returns one value. A Flow can return many.', 'A normal flow does nothing until someone collects it.', 'StateFlow always holds the latest value. Screens use it for state.', 'In Compose use collectAsStateWithLifecycle.'],
    `import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun countdown() = flow {
    for (i in 3 downTo 1) {
        emit(i)
        delay(500)
    }
}

fun main() = runBlocking {
    countdown().map { "$it..." }.collect { println(it) }
}`,
    'Make a flow that emits the square of 1 to 5, and collect only values above 5.',
    [['When does a cold flow start working?', 'When it is collected', 'When the app is installed', 'Immediately when declared', 'Cold flows run per collector.'],
     ['What does StateFlow always have?', 'A current value', 'A database', 'A second thread', 'StateFlow holds the latest state.'],
     ['Which function sends a value inside flow { }?', 'emit', 'send', 'push', 'emit delivers to the collector.']],
    [['Flow', 'https://kotlinlang.org/docs/flow.html'], ['StateFlow on Android', 'https://developer.android.com/kotlin/flow/stateflow-and-sharedflow']])
] });
