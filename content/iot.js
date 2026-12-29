// Fourth learning route: Internet of Things with the ESP32. Python samples run in the built-in editor.
(() => {
const py = lesson => Object.assign(lesson, { lang: 'python' });

STAGES.push({ id: 'iot-base', track: 'iot', title: 'Boards and electronics', goal: 'Read sensors and control things', weeks: '3 weeks', lessons: [
  L('iot-what', 'What is IoT', 20, 'Know the parts of a connected device.',
    ['Sensor', 'Board', 'Network', 'Server', 'Phone app'],
    [[0, 1, 'A sensor measures something real.'], [1, 2, 'The board reads it and sends it.'], [2, 3, 'A server or broker receives it.'], [3, 4, 'The app shows it to a person.'], [4, 1, 'Commands travel back to the board.']],
    ['IoT means everyday things that connect to a network.', 'A board is a tiny computer. This route uses the ESP32.', 'No board yet? Wokwi simulates an ESP32 in the browser.', 'Start with low voltage only. Never wire mains electricity while learning.'],
    `sensor  -> measures
board   -> decides
network -> carries (Wi-Fi, Bluetooth)
server  -> stores and forwards
app     -> shows and controls`,
    'Pick one device at home and write down its sensor, its network and its app.',
    [['What does a sensor do?', 'Measures something in the real world', 'Stores the app', 'Replaces the network', 'It turns a physical value into a signal.'],
     ['What is the board in IoT?', 'A small computer that reads and controls parts', 'A type of battery', 'The phone screen', 'It runs your program.'],
     ['Can you start without hardware?', 'Yes, with a simulator such as Wokwi', 'No, never', 'Only with mains power', 'Simulators run the same style of code.']],
    [['Wokwi ESP32 simulator', 'https://wokwi.com/esp32']]),

  L('iot-board', 'ESP32 and your first program', 30, 'Blink an LED.',
    ['Code', 'Upload', 'setup()', 'loop()', 'LED'],
    [[0, 1, 'You send the compiled program over USB.'], [1, 2, 'setup() runs once when the board starts.'], [2, 3, 'loop() then repeats forever.'], [3, 4, 'Each round turns the LED on and off.']],
    ['Arduino code has setup() and loop().', 'A GPIO pin can be an input or an output.', 'ESP32 pins use 3.3 V. Putting 5 V on a pin can damage it.', 'An LED needs a resistor, for example 330 ohm.'],
    String.raw`const int LED = 2;   // on many ESP32 dev boards

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(500);          // milliseconds
  digitalWrite(LED, LOW);
  delay(500);
}`,
    'In Wokwi, blink two LEDs at different speeds.',
    [['How often does setup() run?', 'Once after start or reset', 'Forever', 'Never', 'loop() is the part that repeats.'],
     ['What voltage do ESP32 pins use?', '3.3 V', '12 V', '230 V', 'Higher voltage can damage the chip.'],
     ['Why add a resistor to an LED?', 'To limit the current', 'To make it wireless', 'To store code', 'Too much current damages the LED or the pin.']],
    [['Arduino-ESP32 getting started', 'https://docs.espressif.com/projects/arduino-esp32/en/latest/getting_started.html']]),

  py(L('iot-sensors', 'Buttons and sensors', 30, 'Turn a reading into a value you understand.',
    ['Sensor', 'Voltage', 'ADC', 'Number', 'Decision'],
    [[0, 1, 'An analog sensor outputs a voltage.'], [1, 2, 'The converter measures that voltage.'], [2, 3, 'You get a number from 0 to 4095.'], [3, 4, 'Your code decides what it means.']],
    ['Digital input: only HIGH or LOW.', 'Analog input: a range of values. The ESP32 gives 12 bits.', 'With INPUT_PULLUP a pressed button reads LOW.', 'With Wi-Fi on, use ADC1 pins (GPIO 32 to 39) for analog.'],
    String.raw`# On the board: raw = analogRead(34)
def to_volts(raw):
    return raw / 4095 * 3.3      # approximate on real boards

readings = [2100, 2130, 4095, 2115, 2090]   # one spike

middle = sorted(readings)[len(readings) // 2]
print("average:", sum(readings) // len(readings))
print("median: ", middle)
print("volts:  ", round(to_volts(middle), 2))`,
    'Add a second spike and see which value changes more: average or median.',
    [['What does a digital input read?', 'HIGH or LOW', 'Any number', 'Text', 'It has two states.'],
     ['With INPUT_PULLUP, what does a pressed button read?', 'LOW', 'HIGH', '4095', 'The button connects the pin to ground.'],
     ['Why use the median of several readings?', 'One bad spike affects it little', 'It is always larger', 'It saves Wi-Fi', 'Sensors are noisy.']],
    [['ESP32 analog input', 'https://docs.espressif.com/projects/arduino-esp32/en/latest/api/adc.html']])),

  L('iot-actuators', 'Outputs: relays, motors, timing', 30, 'Control things without freezing the board.',
    ['Board pin', 'Driver', 'Motor or relay', 'Own power'],
    [[0, 1, 'The pin only sends a small control signal.'], [1, 2, 'A driver switches the larger current.'], [3, 2, 'The load gets its own power supply.']],
    ['Never power a motor directly from a pin.', 'A motor or relay coil needs a flyback diode. Ready modules usually include it.', 'delay() stops everything while it waits.', 'Use millis() to do several jobs at once.'],
    String.raw`const int LED = 2;
unsigned long last = 0;
bool on = false;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - last >= 500) {   // no waiting
    last = millis();
    on = !on;
    digitalWrite(LED, on);
  }
  // read buttons or the network here
}`,
    'Add a button that works while the LED keeps blinking.',
    [['How do you drive a motor?', 'Through a driver with its own power', 'Directly from a pin', 'Over Wi-Fi only', 'A pin cannot give that much current.'],
     ['What is the problem with a long delay()?', 'The board cannot do other work in that time', 'It deletes the code', 'It raises the voltage', 'The program just waits.'],
     ['What does millis() return?', 'Milliseconds since the board started', 'The date', 'The pin number', 'You compare it with a saved time.']],
    [['Blink without delay', 'https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/']])
] });

STAGES.push({ id: 'iot-net', track: 'iot', title: 'Connecting devices', goal: 'Wi-Fi, HTTP, MQTT, Bluetooth and apps', weeks: '3 weeks', lessons: [
  L('iot-wifi', 'Wi-Fi', 25, 'Join a network and handle failure.',
    ['ESP32', 'Router', 'IP address', 'Internet'],
    [[0, 1, 'The board asks to join with name and password.'], [1, 2, 'The router gives it an address.'], [2, 3, 'Now it can reach servers.'], [3, 0, 'If the link drops, the code reconnects.']],
    ['The original ESP32 uses 2.4 GHz Wi-Fi only.', 'Never publish code that contains your Wi-Fi password.', 'Put devices on a guest network, away from your laptop and phone.', 'Always plan for a lost connection.'],
    String.raw`#include <WiFi.h>
#include "secrets.h"   // WIFI_NAME, WIFI_PASS. Not in git.

void setup() {
  Serial.begin(115200);
  WiFi.begin(WIFI_NAME, WIFI_PASS);
  unsigned long start = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - start < 15000) {
    delay(250);
  }
  if (WiFi.status() == WL_CONNECTED) Serial.println(WiFi.localIP());
  else Serial.println("No Wi-Fi");
}

void loop() {}`,
    'In Wokwi, connect to the network named Wokwi-GUEST (no password) and print the address.',
    [['Why limit the waiting time?', 'So the board does not hang forever', 'To save the password', 'To change the voltage', 'The network may be missing.'],
     ['Where do the Wi-Fi details go?', 'In a separate file that is not shared', 'In the public code', 'In the device name', 'Shared code leaks passwords.'],
     ['Why use a guest network?', 'A hacked device cannot easily reach your other computers', 'It is faster', 'It needs no router', 'It separates devices.']],
    [['Arduino-ESP32 Wi-Fi', 'https://docs.espressif.com/projects/arduino-esp32/en/latest/api/wifi.html']]),

  py(L('iot-http', 'Sending data with HTTP', 30, 'Send readings as JSON.',
    ['Reading', 'JSON', 'POST', 'Server', 'Reply'],
    [[0, 1, 'The value is written as JSON text.'], [1, 2, 'The board sends it in a request.'], [2, 3, 'The server receives and checks it.'], [3, 4, 'A status code says what happened.']],
    ['200 means OK. 400 means bad data. 401 means not allowed.', 'The server must check every value it receives.', 'Use HTTPS so others cannot read or change the data.', 'A board can also serve a small web page on your own network.'],
    String.raw`import json

# What the board sends
body = json.dumps({"device": "kitchen", "temp_c": 24.5})
print(body)

# What the server should do with it
def receive(text):
    try:
        data = json.loads(text)
        temp = float(data["temp_c"])
    except (ValueError, KeyError, TypeError):
        return 400
    return 200 if -40 <= temp <= 85 else 400

print(receive(body))
print(receive('{"temp_c": 9000}'))
print(receive("not json"))`,
    'Make the server also refuse data that has no device name.',
    [['What does status 401 mean?', 'Not allowed: identity is missing or wrong', 'Success', 'Server is off', 'The request needs valid credentials.'],
     ['Should a server trust device data?', 'No, it must check it', 'Yes, always', 'Only at night', 'Devices can be faulty or faked.'],
     ['Why HTTPS?', 'It protects the data while it travels', 'It makes sensors accurate', 'It removes the need for Wi-Fi', 'It encrypts and checks the server.']],
    [['ESP32 HTTP client', 'https://github.com/espressif/arduino-esp32/tree/master/libraries/HTTPClient']])),

  py(L('iot-mqtt', 'MQTT: publish and subscribe', 35, 'Connect many devices through one broker.',
    ['Sensor', 'Broker', 'Topic', 'App', 'Lamp'],
    [[0, 1, 'A sensor publishes a message.'], [1, 2, 'The broker sorts it by topic.'], [2, 3, 'Every subscriber of that topic gets it.'], [3, 1, 'The app publishes a command.'], [1, 4, 'The lamp subscribed, so it receives it.']],
    ['Devices talk to the broker, not to each other.', '+ matches one topic level. # matches all levels below.', 'Port 1883 is plain text. Port 8883 is MQTT over TLS.', 'Public test brokers have no privacy: anyone can read your messages.'],
    String.raw`def matches(pattern, topic):
    p, t = pattern.split("/"), topic.split("/")
    for i, part in enumerate(p):
        if part == "#":
            return True
        if i >= len(t) or part not in ("+", t[i]):
            return False
    return len(p) == len(t)

topic = "home/kitchen/temp"
for pattern in ["home/kitchen/temp", "home/+/temp", "home/#", "home/+"]:
    print(pattern, matches(pattern, topic))`,
    'Design topic names for two rooms with a sensor and a lamp each.',
    [['Who receives a published message?', 'Clients subscribed to a matching topic', 'Every device on the internet', 'Only the sender', 'The broker forwards by topic.'],
     ['What does home/+/temp match?', 'The temperature of any one room', 'Everything under home', 'Only home', 'The + stands for one level.'],
     ['Is a public test broker private?', 'No', 'Yes', 'Only for short messages', 'Never send real data there.']],
    [['MQTT specifications', 'https://mqtt.org/mqtt-specification/']])),

  L('iot-ble', 'Bluetooth Low Energy', 30, 'Connect a phone to a nearby device.',
    ['Device advertises', 'Phone scans', 'Connect', 'Service', 'Characteristic'],
    [[0, 1, 'The device announces itself.'], [1, 2, 'The phone picks it and connects.'], [2, 3, 'A service groups related data.'], [3, 4, 'A characteristic is one value to read, write or watch.']],
    ['BLE uses little power and works at short range.', 'Android 12 and newer need the BLUETOOTH_SCAN and BLUETOOTH_CONNECT permissions.', 'Ask for permission when the user starts the feature.', 'Require pairing and encryption for anything that controls something.'],
    String.raw`<!-- AndroidManifest.xml, Android 12 and newer -->
<uses-permission android:name="android.permission.BLUETOOTH_SCAN"
    android:usesPermissionFlags="neverForLocation" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />

<!-- Android 11 and older also need -->
<uses-permission android:name="android.permission.BLUETOOTH"
    android:maxSdkVersion="30" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"
    android:maxSdkVersion="30" />`,
    'Use a BLE scanner app to look at the services of a device you own.',
    [['What is a characteristic?', 'One value you can read, write or watch', 'A Wi-Fi password', 'A type of battery', 'Services contain characteristics.'],
     ['Which permission is needed to connect on Android 12+?', 'BLUETOOTH_CONNECT', 'CAMERA', 'READ_CONTACTS', 'It was added in Android 12.'],
     ['Is short range enough protection?', 'No, use pairing and encryption', 'Yes', 'Only indoors', 'Anyone nearby can try to connect.']],
    [['Android Bluetooth Low Energy', 'https://developer.android.com/develop/connectivity/bluetooth/ble/ble-overview']]),

  L('iot-app', 'Control it from your phone', 35, 'Build the app side of a device.',
    ['Button', 'ViewModel', 'Network', 'Device', 'State'],
    [[0, 1, 'The user taps in your Compose screen.'], [1, 2, 'The ViewModel sends the command.'], [2, 3, 'The device acts.'], [3, 4, 'The device reports what really happened.'], [4, 0, 'The screen shows that report.']],
    ['Show the state the device reports, not the one you hope for.', 'Handle offline devices with a clear message.', 'Android blocks plain HTTP by default since Android 9.', 'This reuses what you learned in the Mobile route.'],
    String.raw`data class LampState(val on: Boolean = false, val online: Boolean = false)

class LampViewModel(private val lamp: LampRepository) : ViewModel() {
    var state by mutableStateOf(LampState())
        private set

    fun toggle() {
        viewModelScope.launch {
            state = try {
                lamp.set(!state.on)          // returns the reported state
            } catch (e: IOException) {
                state.copy(online = false)
            }
        }
    }
}`,
    'Draw the screen for online, offline and waiting.',
    [['Which state should the screen show?', 'The one the device reports', 'The one the user wished for', 'A random one', 'The command may have failed.'],
     ['What if the device is offline?', 'Say so clearly', 'Pretend it worked', 'Close the app', 'Users need the truth.'],
     ['Does modern Android allow plain HTTP by default?', 'No', 'Yes', 'Only on Sunday', 'Cleartext traffic is off since Android 9.']],
    [['Network security configuration', 'https://developer.android.com/privacy-and-security/security-config']])
] });

STAGES.push({ id: 'iot-sec', track: 'iot', title: 'IoT security', goal: 'Protect the devices you build and own', weeks: '2 weeks', lessons: [
  py(L('iot-threats', 'How devices get attacked', 30, 'Audit your own device list.',
    ['Default password', 'Open port', 'Old firmware', 'Attacker', 'Your network'],
    [[3, 0, 'Attackers try well known passwords first.'], [3, 1, 'Unneeded services give more ways in.'], [3, 2, 'Old software has known flaws.'], [0, 4, 'One weak device can lead to the rest.']],
    ['Change every default password.', 'Turn off services you do not use.', 'Stop using devices that get no more updates, or isolate them.', 'Only test devices you own or have written permission to test.'],
    String.raw`devices = [
    {"name": "camera", "password": "admin", "ports": [23, 80], "updated": False},
    {"name": "lamp", "password": "k9#Qv2!mZ7pt", "ports": [8883], "updated": True},
]
weak = {"admin", "1234", "password", "root"}
risky = {21: "FTP", 23: "Telnet", 80: "HTTP"}

for d in devices:
    print(d["name"])
    if d["password"] in weak:
        print("  change the default password")
    for port in d["ports"]:
        if port in risky:
            print("  turn off", risky[port])
    if not d["updated"]:
        print("  update the firmware")`,
    'List the devices in your home and fill in the same facts for each.',
    [['What should you do first with a new device?', 'Change the default password', 'Open all ports', 'Turn off updates', 'Default passwords are public.'],
     ['Why is Telnet risky?', 'It sends passwords as plain text', 'It is too slow', 'It needs Bluetooth', 'Anyone on the path can read them.'],
     ['Which devices may you test?', 'Only yours, or with written permission', 'Any on the same Wi-Fi', 'Your neighbour’s', 'Testing others is illegal.']],
    [['OWASP Internet of Things project', 'https://owasp.org/www-project-internet-of-things/']])),

  L('iot-secure', 'Keys and safe connections', 35, 'Give each device its own identity.',
    ['Device key', 'TLS', 'Server check', 'Encrypted data'],
    [[0, 1, 'The device keeps its own secret.'], [1, 2, 'The device checks the server certificate.'], [2, 3, 'Only then is data sent, encrypted.']],
    ['One key per device. One stolen device must not open them all.', 'Never turn off certificate checking. setInsecure() is for short experiments only.', 'Someone holding the board can read its flash memory unless it is protected.', 'The ESP32 offers secure boot and flash encryption. Practise on a spare board: some settings cannot be undone.'],
    String.raw`#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include "certs.h"        // ROOT_CA: the server's root certificate

void send(const String& json) {
  WiFiClientSecure client;
  client.setCACert(ROOT_CA);          // check the server

  HTTPClient http;
  if (http.begin(client, "https://example.com/readings")) {
    http.addHeader("Content-Type", "application/json");
    int status = http.POST(json);
    Serial.println(status);
    http.end();
  }
}`,
    'Explain to a friend why one shared password for all devices is dangerous.',
    [['Why one key per device?', 'One leaked key does not expose the others', 'It uses less power', 'It is shorter', 'It limits the damage.'],
     ['What does setInsecure() do?', 'Skips checking the server certificate', 'Encrypts twice', 'Locks the flash', 'A fake server would be accepted.'],
     ['Can flash be read from an unprotected board?', 'Yes, by someone who has it', 'No, never', 'Only over Wi-Fi', 'Physical access matters.']],
    [['ESP32 security overview', 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/security/security.html']]),

  py(L('iot-ota', 'Safe updates', 30, 'Accept only updates that are really yours.',
    ['New firmware', 'Sign', 'Download', 'Verify', 'Install'],
    [[0, 1, 'You sign the new version.'], [1, 2, 'The device downloads it.'], [2, 3, 'It checks the signature.'], [3, 4, 'Only a valid update is installed.']],
    ['OTA means updating over the air.', 'Check a signature, not only a file size.', 'Keep the old version so a failed update can roll back.', 'Real firmware uses a private key to sign and a public key to check. This demo uses one shared key to show the idea.'],
    String.raw`import hashlib
import hmac

KEY = b"demo-key-only"

def sign(data):
    return hmac.new(KEY, data, hashlib.sha256).hexdigest()

def install(data, signature):
    if not hmac.compare_digest(sign(data), signature):
        return "refused"
    return "installed"

firmware = b"version 2"
good = sign(firmware)
print(install(firmware, good))
print(install(b"version 2 + malware", good))`,
    'Add a version number and refuse updates older than the current one.',
    [['What does a signature prove?', 'Who made the update and that it was not changed', 'That the file is small', 'That Wi-Fi is fast', 'A changed file fails the check.'],
     ['Why keep the old version?', 'To go back if the update fails', 'To save power', 'To sign faster', 'A broken update must not kill the device.'],
     ['In real devices, which key stays secret?', 'The private signing key', 'The public key', 'Neither', 'The device only needs the public one.']],
    [['ESP32 over the air updates', 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/ota.html']])),

  L('iot-project', 'Final project: a safe room monitor', 180, 'Join sensor, board, network and app.',
    ['Sensor', 'ESP32', 'MQTT over TLS', 'App', 'Alert'],
    [[0, 1, 'Read temperature every few seconds.'], [1, 2, 'Publish it safely.'], [2, 3, 'The app shows the latest value.'], [3, 4, 'Warn when it is too high.']],
    ['Build it first in Wokwi or with one sensor.', 'Use your own broker or one that requires a login.', 'Keep secrets out of git.', 'Show what happens when the device goes offline.'],
    `room-monitor/
  firmware/   ESP32 code
    secrets.example.h    (real secrets.h is ignored by git)
  app/        Compose Multiplatform screen
  README.md   wiring, setup and what you protected`,
    'Build it, then write five security checks and test each one.',
    [['What goes into git?', 'An example secrets file without real values', 'The real password', 'The private key', 'History keeps secrets forever.'],
     ['What should the app show after the device goes silent?', 'Offline, with the time of the last value', 'The old value as if it were new', 'Nothing at all', 'Old data can mislead.'],
     ['Which connection should the monitor use?', 'Encrypted, with a login', 'Plain text on a public broker', 'Telnet', 'Protect data and control.']],
    [['Wokwi ESP32 simulator', 'https://wokwi.com/esp32']])
] });

RESOURCES.push(['Learn IoT', [
  ['Wokwi', 'https://wokwi.com/', 'Simulate boards in the browser.'],
  ['Arduino-ESP32 docs', 'https://docs.espressif.com/projects/arduino-esp32/en/latest/', 'The official board guide.'],
  ['Random Nerd Tutorials', 'https://randomnerdtutorials.com/projects-esp32/', 'Many small ESP32 projects.'],
  ['MQTT.org', 'https://mqtt.org/', 'The protocol and software list.'],
  ['OWASP IoT project', 'https://owasp.org/www-project-internet-of-things/', 'Common device risks.']
]]);
})();
