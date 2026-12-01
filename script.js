const { jsPDF } = window.jspdf;

function transfer() {
    let input = document.getElementById('myinput').value;
    let heading1 = document.getElementById('heading1');

    heading1.textContent = "Subject Name:\t" + input;
}

const paragraph1 = document.getElementById('para2');
const startlistening1 = document.getElementById('b1');
const push1 = document.getElementById('b2');
const startlistening2 = document.getElementById('b3');
const para = document.getElementById('b4');
const contentDiv = document.getElementById('div3');
const div4 = document.getElementById('div4');
const listening1 = document.getElementById('d1');
const download = document.getElementById('b5');
const Cleaning = document.getElementById('b6');
const heading = document.getElementById('modify1');
const heading1 = document.getElementById('modify2');
const heading2 = document.getElementById('modify3');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition;
let recognition1;
let recognition2;
let content = '';
let listen = false;
let listen1 = false;
let recording = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition1 = new SpeechRecognition();
    recognition2 = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition1.continuous = false;
    recognition1.interimResults = true;
    recognition1.lang = "en-US";
    recognition2.continuous = false;
    recognition2.interimResults = true;
    recognition2.lang = "en-US";

    recognition.onstart = function () {
        listening1.textContent = `Listening for Main Heading...`;
    };

    recognition.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        paragraph1.value = transcript;
    };

    recognition.onerror = function (event) {
        listening1.textContent = `Error: ${event.error}`;
    };

    recognition.onend = function () {
        if (recording) {
            listening1.textContent = `Listening for Sub Heading...`;
        } else if (listen1) {
            listening1.textContent = `Listening for Paragraph...`;
        } else {
            listening1.textContent = '';
        }
        startlistening1.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Start<br>(Main)</h4>' 
            : '<h4>Start Recording(Main Heading)</h4>';
        startlistening1.style.backgroundColor = "#30c01d";
        listen = false;
    };

    recognition1.onstart = function () {
        listening1.textContent = `Listening for Sub Heading...`;
    };

    recognition1.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        paragraph1.value = transcript;
    };

    recognition1.onerror = function (event) {
        listening1.textContent = `Error: ${event.error}`;
    };

    recognition1.onend = function () {
        if (listen) {
            listening1.textContent = `Listening for Main Heading...`;
        } else if (listen1) {
            listening1.textContent = `Listening for Paragraph...`;
        } else {
            listening1.textContent = '';
        }
        startlistening2.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Start<br>(Sub)</h4>' 
            : '<h4>Start Recording(Sub Heading)</h4>';
        startlistening2.style.backgroundColor = "#30c01d";
        recording = false;
    };

    recognition2.onstart = function () {
        listening1.textContent = `Listening for Paragraph...`;
    };

    recognition2.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        paragraph1.value = transcript;
    };

    recognition2.onerror = function (event) {
        listening1.textContent = `Error: ${event.error}`;
    };

    recognition2.onend = function () {
        if (listen) {
            listening1.textContent = `Listening for Main Heading...`;
        } else if (recording) {
            listening1.textContent = `Listening for Sub Heading...`;
        } else {
            listening1.textContent = '';
        }
        para.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Start<br>(Para)</h4>' 
            : '<h4>Start Recording(Paragraph)</h4>';
        para.style.backgroundColor = "#30c01d";
        listen1 = false;
    };
} else {
    listening1.textContent = "Speech recognition not supported.";
    startlistening1.disabled = true;
    startlistening2.disabled = true;
    push1.disabled = true;
    para.disabled = true;
}

startlistening1.addEventListener('click', function () { button1(); });

function button1() {
    if (!listen) {
        if (recording) {
            recognition1.stop();
            startlistening2.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Sub)</h4>' 
                : '<h4>Start Recording(Sub Heading)</h4>';
            startlistening2.style.backgroundColor = "#30c01d";
            recording = false;
        }
        if (listen1) {
            recognition2.stop();
            para.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Para)</h4>' 
                : '<h4>Start Recording(Paragraph)</h4>';
            para.style.backgroundColor = "#30c01d";
            listen1 = false;
        }
        content = 'Heading';
        recognition.start();
        startlistening1.style.backgroundColor = "#ff4444";
        startlistening1.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Stop<br>(Main)</h4>' 
            : '<h4>Stop Recording(Main Heading)</h4>';
        listen = true;
    } else {
        recognition.stop();
    }
}

startlistening2.addEventListener('click', function () { button2(); });

function button2() {
    if (!recording) {
        if (listen) {
            recognition.stop();
            startlistening1.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Main)</h4>' 
                : '<h4>Start Recording(Main Heading)</h4>';
            startlistening1.style.backgroundColor = "#30c01d";
            listen = false;
        }
        if (listen1) {
            recognition2.stop();
            para.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Para)</h4>' 
                : '<h4>Start Recording(Paragraph)</h4>';
            para.style.backgroundColor = "#30c01d";
            listen1 = false;
        }
        content = 'Sub Heading';
        recognition1.start();
        startlistening2.style.backgroundColor = "#ff4444";
        startlistening2.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Stop<br>(Sub)</h4>' 
            : '<h4>Stop Recording(Sub Heading)</h4>';
        recording = true;
    } else {
        recognition1.stop();
    }
}

para.addEventListener('click', function () { button3(); });

function button3() {
    if (!listen1) {
        if (listen) {
            recognition.stop();
            startlistening1.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Main)</h4>' 
                : '<h4>Start Recording(Main Heading)</h4>';
            startlistening1.style.backgroundColor = "#30c01d";
            listen = false;
        }
        if (recording) {
            recognition1.stop();
            startlistening2.innerHTML = window.matchMedia("(max-width:600px)").matches 
                ? '<h4>Start<br>(Sub)</h4>' 
                : '<h4>Start Recording(Sub Heading)</h4>';
            startlistening2.style.backgroundColor = "#30c01d";
            recording = false;
        }
        content = 'Paragraph';
        recognition2.start();
        para.style.backgroundColor = "#ff4444";
        para.innerHTML = window.matchMedia("(max-width:600px)").matches 
            ? '<h4>Stop<br>(Para)</h4>' 
            : '<h4>Stop Recording(Paragraph)</h4>';
        listen1 = true;
    } else {
        recognition2.stop();
    }
}

push1.addEventListener('click', function () {
    const values = paragraph1.value.trim();
    if (!values) return;

    if (listen) {
        recognition.stop();
        listen = false;
    }
    if (recording) {
        recognition1.stop();
        recording = false;
    }
    if (listen1) {
        recognition2.stop();
        listen1 = false;
    }

    startlistening1.innerHTML = window.matchMedia("(max-width:600px)").matches 
        ? '<h4>Start<br>(Main)</h4>' 
        : '<h4>Start Recording(Main Heading)</h4>';
    startlistening1.style.backgroundColor = "#30c01d";
    startlistening2.innerHTML = window.matchMedia("(max-width:600px)").matches 
        ? '<h4>Start<br>(Sub)</h4>' 
        : '<h4>Start Recording(Sub Heading)</h4>';
    startlistening2.style.backgroundColor = "#30c01d";
    para.innerHTML = window.matchMedia("(max-width:600px)").matches 
        ? '<h4>Start<br>(Para)</h4>' 
        : '<h4>Start Recording(Paragraph)</h4>';
    para.style.backgroundColor = "#30c01d";
    listening1.textContent = '';

    let noteElement;
    let font;
    if (content === 'Heading') {
        noteElement = document.createElement('h1');
        noteElement.className = 'heading';
        font = "Main-Heading:";
        noteElement.textContent = font + '\t' + values;
    } else if (content === 'Sub Heading') {
        noteElement = document.createElement('h2');
        noteElement.className = 'subheading';
        font = "Sub-Heading:";
        noteElement.textContent = font + '\t' + values;
    } else {
        noteElement = document.createElement('p');
        noteElement.className = 'paragraph';
        noteElement.textContent = values;
    }

    if (contentDiv.textContent === 'Content of Your Notes') {
        contentDiv.innerHTML = '';
    }

    contentDiv.appendChild(noteElement);
});

download.addEventListener('click', function () {
    const notes = contentDiv.querySelectorAll('h1.heading, h2.subheading, p.paragraph');
    if (notes.length === 0) {
        alert('No notes to download!');
        return;
    }

    const doc = new jsPDF();
    let yPos = 20;

    const tempContainer = contentDiv.cloneNode(true);

    Array.from(tempContainer.children).forEach(child => {
        let fontSize;
        let isBold = false;

        if (child.classList.contains('heading')) {
            fontSize = 20;
            isBold = true;
        } else if (child.classList.contains('subheading')) {
            fontSize = 16;
            isBold = true;
        } else {
            fontSize = 13;
        }

        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(fontSize);

        const textLines = doc.splitTextToSize(child.textContent, 100);

        textLines.forEach(line => {
            if (yPos > 280) {
                doc.addPage();
                yPos = 20;
            }
            doc.text(line, 15, yPos);
            yPos += 7;
        });

        yPos += 5;
    });

    doc.save('my-src/jsPDF.pdf');


});

function change() {
    if (window.matchMedia("(max-width:600px)").matches) {
        heading.textContent = 'Main Heading';
        heading1.innerHTML = 'Sub Heading';
        heading2.textContent = 'Paragraph';
        startlistening1.innerHTML = '<h4>Start<br>(Main)</h4>';
        startlistening2.innerHTML = '<h4>Start<br>(Sub)</h4>';
        para.innerHTML = '<h4>Start<br>(Para)</h4>';
    } else {
        heading.textContent = 'Main Heading For Your Subject';
        heading1.innerHTML = 'Sub Heading For Your Subject<span id="sp1">(Optional)</span>';
        heading2.textContent = 'Paragraph For Your Subject';
        startlistening1.innerHTML = '<h4>Start Recording(Main Heading)</h4>';
        startlistening2.innerHTML = '<h4>Start Recording(Sub Heading)</h4>';
        para.innerHTML = '<h4>Start Recording(Paragraph)</h4>';
    }
}

change();

window.addEventListener('resize', change);

Cleaning.addEventListener('click', () => {

    if(paragraph1.value.trim() !==''){
        paragraph1.value = '';
    }  
    else {    alert('already Empty');

     }
});

const button4 = document.getElementById('b7');

/*speechSynthesis.onvoiceschanged = () => {
  const voices = speechSynthesis.getVoices();
  console.log(voices);
};*/

const utterance1 = new SpeechSynthesisUtterance("no notes for reading");
utterance1.lang = "hi-IN";

button4.addEventListener('click', function (){button();});


function button() {
  const synth = window.speechSynthesis;
  synth.cancel(); 

  const elements = contentDiv.querySelectorAll("h1, h2, h3, h4, h5, h6, p");

  if (elements.length === 2){
    synth.speak(utterance1);
  }
  else{

  let queue = [];

  elements.forEach(element => {
    const text = element.textContent.trim();
    if (text) {
      const utterance = new SpeechSynthesisUtterance(text);

      if (element.tagName.startsWith("H")) {
        utterance.rate = 0.9;
        utterance.pitch = 1.2;
      } else {
        utterance.rate = 1;
        utterance.pitch = 1;
      }

      queue.push(utterance);
    }
  });

  // Speak all queued utterances sequentially
  function speakNext(index) {
    if (index < queue.length) {
      const utterance = queue[index];
      utterance.onend = () => speakNext(index + 1);
      synth.speak(utterance);
    }
  }

  speakNext(0);
}
}



const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");

let redoStack = [];

// Undo last added note
undoBtn.addEventListener("click", () => {
  const notes = contentDiv.querySelectorAll("h1.heading, h2.subheading, p.paragraph");
  if (notes.length === 0) {
    alert("No more notes to undo.");
    return;
  }

  const lastNote = notes[notes.length - 1];
  redoStack.push(lastNote.cloneNode(true));
  lastNote.remove();
});

// Redo last undone note
redoBtn.addEventListener("click", () => {
  if (redoStack.length === 0) {
    alert("Nothing to redo.");
    return;
  }

  const restoredNote = redoStack.pop();
  contentDiv.appendChild(restoredNote);
});
