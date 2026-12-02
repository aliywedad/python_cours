/* Class 1 · How a computer works — English
   First class, for complete beginners: no Python knowledge needed.
   The code boxes here are demonstrations: students press Run and observe. */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's00',
    intro: 'Before writing programs, let us understand the machine that runs them. What is inside a computer? How does it remember a photo or a grade? What exactly is a "program"?',
    goals: ['name the main parts of a computer and say what each one does', 'tell the difference between **hardware** and **software**', 'explain what a **bit** and a **byte** are, and read file sizes (KB, MB, GB)', 'understand **files**, **folders** and the **operating system**', 'say what a program is and where **Python** fits'],
    parts: [
      {title: 'What is a computer?', steps: [
        {title: 'A machine that follows instructions', blocks: [
          text('A **computer** is a machine that does four things, again and again, very fast:',
            '1. it **receives** information (**input**): you type a key, touch the screen, speak into a microphone;',
            '2. it **processes** that information: it calculates, compares, sorts;',
            '3. it **shows** a result (**output**): text on the screen, a sound, a printed page;',
            '4. it **stores** information to use it later (**storage**): your photos, your documents.'),
          text('### Example: a calculator app', '- **input**: you press `1`, `2`, `+`, `3`, `=`;', '- **processing**: the computer adds 12 + 3;', '- **output**: the screen shows `15`;', '- **storage**: some calculators remember your last result.'),
          text('### Example: sending a message on your phone', '- **input**: you type "I am on my way" and press Send;', '- **processing**: the phone turns the text into data and sends it over the network;', '- **output**: a "sent ✓" sign appears;', '- **storage**: the message is saved in the conversation history.'),
          note('ele', 'Every computer, from a phone to a supercomputer, works with the same 4 steps: **input → processing → output**, plus **storage**.'),
          teacher('Ask the class for other examples of computers around them: phone, ATM, TV, car, washing machine with a screen, cash register. For each one, find the input and the output.')
        ]},
        {title: 'Computers are everywhere', blocks: [
          text('A computer is not only the box on a desk. Anything that follows instructions to process information is a computer:',
            '| Device | Input | Output |', '|---|---|---|',
            '| Laptop | keyboard, touchpad, camera | screen, speakers |',
            '| Smartphone | touch screen, microphone, camera | screen, speaker, vibration |',
            '| ATM (cash machine) | card, keypad | screen, cash, receipt |',
            '| Supermarket till | barcode scanner, keypad | screen, printed receipt |',
            '| Car | pedals, buttons, sensors | dashboard, sounds |'),
          text('Today we use the word "computer" for all of them. They differ in size and power, but they are built from the same kinds of parts.')
        ]},
        {title: 'Hardware and software', blocks: [
          text('A computer is made of two kinds of things:',
            '- **Hardware**: the physical parts, the things you can **touch**. The screen, the keyboard, the chips inside, the cables.',
            '- **Software**: the **instructions** that tell the hardware what to do. You cannot touch them: they are information. The operating system, WhatsApp, a web browser, a game, and soon your own Python programs.'),
          text('### An everyday comparison', 'Think of a **guitar** and a **song**. The guitar is the hardware: wood and strings. The song is the software: a list of instructions (which notes, in which order). The same guitar can play thousands of songs; the same song can be played on many guitars.'),
          text('| Hardware (touch it) | Software (instructions) |', '|---|---|', '| keyboard, mouse, screen | Windows, Android, Linux |', '| processor, memory chips | WhatsApp, Chrome, Excel |', '| hard disk, USB key | a game, a calculator app |', '| printer, speakers | your future Python programs |'),
          note('bug', 'A "slow computer" can be a hardware problem (too little memory) **or** a software problem (too many programs open, a virus). The fix is not the same.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'You take a photo with your phone. Which part is the **input**?', options: [
            {t: 'The photo appearing on the screen', why: 'That is the output.'},
            {t: 'The camera capturing the light', ok: true, why: 'The camera brings information **into** the phone.'},
            {t: 'The photo saved in the gallery', why: 'That is storage.'}
          ]}),
          quiz({q: 'Which one is **software**?', options: [
            {t: 'The keyboard', why: 'You can touch it: hardware.'}, {t: 'The screen', why: 'You can touch it: hardware.'}, {t: 'The web browser Chrome', ok: true, why: 'It is a list of instructions: software.'}, {t: 'The USB cable', why: 'You can touch it: hardware.'}]}),
          quiz({q: 'An ATM gives you cash. In the 4 steps, the cash coming out is…', options: [
            {t: 'input', why: 'Input goes into the machine: your card, your code.'}, {t: 'processing', why: 'Processing is the checking and calculation inside.'}, {t: 'output', ok: true, why: 'It is the result the machine gives back to you.'}, {t: 'storage', why: 'Storage keeps information for later.'}]})
        ]}
      ]},

      {title: 'The parts of a computer', steps: [
        {title: 'The processor (CPU): the brain that calculates', blocks: [
          text('The **processor**, or **CPU** (Central Processing Unit), is the chip that **executes the instructions**: it adds, compares, moves data. Every program, from a game to Python, ends up as a long list of tiny instructions for the CPU.',
            'It is very fast: a processor at **3 GHz** (gigahertz) does about **3 billion** basic steps per second. A modern CPU has several **cores**: several small processors that can work at the same time.'),
          text('### Example', 'To compute `12 + 3`, the processor does a few tiny steps: get 12, get 3, add them, put the result somewhere. It does that in less than a billionth of a second.'),
          code(py`
            total = 0
            for i in range(1000000):
                total = total + i
            print(total)`, {title: 'Watch the processor work', note: 'You do not need to understand this code yet: just press **Run**. The processor adds one million numbers, and the answer appears almost immediately.'}),
          note('ele', 'CPU = the part that **calculates and follows instructions**. Its speed is measured in **GHz**.')
        ]},
        {title: 'The memory (RAM): the work desk', blocks: [
          text('The **memory**, or **RAM** (Random Access Memory), is where the computer keeps what it is working on **right now**: the open programs, the document you are typing, the variables of your Python program.',
            'Think of a **work desk**: the documents you are using are on the desk, ready to read. A bigger desk lets you work on more things at the same time.',
            '- RAM is **very fast** for the processor to read and write.', '- RAM is **temporary**: when the computer is turned off, everything in RAM is **lost**.',
            'Typical sizes today: 4 GB, 8 GB, 16 GB of RAM.'),
          text('### Example', 'You are writing a text and the power goes off before you save it: the text was only in RAM, so it is lost. That is why programs tell you to "save" your work.'),
          note('pip', 'In this course, when you create a variable like `price = 1150`, the value 1150 is stored in the **RAM** while the page is open.')
        ]},
        {title: 'Storage (disk): the cupboard', blocks: [
          text('**Storage** keeps information **permanently**, even when the computer is turned off: your files, your photos, the installed programs, the operating system.',
            'If RAM is the desk, storage is the **cupboard**: bigger, but slower to reach. To work on a document, the computer takes it out of the cupboard (storage) and puts it on the desk (RAM).',
            'Kinds of storage:', '- **HDD** (hard disk drive): a spinning disk, cheap, slower;', '- **SSD** (solid-state drive): chips, no moving parts, much faster;', '- **USB key**, **memory card** in a phone or camera;', '- **cloud** storage: your files on someone else’s computers, reached through the internet (Google Drive, iCloud…).'),
          text('| | RAM (memory) | Storage (disk) |', '|---|---|---|', '| Role | what you work on **now** | what you **keep** |', '| Speed | very fast | slower |', '| Size (typical) | 8 GB | 256 GB to 1 TB |', '| When power is off | **erased** | **kept** |', '| Comparison | the desk | the cupboard |'),
          note('bug', 'People often say "memory" for both. Phone ads say "128 GB": that is **storage**. "8 GB RAM" is the working **memory**.')
        ]},
        {title: 'Input and output devices', blocks: [
          text('**Input devices** bring information **into** the computer; **output devices** bring it **out** to us.',
            '| Input devices | Output devices |', '|---|---|',
            '| keyboard | screen (monitor) |', '| mouse, touchpad | speakers, headphones |', '| microphone | printer |', '| camera, webcam | projector |', '| scanner, barcode reader | vibration of a phone |'),
          text('Some devices are **both**: a **touch screen** shows images (output) and feels your finger (input). A **network card** (Wi-Fi) both sends and receives data.'),
          text('### The keys you will use in this course', '- **Enter**: go to a new line;', '- **Tab**: indent a line (4 spaces) — very important in Python;', '- **Shift**: capital letters and symbols like `" ( ) : { }`;', '- **Ctrl+C / Ctrl+V**: copy / paste;', '- **Ctrl+Enter**: run the code box in this course.'),
          teacher('Make sure everyone can type `" ( ) [ ] { } : _ #` on their keyboard (French AZERTY and Arabic layouts differ). Spend 5 minutes on it: it saves time in every later class.')
        ]},
        {title: 'The motherboard and the power supply', blocks: [
          text('All the parts must be connected and fed with electricity:',
            '- the **motherboard** is the large board inside the computer that **connects** everything: CPU, RAM, storage, and the ports (USB, screen, network);',
            '- the **power supply** (or the **battery** in a laptop or phone) gives electricity to all the parts;',
            '- **ports** and **cables** (USB, HDMI, charger) connect the outside devices.'),
          text('### Putting it all together: opening a photo', '1. You **click** on the photo (input: mouse).', '2. The photo file is read from the **storage** (SSD) and copied into the **RAM**.', '3. The **CPU** decodes the photo’s data into coloured dots.', '4. The **screen** shows it (output).', 'All these parts talk to each other through the **motherboard**.'),
          note('ele', 'CPU = **calculates**. RAM = **works now** (temporary). Storage = **keeps** (permanent). Input/output = **talks with us**. Motherboard = **connects** everything.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which part **executes the instructions** of a program?', options: [
            {t: 'The RAM', why: 'RAM keeps the data being used; it does not calculate.'}, {t: 'The processor (CPU)', ok: true, why: 'The CPU follows the instructions, one after another, very fast.'}, {t: 'The hard disk', why: 'The disk stores files.'}]}),
          quiz({q: 'You type a long text, the power goes off before you save. Why is the text lost?', options: [
            {t: 'Because it was only in the RAM, which is erased without power', ok: true, why: 'Saving copies it to the storage, which keeps it.'},
            {t: 'Because the processor deleted it', why: 'The processor does not decide to delete.'},
            {t: 'Because the screen turned off', why: 'The screen only shows; it does not store.'}
          ]}),
          quiz({q: 'A phone is sold with "128 GB". What is it?', options: [
            {t: 'The RAM', why: 'Phones have 4 to 12 GB of RAM.'}, {t: 'The storage', ok: true, why: '128 GB is the space for apps, photos and files.'}, {t: 'The speed of the processor', why: 'Processor speed is in GHz.'}]}),
          quiz({q: 'Which device is **both** input and output?', options: [
            {t: 'A printer', why: 'Output only.'}, {t: 'A keyboard', why: 'Input only.'}, {t: 'A touch screen', ok: true, why: 'It shows images and feels your finger.'}, {t: 'A speaker', why: 'Output only.'}]})
        ]}
      ]},

      {title: 'Bits, bytes and data', steps: [
        {title: 'Everything is 0 and 1', blocks: [
          text('Inside the computer, information travels as **electricity**: a wire has current or not, a tiny switch is on or off. So the computer only knows **two** states, written **1** (on) and **0** (off).',
            'One 0-or-1 is called a **bit** (binary digit). With more bits, you can count further:',
            '| Bits | Possible patterns | How many |', '|---|---|---|',
            '| 1 bit | 0, 1 | 2 |', '| 2 bits | 00, 01, 10, 11 | 4 |', '| 3 bits | 000, 001, … 111 | 8 |', '| 8 bits | 00000000 … 11111111 | 256 |'),
          text('Each extra bit **doubles** the number of patterns. With 8 bits we can write 256 different values: enough for all the numbers from 0 to 255.'),
          code(py`
            print(bin(5))
            print(bin(12))
            print(bin(255))`, {title: 'Numbers written in binary', note: 'Press **Run**. `bin` shows a number in binary (`0b` just means "binary"). 5 is `101`: 4 + 0 + 1.'}),
          note('pip', 'In binary, positions are worth 1, 2, 4, 8, 16… (each one double the previous). `101` = 4 + 0 + 1 = 5. `1100` = 8 + 4 + 0 + 0 = 12.')
        ]},
        {title: 'Bytes and sizes', blocks: [
          text('Bits are grouped by 8: **8 bits = 1 byte** (in French: *octet*). Sizes of files and memories are counted in bytes:',
            '| Unit | Size | Example |', '|---|---|---|',
            '| 1 byte (B) | 8 bits | one letter like `A` |', '| 1 kilobyte (KB) | ≈ 1 000 bytes | a short text message |', '| 1 megabyte (MB) | ≈ 1 000 KB | a phone photo is 2–5 MB; a song is about 4 MB |',
            '| 1 gigabyte (GB) | ≈ 1 000 MB | a film is 1–4 GB |', '| 1 terabyte (TB) | ≈ 1 000 GB | a big hard disk |'),
          code(py`
            phone_storage_gb = 64
            photo_mb = 4
            photos = phone_storage_gb * 1000 // photo_mb
            print("A", phone_storage_gb, "GB phone can hold about", photos, "photos")`, {title: 'How many photos fit in a phone?', note: 'Press **Run**, then change 64 into 128 and run again.'}),
          note('bug', 'Small **b** = bit, big **B** = byte. Internet speeds are in **bits** per second (20 Mbps), file sizes in **bytes** (20 MB): 8 times different!')
        ]},
        {title: 'Text inside the computer', blocks: [
          text('If the computer only knows numbers, how does it store **text**? Each character gets a **number code**: `A` is 65, `B` is 66, `a` is 97, a space is 32… This list of codes is called **Unicode**; it covers every alphabet, including Arabic, and even emojis.',
            'To save text in a file, these numbers are written as bytes (the most common way is called **UTF-8**). A Latin letter takes 1 byte; an accented letter like `é` takes 2; an Arabic letter takes 2.'),
          code(py`
            print(ord("A"), ord("B"), ord("a"))
            print(chr(72), chr(105))
            print(len("Hello".encode("utf-8")), "bytes for Hello")
            print(len("مرحبا".encode("utf-8")), "bytes for مرحبا")`, {title: 'Letters are numbers', note: '`ord` gives the code of a character, `chr` does the opposite. Press **Run**.'}),
          text('Pictures and sounds work the same way: a photo is a grid of coloured dots (**pixels**), each colour is stored as numbers; a sound is a long list of numbers that describe the vibration.'),
          note('ele', 'For a computer, **everything is numbers**, stored as bits: numbers, text, photos, music. Data analysis is the art of reading those numbers to understand the world.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'How many bits are in **one byte**?', options: [
            {t: '2', why: 'That is the number of values of one bit.'}, {t: '8', ok: true, why: '8 bits = 1 byte.'}, {t: '1000', why: '1000 bytes ≈ 1 kilobyte.'}]}),
          quiz({q: 'Which is the **biggest**?', options: [
            {t: '1 KB', why: 'A kilobyte is about a thousand bytes.'}, {t: '1 MB', why: 'A megabyte is about a thousand KB.'}, {t: '1 GB', ok: true, why: 'A gigabyte is about a thousand MB.'}]}),
          predict({q: 'The binary number `110` is worth… (positions are worth 4, 2, 1)', code: py`print(int("110", 2))`,
            options: [{t: '6', ok: true, why: '4 + 2 + 0 = 6.'}, {t: '110', why: 'In binary, 110 is not one hundred and ten.'}, {t: '3', why: 'Count the positions: 4, 2, 1.'}]}),
          quiz({q: 'A photo is 3 MB. How many fit on a 3 GB memory card (about)?', options: [
            {t: 'About 1', why: '3 GB is a thousand times bigger than 3 MB.'}, {t: 'About 1 000', ok: true, why: '3 GB ≈ 3 000 MB, and 3 000 / 3 = 1 000.'}, {t: 'About 9', why: 'Do not multiply 3 × 3: divide 3 000 MB by 3 MB.'}]})
        ]}
      ]},

      {title: 'Software, files and programs', steps: [
        {title: 'The operating system', blocks: [
          text('The **operating system** (OS) is the main software of a computer. It starts first when you turn the computer on, and it manages everything:',
            '- it shares the **processor** and the **RAM** between the open programs;', '- it organises the **storage** into files and folders;', '- it talks to the **devices** (keyboard, screen, printer, Wi-Fi);', '- it shows the desktop, the windows, the icons.',
            'Examples: **Windows**, **macOS**, **Linux** on computers; **Android** and **iOS** on phones.'),
          text('### Example', 'When you click on "Print", the word processor does not talk to the printer directly: it asks the **operating system**, which knows how to talk to that printer.'),
          note('pip', 'The **apps** (WhatsApp, Chrome, Excel) run **on top of** the operating system. Python too: it is a program that the operating system starts.')
        ]},
        {title: 'Files, folders and extensions', blocks: [
          text('On the storage, information is kept in **files**. A file has a **name** and usually an **extension**, the letters after the dot, which say what kind of file it is:',
            '| Extension | Kind of file | Opened with |', '|---|---|---|',
            '| `.txt` | plain text | a text editor |', '| `.docx` | Word document | Word |', '| `.jpg`, `.png` | picture | photo viewer |', '| `.mp3` | sound | music player |',
            '| `.csv` | a table of data, as text | Excel, **Python** |', '| `.py` | a Python program | **Python** |'),
          text('Files are organised in **folders** (directories), which can contain other folders. The **path** of a file is the list of folders to go through to reach it:',
            '> `C:\\Users\\Aminata\\Documents\\course\\bac.csv` (Windows)', '> `/home/aminata/Documents/course/bac.csv` (Linux, macOS)',
            'Read it like an address: on disk C, in Users, in Aminata, in Documents, in course, the file bac.csv.'),
          code(py`
            with open("bac.csv") as f:
                print(f.read())`, {title: 'A real data file', note: 'Press **Run**: this is `bac.csv`, the real results of the Mauritanian bac. It is just text: one line per year, values separated by commas. We will analyse it in this course.'}),
          note('bug', 'Many computers **hide the extensions**. If you save `data.csv` and it becomes `data.csv.txt`, Python will not find `data.csv`. Turn on "show file extensions" in your file explorer.')
        ]},
        {title: 'What is a program? Where does Python fit?', blocks: [
          text('A **program** is a list of instructions, written for the computer. But the processor only understands very basic instructions in binary, which are impossible for humans to read. So we write programs in a **programming language**, closer to human language, and a translator turns them into processor instructions.',
            '**Python** is one of these languages, and the most used one for data analysis. The program that reads Python code and makes the processor execute it is called the Python **interpreter**.'),
          text('### The path of one line of Python', '1. You **type** `print(2 + 3)` (input: keyboard).', '2. The text is kept in **RAM**.', '3. The **Python interpreter** reads it and turns it into instructions for the CPU.', '4. The **CPU** computes 2 + 3 = 5.', '5. The result `5` appears on the **screen** (output).'),
          code(py`print(2 + 3)`, {title: 'Your very first Python line', note: 'Press **Run**. Next class you will learn exactly how this works.'}),
          text('### Why Python?', '- it reads almost like English: `print`, `if`, `for`;', '- it is free and works on Windows, macOS, Linux;', '- it has excellent tools for data: **pandas**, **NumPy**, **Matplotlib**, that we will use in Phase 2.')
        ]},
        {title: 'Where we will run Python', blocks: [
          text('Python can run in several places. In this course:',
            '- **this website**: Python runs **inside your web browser**. Nothing to install. Your code and progress are saved in the browser.',
            '- later, on your own computer: **Google Colab** (online, free) or **Jupyter** / **Anaconda** (installed), the tools used by professional data analysts.'),
          text('### How the dark code boxes work', '1. The box contains Python code; you can **click inside and change it**.', '2. **▶ Run** (or Ctrl+Enter) sends the code to Python.', '3. The result appears **under** the box.', '4. **↺** puts back the original code if you broke something.'),
          note('ele', 'You cannot break the computer by running code in this course. Try things, make mistakes, read the messages: that is how everybody learns to program.')
        ]},
        {title: 'Check your understanding', review: true, blocks: [
          quiz({q: 'Which one is an **operating system**?', options: [
            {t: 'Android', ok: true, why: 'It manages the phone’s processor, memory, storage and devices.'}, {t: 'WhatsApp', why: 'An app that runs on top of the operating system.'}, {t: 'Python', why: 'A programming language.'}, {t: 'An SSD', why: 'A storage device (hardware).'}]}),
          quiz({q: 'What kind of file is `results.csv`?', options: [
            {t: 'A picture', why: 'Pictures are .jpg or .png.'}, {t: 'A table of data, written as text', ok: true, why: 'CSV = values separated by commas. Python reads it easily.'}, {t: 'A Python program', why: 'Python programs end in .py.'}]}),
          quiz({q: 'What does the Python **interpreter** do?', options: [
            {t: 'It translates Python code into instructions the processor executes', ok: true, why: 'The CPU cannot read Python directly.'}, {t: 'It stores files on the disk', why: 'That is the storage, managed by the operating system.'}, {t: 'It shows the desktop', why: 'That is the operating system.'}]}),
          predict({code: py`print(10 + 5)`, options: [{t: '15', ok: true, why: 'Python computes 10 + 5 and shows the result.'}, {t: '10 + 5', why: 'Without quotes, Python calculates.'}, {t: '105', why: 'These are numbers, not text.'}]})
        ]}
      ]},

      {title: 'Practice', steps: [
        {title: 'Your turn', blocks: [
          note('pip', 'You do not need to know Python yet. Each exercise asks you to **change one small thing** in the code, then press **✓ Check**.'),
          exercise({title: 'Say hello', level: 1,
            task: ['The code shows `Hello`. Replace the word **Hello** (between the quotes) with **your name**, keep the quotes, then press **✓ Check**.'],
            starter: 'print("Hello")\n',
            check: py`
              shown = OUTPUT.strip()
              check(shown != "", "Something is printed")
              check(shown != "Hello", "The text is your name, not Hello")`,
            hint: 'Only change the word between the two `"`. For example: `print("Aminata")`.',
            solution: py`print("Aminata")`}),
          exercise({title: 'A bigger phone', level: 1,
            task: ['This code computes how many 4 MB photos fit in a 64 GB phone.', 'Your friend has a **128 GB** phone. Change **64** into **128**, then check.'],
            starter: py`
              storage_gb = 64
              photo_mb = 4
              photos = storage_gb * 1000 // photo_mb
              print(photos, "photos")
              `,
            check: py`
              check(storage_gb == 128, "storage_gb is 128")
              check(photos == 32000, "The computer found 32000 photos")`,
            hint: 'Only the first line changes: `storage_gb = 128`.',
            solution: py`
              storage_gb = 128
              photo_mb = 4
              photos = storage_gb * 1000 // photo_mb
              print(photos, "photos")`}),
          exercise({title: 'The bits of a message', level: 2,
            task: ['A text message has **160** letters; each letter takes **1 byte**. How many **bits** is that?', 'In the third line, replace the **0** with the number of bits in one byte.'],
            starter: py`
              letters = 160
              bytes_used = letters * 1
              bits = bytes_used * 0
              print(bits, "bits")
              `,
            check: py`check(bits == 1280, "bits is 1280 (160 bytes × 8 bits)")`,
            hint: '1 byte = 8 bits. The line becomes `bits = bytes_used * 8`.',
            solution: py`
              letters = 160
              bytes_used = letters * 1
              bits = bytes_used * 8
              print(bits, "bits")`})
        ]}
      ]},

      {title: 'Wrap-up', steps: [
        {title: 'What you take away', blocks: [
          note('ele', '- A computer: **input → processing → output**, plus **storage**.', '- **Hardware** = what you can touch; **software** = instructions.',
            '- **CPU** calculates; **RAM** holds the current work (erased when off); **storage** keeps files (kept when off).', '- Everything is **bits** (0/1). **8 bits = 1 byte**. KB < MB < GB < TB, about ×1000 each time.',
            '- The **operating system** manages everything; files have **extensions** (`.csv`, `.py`) and live in **folders**.', '- A **program** is a list of instructions; **Python** is the language, the **interpreter** runs it.')
        ]},
        {title: 'Homework', blocks: [
          exercise({homework: true, title: 'Input and output at home', level: 1,
            task: ['Look around your home. Print **3 input devices** and **3 output devices** that you find, one per line, like the example.', 'Copy the first line and change the text between the quotes.'],
            starter: 'print("Input: the keyboard of my laptop")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) >= 6, "At least 6 lines are printed (" + str(len(lines)) + " so far)")`,
            hint: 'One `print("…")` per line. For example `print("Output: the TV screen")`.',
            solution: py`
              print("Input: the keyboard of my laptop")
              print("Input: the camera of my phone")
              print("Input: the TV remote control")
              print("Output: the TV screen")
              print("Output: the phone speaker")
              print("Output: the printer at school")`})
        ]}
      ]}
    ]
  });
})();
