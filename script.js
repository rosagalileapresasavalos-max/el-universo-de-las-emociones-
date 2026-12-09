const worlds = [
    {
        id: 'alegria', name: 'Alegría', color: '#f5d36e',
        guide: 'personajes/alegria.png', planet: 'planetas/alegria.png', trophy: 'trofeos/alegria.png',
        victory: 'Has conectado con tu luz interior y aprendido a celebrar las pequeñas y grandes cosas de la vida. La alegría te recuerda lo que te hace vibrar, recarga tu energía y te da el impulso para seguir explorando. ¡Guarda siempre este brillo en tu interior!',
        intro: 'La alegría puede aparecer en momentos grandes y pequeños. Este mundo te invita a reconocerla y compartirla.',
        missions: [
            ['Reconoce la alegría','¿Cuál de estas situaciones podría hacerte sentir alegría?',['Recibir un abrazo de alguien querido','Perder algo importante','Sentirte excluido'],0,'La alegría puede surgir al sentir cariño, conexión o disfrutar algo significativo.'],
            ['Compártela','Tu amiga consiguió algo que le hacía mucha ilusión. ¿Qué puedes hacer?',['Celebrar con ella sinceramente','Decirle que no es importante','Cambiar de tema para hablar de ti'],0,'Celebrar los logros de otras personas también fortalece los vínculos.'],
            ['Guarda el momento','¿Qué ayuda a recordar momentos alegres?',['Agradecer y compartir lo que disfrutaste','Compararte con los demás','Pensar que siempre debes estar feliz'],0,'Puedes valorar los momentos agradables sin exigirte estar feliz todo el tiempo.'],
            ['Misión final: Luz compartida','¿Cuál es una forma saludable de disfrutar la alegría?',['Expresarla respetando cómo se sienten los demás','Obligar a todos a estar felices','Ocultar cualquier otra emoción'],0,'Todas las emociones tienen un lugar; la alegría no tiene que borrar las demás.']
        ]
    },
    {
        id: 'tristeza', name: 'Tristeza', color: '#8bd3f2',
        guide: 'personajes/tristeza.png', planet: 'planetas/tristeza.png', trophy: 'trofeos/tristeza.png',
        victory: 'Te permitiste sentir, pausar y sanar. Has aprendido que llorar y desahogarte no es debilidad, sino una forma de limpiar el alma, procesar lo que duele y abrir espacio para nuevos amaneceres. Tu sensibilidad es tu fortaleza.',
        intro: 'La tristeza puede aparecer cuando perdemos algo, extrañamos o necesitamos apoyo. Aquí aprenderás a escucharla.',
        missions: [
            ['Ponle nombre','Si extrañas a alguien que se fue, ¿qué podrías estar sintiendo?',['Tristeza','Orgullo','Enojo necesariamente'],0,'Ponerle nombre a lo que sientes ayuda a comprender qué necesitas.'],
            ['Busca compañía','Te sientes triste durante el recreo. ¿Qué podrías hacer?',['Acercarte a alguien de confianza','Aislarte porque no debes sentir tristeza','Burlarte de otra persona'],0,'Pedir compañía o apoyo es una forma válida de cuidarte.'],
            ['Date tiempo','¿Qué puedes hacer cuando necesitas llorar?',['Buscar un lugar seguro y permitirte sentir','Avergonzarte por llorar','Decirte que no importa'],0,'Llorar puede ser una manera natural de expresar lo que sentimos.'],
            ['Misión final: Nube que pasa','¿Qué frase muestra autocompasión?',['“Puedo sentir tristeza y merezco cuidado”','“No debería sentir esto”','“Tengo que resolverlo todo a solas”'],0,'Tratarte con amabilidad también importa en los días difíciles.']
        ]
    },
    {
        id: 'miedo', name: 'Miedo', color: '#c3a1ff',
        guide: 'personajes/miedo.png', planet: 'planetas/miedo.png', trophy: 'trofeos/miedo.png',
        victory: 'Miraste de frente a la incertidumbre y avanzaste a pesar de ella. Has descubierto que el miedo no está aquí para detenerte, sino para enseñarte a ser prudente, a cuidarte y a descubrir la valentía que no sabías que tenías.',
        intro: 'El miedo nos alerta cuando percibimos un peligro o una situación incierta. Aprenderás a escucharlo y buscar seguridad.',
        missions: [
            ['Escucha la señal','Vas por una calle oscura y no te sientes seguro. ¿Qué haces?',['Buscar un lugar iluminado y avisar a alguien de confianza','Ignorar la sensación y seguir sin cuidado','Acercarte a una situación que parece peligrosa'],0,'El miedo puede ser una señal útil. Prioriza tu seguridad y pide ayuda.'],
            ['Comprueba con cuidado','Antes de una presentación sientes nervios. ¿Qué podría ayudarte?',['Prepararte y practicar con alguien de confianza','Hacer como si no sintieras nada','Evitar siempre cualquier reto'],0,'Prepararte puede ayudarte a enfrentar situaciones difíciles de forma segura.'],
            ['Pide apoyo','Algo te asusta y no sabes qué hacer. ¿Qué opción es mejor?',['Contárselo a una persona adulta de confianza','Guardarlo aunque estés en peligro','Seguir a alguien desconocido'],0,'Pedir ayuda es una decisión valiente y puede protegerte.'],
            ['Misión final: Faro seguro','¿Qué debemos hacer si el miedo nos avisa de un peligro real?',['Alejarnos y buscar ayuda segura','Acercarnos para demostrar valentía','Ignorar todas las señales'],0,'Ser valiente también significa reconocer el peligro y protegerte.']
        ]
    },
    {
        id: 'ira', name: 'Ira', color: '#ff9878',
        guide: 'personajes/ira.png', planet: 'planetas/ira.png', trophy: 'trofeos/ira.png',
        victory: 'Canalizaste el fuego de tu enojo en fuerza constructiva. Aprendiste a reconocer cuando algo no está bien, a poner límites firmes con respeto y a transformar la frustración en acción positiva para defender lo que valoras.',
        intro: 'La ira puede avisarnos de que algo nos parece injusto o de que un límite fue cruzado. Puedes expresarla sin lastimar.',
        missions: [
            ['Reconoce la señal','Cuando te enojas mucho, ¿qué puede pasar en tu cuerpo?',['Se tensan los músculos o late rápido el corazón','Desaparecen todas las sensaciones','Siempre te quedas dormido'],0,'Notar las señales físicas ayuda a hacer una pausa antes de actuar.'],
            ['Haz una pausa','Alguien toma tus cosas sin permiso. ¿Qué puedes hacer?',['Respirar y decir con firmeza que no te gustó','Golpear a la persona','Romper sus pertenencias'],0,'Puedes expresar el límite con firmeza sin recurrir a la violencia.'],
            ['Habla con respeto','¿Cuál frase comunica enojo de manera respetuosa?',['“Me molestó que tomaras mis cosas sin preguntar”','“Eres una persona horrible”','“Te voy a hacer lo mismo”'],0,'Hablar desde lo que sientes ayuda a resolver el conflicto.'],
            ['Misión final: Fuego bajo control','¿Qué significa manejar la ira?',['Reconocerla y elegir una respuesta que no dañe','Nunca volver a enojarte','Hacer siempre lo primero que se te ocurra'],0,'No se trata de eliminar el enojo, sino de decidir qué hacer con él.']
        ]
    },
    {
        id: 'calma', name: 'Calma', color: '#9fe0b4',
        guide: 'personajes/calma.png', planet: 'planetas/calma.png', trophy: 'trofeos/calma.png',
        victory: 'Encontraste tu centro y aprendiste a respirar en medio del caos. Has descubierto que la paz no es la ausencia de problemas, sino la serenidad interior para afrontarlos. Este refugio de tranquilidad siempre estará dentro de ti.',
        intro: 'La calma es un estado que podemos cultivar. Este mundo te invita a encontrar pausas y recuperar el equilibrio.',
        missions: [
            ['Respira','Cuando necesitas tranquilizarte, ¿qué puedes intentar?',['Respirar lento y con suavidad','Contener el aire hasta sentir dolor','Acelerar la respiración'],0,'Una respiración lenta y cómoda puede ayudarte a hacer una pausa.'],
            ['Encuentra tu espacio','¿Qué lugar puede ayudarte a descansar un momento?',['Un sitio tranquilo y seguro','Un lugar donde te sientes amenazado','Un sitio lleno de conflictos'],0,'Buscar un espacio seguro puede facilitar que te tranquilices.'],
            ['Vuelve al presente','¿Qué ejercicio puede ayudarte a conectar con el presente?',['Notar sonidos, colores y sensaciones a tu alrededor','Pensar que todo saldrá mal','Regañarte por estar nervioso'],0,'Observar con atención el entorno puede ayudarte a centrarte.'],
            ['Misión final: Lago sereno','¿La calma significa que nunca sentirás enojo o tristeza?',['No, puedes sentir distintas emociones y aun así buscar calma','Sí, significa no sentir nada','Sí, significa ocultar lo que sientes'],0,'La calma no elimina las emociones; te ayuda a acompañarlas.']
        ]
    },
    {
        id: 'verguenza', name: 'Vergüenza', color: '#c8b8a8',
        guide: 'personajes/verguenza.png', planet: 'planetas/verguenza.png', trophy: 'trofeos/verguenza.png',
        victory: 'Aceptaste tu vulnerabilidad con compasión y dejaste ir el juicio. Comprendiste que cometer errores y sentirnos expuestos es parte de ser humanos, y que la verdadera aceptación empieza cuando te perdonas y te abrazas tal como eres.',
        intro: 'La vergüenza puede aparecer cuando tememos ser juzgados. Puedes tratarte con amabilidad y recordar que equivocarte es humano.',
        missions: [
            ['Reconoce lo que pasa','Te equivocas al responder frente al grupo. ¿Qué podrías sentir?',['Vergüenza','Alegría obligatoriamente','Calma siempre'],0,'La vergüenza puede aparecer cuando sentimos que otras personas nos observan o juzgan.'],
            ['Háblate bonito','¿Qué puedes decirte después de cometer un error?',['“Estoy aprendiendo; equivocarme no define quién soy”','“Soy un desastre”','“Nunca debo intentarlo otra vez”'],0,'La autocompasión te permite aprender sin atacarte.'],
            ['Pide acompañamiento','Algo te hizo sentir incómodo y no sabes cómo contarlo. ¿Qué ayuda?',['Hablar con alguien de confianza cuando te sientas listo','Culparte por completo','Pensar que no mereces apoyo'],0,'Mereces respeto y apoyo. Puedes buscar a alguien seguro para hablar.'],
            ['Misión final: Brillo propio','¿Qué es importante recordar cuando sientes vergüenza?',['Todas las personas se equivocan y merecen respeto','Debes ser perfecto para que te acepten','Es mejor no pedir ayuda nunca'],0,'Tu valor no depende de hacerlo todo perfecto.']
        ]
    },
    {
        id: 'orgullo', name: 'Orgullo', color: '#f3cf78',
        guide: 'personajes/orgullo.png', planet: 'planetas/orgullo.png', trophy: 'trofeos/orgullo.png',
        victory: 'Reconociste tu valor, tus logros y todo el esfuerzo que te trajo hasta aquí. Aprendiste a celebrar tus pasos con dignidad y humildad, sintiendo sano orgullo de tu historia, de tus batallas superadas y de en quién te estás convirtiendo.',
        intro: 'El orgullo saludable te permite reconocer tu esfuerzo y tus logros sin sentirte superior a los demás.',
        missions: [
            ['Reconoce tu esfuerzo','Terminaste algo que te costó trabajo. ¿Qué puedes hacer?',['Reconocer tu esfuerzo y sentir satisfacción','Decir que los demás no pueden lograrlo','Restarle valor a tu trabajo'],0,'Reconocer tu esfuerzo fortalece una confianza sana.'],
            ['Celebra a otros','Tu compañero también logró una meta. ¿Qué puedes hacer?',['Felicitarlo y alegrarte por su avance','Comparar quién vale más','Burlarte de su logro'],0,'Puedes sentir orgullo propio y reconocer los logros de otras personas.'],
            ['Aprende y crece','¿Pedir ayuda significa que no eres capaz?',['No, pedir ayuda también forma parte de aprender','Sí, significa fracasar','Sí, significa que no tienes talento'],0,'La confianza sana permite reconocer lo que sabes y lo que aún puedes aprender.'],
            ['Misión final: Corona humilde','¿Cómo se ve el orgullo saludable?',['Valorar tus logros sin sentirte superior','Creer que nunca te equivocas','Necesitar ganar siempre'],0,'El orgullo saludable combina confianza, humildad y respeto.']
        ]
    },
    {
        id: 'amor', name: 'Amor', color: '#f2a8cf',
        guide: 'personajes/amor.png', planet: 'planetas/amor.png', trophy: 'trofeos/amor.png',
        victory: 'El destino final de tu viaje: conectar con el afecto, la empatía y la gratitud hacia ti y hacia los demás. Has aprendido que el amor es el puente más fuerte que une todo tu universo emocional y el motor que da sentido a todo.',
        intro: 'El amor se expresa con cuidado, respeto, empatía y límites. También incluye aprender a quererte.',
        missions: [
            ['Cuida los vínculos','¿Cuál es una forma de demostrar cariño?',['Escuchar y respetar a la otra persona','Obligar a alguien a hacer lo que quieres','Ignorar sus límites'],0,'El cariño se demuestra con respeto y atención.'],
            ['Respeta los límites','Una persona no quiere un abrazo. ¿Qué haces?',['Respetar su decisión','Abrazarla de todos modos','Enojarte para cambiar su respuesta'],0,'El afecto siempre debe respetar los límites y el consentimiento.'],
            ['Quiérete también','¿Qué significa cuidarte a ti mismo?',['Reconocer tus necesidades y tratarte con respeto','Aceptar cualquier trato para agradar','No pedir ayuda nunca'],0,'El amor propio incluye cuidar tus necesidades y buscar apoyo.'],
            ['Misión final: Corazón universal','¿Qué construye una relación sana?',['Respeto, confianza, empatía y límites','Control y celos constantes','Miedo a decir lo que piensas'],0,'Las relaciones sanas permiten sentirse respetado y seguro.']
        ]
    }
];

const adviceByWorld = {
    alegria: [
        'Reconoce qué situaciones y personas te hacen sentir feliz.',
        'Comparte tu alegría con los demás mediante palabras amables, gestos y momentos especiales.',
        'Aprende a disfrutar las pequeñas cosas, sin esperar a que todo sea perfecto.',
        'Recuerda que no tienes que estar feliz todo el tiempo; también está bien sentir otras emociones.',
        'Celebra tus logros, incluso aquellos que parecen pequeños.'
    ],
    tristeza: [
        'Permítete llorar o expresar lo que sientes sin avergonzarte.',
        'Identifica qué situación te está causando tristeza y trata de ponerle palabras.',
        'Busca a alguien de confianza con quien puedas hablar; no tienes que afrontar todo en soledad.',
        'Date tiempo para descansar y realizar actividades que te hagan sentir acompañado.',
        'Recuerda que pedir ayuda no es una debilidad y que sentir tristeza no significa que siempre estarás así.'
    ],
    miedo: [
        'Reconoce qué te causa miedo en lugar de fingir que no existe.',
        'Pregúntate si estás ante un peligro real o si estás imaginando algo que podría suceder.',
        'Respira lentamente y busca información cuando una situación te genere incertidumbre.',
        'Enfrenta los retos poco a poco, sin obligarte a hacer algo para lo que todavía no estás preparado.',
        'Recuerda que ser valiente no significa no sentir miedo, sino aprender a actuar con cuidado a pesar de él.'
    ],
    ira: [
        'Identifica las situaciones que hacen que te enojes y las señales que aparecen en tu cuerpo.',
        'Antes de responder, haz una pausa, respira y date tiempo para tranquilizarte.',
        'Expresa lo que te molesta usando palabras respetuosas, sin lastimar ni agredir.',
        'Busca soluciones para el problema en lugar de quedarte atrapado en la discusión.',
        'Recuerda que sentir enojo es válido, pero hacer daño a otras personas no es una forma adecuada de expresarlo.'
    ],
    calma: [
        'Cuando sientas tensión, detente un momento y respira lenta y profundamente.',
        'Organiza tus actividades y date descansos para evitar sentirte abrumado.',
        'Busca espacios y actividades que te ayuden a recuperar la tranquilidad.',
        'Aprende a resolver los problemas uno a la vez, sin querer solucionarlo todo de inmediato.',
        'Recuerda que mantener la calma no significa ignorar los problemas, sino afrontarlos con paciencia y claridad.'
    ],
    verguenza: [
        'Recuerda que todas las personas cometen errores y viven momentos incómodos.',
        'No permitas que una equivocación defina quién eres ni cuánto vales.',
        'Habla contigo mismo con amabilidad, como lo harías con alguien a quien quieres.',
        'Si te equivocas, reconoce lo sucedido, aprende y busca la manera de mejorar.',
        'Atrévete a participar y expresar tus ideas poco a poco, aunque al principio sientas inseguridad.'
    ],
    orgullo: [
        'Reconoce tus esfuerzos y los avances que has conseguido, aunque sean pequeños.',
        'Aprende a sentirte orgulloso de tus capacidades sin compararte constantemente con los demás.',
        'Acepta los elogios y agradece cuando alguien reconoce tu esfuerzo.',
        'Utiliza tus logros como motivación para seguir aprendiendo, no como una razón para sentirte superior.',
        'Recuerda que puedes celebrar tus éxitos y, al mismo tiempo, reconocer que siempre hay algo nuevo por aprender.'
    ],
    amor: [
        'Demuestra cariño mediante acciones, palabras sinceras y tiempo de calidad.',
        'Escucha a los demás con atención e intenta comprender cómo se sienten.',
        'Respeta los límites, las decisiones y los sentimientos de otras personas.',
        'Recuerda que también debes tratarte con cariño, reconocer tus necesidades y cuidar de ti mismo.',
        'Comprende que una relación sana necesita respeto, confianza, comunicación y libertad.'
    ]
};

const SAVE = 'universoEmocionesSave_v2';
let save = JSON.parse(localStorage.getItem(SAVE) || 'null') || { completed: [], levels: {} };
let currentWorld = null, currentMission = 0, questionIndex = 0, answered = false, selected = -1;
let adviceIndex = 0;
let displayedAnswers = [], correctAnswerIndex = -1;
let audio = null, muted = false, volume = .45;
const $ = id => document.getElementById(id);
const screens = ['homeScreen','mapScreen','worldScreen','challengeScreen','completeScreen','galleryScreen'];

function show(id) {
    screens.forEach(s => $(s).classList.toggle('active', s === id));
    $('homeBtn').hidden = id === 'homeScreen';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
function persist() { localStorage.setItem(SAVE, JSON.stringify(save)); }
function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2300);
}
function musicFile() { return 'audio/música.mp3'; }
function playMusic() {
    if (!audio) {
        audio = new Audio(musicFile());
        audio.loop = true;
    }
    audio.volume = muted ? 0 : volume;
    if (audio.paused) audio.play().catch(() => {});
}
function playFx(name) {
    const fx = new Audio(`audio/${name}.mp3`);
    fx.volume = volume;
    fx.play().catch(() => {});
}
function updateSound() {
    if (audio) audio.volume = muted ? 0 : volume;
    $('musicToggle').textContent = muted ? '♪̸' : '♫';
    $('musicToggle').setAttribute('aria-label', muted ? 'Activar música' : 'Silenciar música');
    $('volumeRange').value = Math.round(volume * 100);
    $('volumeValue').textContent = Math.round(volume * 100) + '%';
}
function renderMap() {
    const done = save.completed.length;
    $('progressText').textContent = `${done} de 8 mundos`;
    $('progressBar').style.width = (done / 8 * 100) + '%';
    $('planetMap').innerHTML = worlds.map((w, i) => {
        const unlocked = i === 0 || save.completed.includes(worlds[i - 1].id);
        const complete = save.completed.includes(w.id);
        return `<button class="planet-node ${complete ? 'done' : ''} ${unlocked && !complete ? 'current' : ''}" data-world="${w.id}" ${unlocked ? '' : 'disabled'}><img src="${w.planet}" alt="Planeta ${w.name}"><span class="planet-name">${w.name}</span><span class="node-status">${complete ? 'Mundo completado' : unlocked ? 'Disponible' : '🔒 Bloqueado'}</span></button>`;
    }).join('');
    document.querySelectorAll('[data-world]').forEach(b => b.addEventListener('click', () => openWorld(b.dataset.world, true)));
}
function playWarpTransition(worldName, callback) {
    const overlay = document.createElement('div');
    overlay.className = 'warp-overlay';
    overlay.innerHTML = `<div class="warp-message">Viajando a ${worldName} ✦</div>`;
    document.body.appendChild(overlay);
    setTimeout(() => {
        overlay.remove();
        callback();
    }, 1550);
}
function openWorld(id, withTravel = false) {
    const world = worlds.find(item => item.id === id);
    if (!world) return;

    const worldIndex = worlds.findIndex(item => item.id === id);
    const unlocked = worldIndex === 0 || save.completed.includes(worlds[worldIndex - 1].id);
    if (!unlocked) return;

    currentWorld = world;
    playMusic();
    const done = save.levels[id] || [];

    $('worldContent').innerHTML = `
        <div class="world-layout">
            <div class="world-visual"><img src="${currentWorld.planet}" alt="${currentWorld.name}"></div>
            <div class="guide-card">
                <div class="guide-row">
                    <img src="${currentWorld.guide}" alt="Guía de ${currentWorld.name}">
                    <div><p class="eyebrow">GUÍA DEL PLANETA</p><h2>${currentWorld.name}</h2></div>
                </div>
                <p class="muted">${currentWorld.intro}</p>
                <p class="muted">Completa las tres etapas y la misión final para conseguir el trofeo de este mundo.</p>
                <div class="level-list">
                    ${currentWorld.missions.map((mission, index) => `
                        <button class="level-btn" data-mission="${index}" ${index > 0 && !done.includes(index - 1) ? 'disabled' : ''}>
                            <strong>${index === 3 ? '✦ ' : ''}${mission[0]}</strong>
                            <span>${done.includes(index) ? 'Completada' : index === 3 ? 'Misión final' : 'Etapa ' + (index + 1)}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>`;
    document.querySelectorAll('[data-mission]').forEach(button => {
        button.addEventListener('click', () => startMission(Number(button.dataset.mission)));
    });

    if (withTravel) {
        playWarpTransition(currentWorld.name, () => show('worldScreen'));
    } else {
        show('worldScreen');
    }
}
function startMission(i) {
    currentMission = i;
    questionIndex = 0;
    renderQuestion();
    show('challengeScreen');
}
function renderQuestion() {
    const mission = currentWorld.missions[currentMission];
    answered = false;
    selected = -1;

    displayedAnswers = mission[2].map((text, originalIndex) => ({
        text,
        correct: originalIndex === mission[3]
    }));
    for (let i = displayedAnswers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [displayedAnswers[i], displayedAnswers[j]] = [displayedAnswers[j], displayedAnswers[i]];
    }
    correctAnswerIndex = displayedAnswers.findIndex(answer => answer.correct);

    $('challengeContent').innerHTML = `
        <div class="challenge-wrap">
            <div class="challenge-top"><span>${currentWorld.name} · ${mission[0]}</span><span>Pregunta ${questionIndex + 1} de 1</span></div>
            <div class="challenge-card">
                <p class="eyebrow">DESAFÍO ${currentMission + 1}</p>
                <h2>${mission[0]}</h2>
                <p class="question">${mission[1]}</p>
                <div class="answers">
                    ${displayedAnswers.map((answer, index) => `
                        <button class="answer-btn" data-answer="${index}">${String.fromCharCode(65 + index)}. ${answer.text}</button>
                    `).join('')}
                </div>
                <div class="feedback" id="feedback"></div>
                <div class="challenge-footer"><button id="continueBtn" class="primary-btn" disabled>Comprobar respuesta</button></div>
            </div>
        </div>`;

    document.querySelectorAll('[data-answer]').forEach(button => {
        button.addEventListener('click', () => {
            if (answered) return;
            selected = Number(button.dataset.answer);
            document.querySelectorAll('.answer-btn').forEach(answer => answer.classList.remove('selected'));
            button.classList.add('selected');
            $('continueBtn').disabled = false;
        });
    });
    $('continueBtn').addEventListener('click', checkAnswer);
}
function checkAnswer() {
    const mission = currentWorld.missions[currentMission];
    if (answered) {
        if (selected === correctAnswerIndex) finishMission();
        else renderQuestion();
        return;
    }
    if (selected < 0) return;
    answered = true;
    const buttons = [...document.querySelectorAll('.answer-btn')];
    buttons[correctAnswerIndex].classList.add('correct');
    if (selected === correctAnswerIndex) {
        $('feedback').textContent = '¡Muy bien! ' + mission[4];
        playFx('correcto');
        $('continueBtn').textContent = 'Continuar';
    } else {
        buttons[selected].classList.add('wrong');
        $('feedback').textContent = '¡No pasa nada! Puedes aprender del intento. ' + mission[4];
        playFx('intento');
        $('continueBtn').textContent = 'Intentar de nuevo';
    }
}
function finishMission() {
    const done = save.levels[currentWorld.id] || [];
    if (!done.includes(currentMission)) done.push(currentMission);
    save.levels[currentWorld.id] = done;
    persist();

    if (done.length === 4) {
        if (!save.completed.includes(currentWorld.id)) save.completed.push(currentWorld.id);
        persist();
        showCompletion();
    } else {
        toast('Etapa completada. ¡Sigue explorando!');
        openWorld(currentWorld.id, false);
    }
}
function showCompletion() {
    playFx('trofeo');
    playMusic();

    $('completeContent').innerHTML = `
        <div class="trophy-unlock">
            <p class="eyebrow">✦ ¡NUEVO TROFEO DESBLOQUEADO! ✦</p>
            <h2>¡${currentWorld.name} completado!</h2>
            <div class="trophy-unlock-art">
                <img src="${currentWorld.trophy}" alt="Trofeo de ${currentWorld.name}">
            </div>
            <p class="trophy-unlock-message">¡Felicidades! Has desbloqueado este trofeo.</p>
            <button id="continueAdvice" class="primary-btn">Continuar ✦</button>
        </div>`;

    show('completeScreen');

    $('continueAdvice').addEventListener('click', renderAdviceScreen);
}

function renderAdviceScreen() {
    adviceIndex = 0;
    renderSingleAdvice();
}

function animateGuideCharacter() {
    const character = document.querySelector('.advice-character');
    const stage = document.querySelector('.advice-character-stage');

    if (!character) return;

    // Efectos especiales según cada emoción
    const effects = {
        alegria: ['✦', '✨', '★', '✧'],
        tristeza: ['💧', '✧', '💧', '⋆'],
        miedo: ['!', '✦', '?', '✧'],
        ira: ['✹', '✦', '✹', '⚡'],
        calma: ['✧', '☁', '✦', '⋆'],
        verguenza: ['♡', '✧', '♡', '⋆'],
        orgullo: ['★', '✦', '✧', '★'],
        amor: ['♥', '♡', '♥', '✧']
    };

    const symbols = effects[currentWorld.id] || effects.alegria;

    if (stage) {
        const oldEffects = stage.querySelector('.advice-effects');
        if (oldEffects) oldEffects.remove();

        const container = document.createElement('div');
        container.className = 'advice-effects';

        const positions = [
            [12, 22], [82, 18], [8, 65], [88, 68],
            [25, 8], [72, 8], [18, 85], [80, 85],
            [50, 4], [50, 92]
        ];

        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('span');
            const [x, y] = positions[i];

            particle.textContent = symbols[i % symbols.length];
            particle.className = 'emotion-particle';
            particle.style.left = x + '%';
            particle.style.top = y + '%';
            particle.style.animationDelay = (i * 0.16) + 's';

            container.appendChild(particle);
        }

        stage.appendChild(container);
    }

    // Secuencias de movimiento por personaje
    const movements = {
        alegria: [
            { transform: 'translateY(0) rotate(0) scale(1)' },
            { transform: 'translateY(-35px) rotate(-13deg) scale(1.08)' },
            { transform: 'translateY(0) rotate(12deg) scale(1)' },
            { transform: 'translateY(-28px) rotate(-8deg) scale(1.1)' },
            { transform: 'translateY(0) rotate(8deg) scale(1)' },
            { transform: 'translateY(-20px) rotate(360deg) scale(1.05)' },
            { transform: 'translateY(0) rotate(0) scale(1)' }
        ],

        tristeza: [
            { transform: 'translateY(0) rotate(0) scale(1)' },
            { transform: 'translateY(15px) rotate(-9deg) scale(.95)' },
            { transform: 'translateX(-12px) rotate(-6deg) scale(.93)' },
            { transform: 'translateX(12px) rotate(6deg) scale(.93)' },
            { transform: 'translateY(10px) scale(.95)' },
            { transform: 'translateY(-12px) rotate(4deg) scale(1.02)' },
            { transform: 'translateY(0) rotate(0) scale(1)' }
        ],

        miedo: [
            { transform: 'translateY(0) scale(1)' },
            { transform: 'translateY(-25px) scale(.9)' },
            { transform: 'translateX(-24px) rotate(-9deg) scale(.88)' },
            { transform: 'translateX(22px) rotate(9deg) scale(.9)' },
            { transform: 'translateX(-12px) scale(.92)' },
            { transform: 'translateY(-12px) scale(1.08)' },
            { transform: 'translateY(0) scale(1)' }
        ],

        ira: [
            { transform: 'translateY(0) rotate(0)' },
            { transform: 'translateY(15px) rotate(-12deg)' },
            { transform: 'translateY(-9px) rotate(12deg)' },
            { transform: 'translateX(-13px) rotate(-8deg)' },
            { transform: 'translateX(13px) rotate(8deg)' },
            { transform: 'translateY(12px) rotate(-5deg) scale(1.08)' },
            { transform: 'translateY(-10px) rotate(0) scale(1)' },
            { transform: 'translateY(0) rotate(0)' }
        ],

        calma: [
            { transform: 'translateY(0) rotate(0) scale(1)' },
            { transform: 'translateY(-15px) rotate(5deg) scale(1.02)' },
            { transform: 'translateY(-28px) rotate(-5deg) scale(1.04)' },
            { transform: 'translateY(-15px) rotate(5deg) scale(1.02)' },
            { transform: 'translateY(-25px) rotate(0) scale(1.04)' },
            { transform: 'translateY(0) rotate(0) scale(1)' }
        ],

        verguenza: [
            { transform: 'translateY(0) scale(1)' },
            { transform: 'translateY(15px) scale(.88) rotate(-8deg)' },
            { transform: 'translateX(-20px) scale(.9) rotate(-8deg)' },
            { transform: 'translateX(15px) scale(.94) rotate(8deg)' },
            { transform: 'translateY(-12px) rotate(7deg) scale(1.02)' },
            { transform: 'translateY(-18px) rotate(-5deg) scale(1.04)' },
            { transform: 'translateY(0) rotate(0) scale(1)' }
        ],

        orgullo: [
            { transform: 'translateY(0) scale(1)' },
            { transform: 'translateY(-20px) scale(1.08)' },
            { transform: 'translateX(15px) rotate(8deg) scale(1.05)' },
            { transform: 'translateX(-15px) rotate(-8deg) scale(1.05)' },
            { transform: 'translateY(-25px) rotate(180deg) scale(1.08)' },
            { transform: 'translateY(-12px) scale(1.1)' },
            { transform: 'translateY(0) scale(1)' }
        ],

        amor: [
            { transform: 'translateY(0) rotate(0) scale(1)' },
            { transform: 'translateY(-25px) rotate(-10deg) scale(1.08)' },
            { transform: 'translateY(0) rotate(10deg) scale(1)' },
            { transform: 'translateX(-15px) rotate(-9deg) scale(1.05)' },
            { transform: 'translateX(15px) rotate(9deg) scale(1.05)' },
            { transform: 'translateY(-22px) rotate(360deg) scale(1.1)' },
            { transform: 'translateY(0) rotate(0) scale(1)' }
        ]
    };

    if (typeof character.animate === 'function') {
        character.animate(
            movements[currentWorld.id] || movements.alegria,
            {
                duration: 3400,
                easing: 'ease-in-out',
                iterations: 1,
                fill: 'both'
            }
        );
    }
}

function renderSingleAdvice() {
    const advice = adviceByWorld[currentWorld.id] || [];
    const lastAdvice = adviceIndex === advice.length - 1;

    $('completeContent').innerHTML = `
        <div class="advice-screen">
            <div class="advice-character-area">
                <p class="eyebrow">TU GUÍA TE ACOMPAÑA</p>
                <h2 style="color:${currentWorld.color}">
                    ${currentWorld.name}
                </h2>

                <div class="advice-character-stage">
                    <img
                        class="advice-character advice-${currentWorld.id}"
                        src="${currentWorld.guide}"
                        alt="Personaje de ${currentWorld.name}"
                    >
                </div>

                <p class="advice-character-name">${currentWorld.name}</p>
                <p class="advice-intro">${currentWorld.intro}</p>
            </div>

            <div class="advice-content">
                <p class="eyebrow">CONSEJO ${adviceIndex + 1} DE ${advice.length}</p>
                <h2>Un aprendizaje para ti</h2>

                <div class="advice-progress">
                    ${advice.map((_, index) => `
                        <span class="${index <= adviceIndex ? 'active' : ''}"></span>
                    `).join('')}
                </div>

                <div class="advice-single-tip">
                    <span class="advice-big-number">${adviceIndex + 1}</span>
                    <p>${advice[adviceIndex]}</p>
                </div>

                <button id="nextAdvice" class="primary-btn">
                    ${lastAdvice ? 'Regresar al mapa ✦' : 'Siguiente consejo →'}
                </button>

                ${lastAdvice && save.completed.length === worlds.length ? `
                    <button id="finalCelebration" class="small-btn final-celebration-btn">
                        Ver la celebración de mi universo
                    </button>
                ` : ''}
            </div>
        </div>`

    show('completeScreen');
    animateGuideCharacter(); 

    $('nextAdvice').addEventListener('click', () => {
        if (lastAdvice) {
            renderMap();
            show('mapScreen');
        } else {
            adviceIndex++;
            renderSingleAdvice();
        }
    });

    if ($('finalCelebration')) {
        $('finalCelebration').addEventListener('click', renderFinalCompletion);
    }
}

function renderFinalCompletion() {
    $('completeContent').innerHTML = `
        <div class="final-wrap">
            <p class="eyebrow">HAS RECORRIDO CADA RINCÓN DE TU MUNDO INTERIOR</p>
            <h2>¡Universo conquistado!</h2>
            <p class="muted">Ocho mundos, ocho aprendizajes y un universo lleno de emociones.</p>
            <div class="final-planets">
                ${worlds.map(world => `
                    <div class="final-planet">
                        <img src="${world.planet}" alt="Planeta ${world.name}">
                        <span>${world.name}</span>
                    </div>
                `).join('')}
            </div>
            <div class="final-message">
                Todas las emociones tienen algo que enseñarte. Reconocerlas,
                aceptarlas y expresarlas te ayuda a conocerte, cuidarte y crecer.
                No necesitas sentirte igual todos los días: cada emoción forma
                parte de tu universo y merece ser escuchada.
            </div>
            <button id="finalGallery" class="primary-btn">
                Ver mi colección de trofeos ✦
            </button>
            <button id="finalReturnMap" class="small-btn">
                Regresar al mapa
            </button>
        </div>`;

    show('completeScreen');

    $('finalGallery').addEventListener('click', renderGallery);
    $('finalReturnMap').addEventListener('click', () => {
        renderMap();
        show('mapScreen');
    });
}
function renderGallery() {
    $('trophyGallery').innerHTML = worlds.map(world => {
        const done = save.completed.includes(world.id);
        return `<div class="trophy-item ${done ? '' : 'locked'}"><img src="${world.trophy}" alt="Trofeo ${world.name}"><span>${world.name}</span><small>${done ? 'Conseguido' : 'Por descubrir'}</small></div>`;
    }).join('');
    show('galleryScreen');
}
function goHome() {
    show('homeScreen');
    $('soundPanel').classList.remove('open');
    playMusic();
}

$('homeBtn').addEventListener('click', goHome);
$('startBtn').addEventListener('click', () => {
    playMusic();
    renderMap();
    show('mapScreen');
});
$('galleryBtn').addEventListener('click', renderGallery);
document.querySelectorAll('[data-screen]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.screen === 'mapScreen') renderMap();
    show(button.dataset.screen);
}));
$('challengeBack').addEventListener('click', () => openWorld(currentWorld.id, false));
$('musicToggle').addEventListener('click', () => {
    if (!audio) playMusic();
    muted = !muted;
    updateSound();
    $('soundPanel').classList.toggle('open');
});
$('volumeRange').addEventListener('input', event => {
    volume = Number(event.target.value) / 100;
    updateSound();
});
updateSound()