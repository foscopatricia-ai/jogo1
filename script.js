 const systemsData = {
            digestorio: {
                title: "Sistema Digestório",
                description: "Responsável por transformar os alimentos em nutrientes que o corpo pode absorver e usar como energia.",
                organs: [
                    {
                        name: "Boca",
                        position: { top: "8%", left: "40%" },
                        color: "#FFB6C1",
                        info: "A digestão começa na boca! Aqui, os dentes trituram os alimentos e a saliva inicia a quebra dos carboidratos.",
                        audioText: "A boca é onde tudo começa. Os dentes mastigam e a saliva ajuda a amolecer a comida."
                    },
                    {
                        name: "Esôfago",
                        position: { top: "18%", left: "42%" },
                        color: "#DDA0DD",
                        info: "Tubo muscular que leva o alimento da boca até o estômago através de movimentos chamados peristaltismo.",
                        audioText: "O esôfago é como um tobogã que leva a comida até o estômago."
                    },
                    {
                        name: "Estômago",
                        position: { top: "35%", left: "38%" },
                        color: "#FF69B4",
                        info: "Órgão em forma de bolsa que mistura o alimento com ácidos e enzimas, transformando-o em uma pasta.",
                        audioText: "O estômago é como um liquidificador que mistura e quebra os alimentos."
                    },
                    {
                        name: "Intestino Delgado",
                        position: { top: "50%", left: "42%" },
                        color: "#FFA07A",
                        info: "Órgão longo e enrolado onde acontece a maior parte da absorção de nutrientes para o sangue.",
                        audioText: "O intestino delgado absorve os nutrientes da comida para o corpo usar."
                    },
                    {
                        name: "Intestino Grosso",
                        position: { top: "65%", left: "35%" },
                        color: "#F08080",
                        info: "Absorve água e forma as fezes, eliminando o que o corpo não precisa.",
                        audioText: "O intestino grosso remove a água e prepara o que sobra para sair do corpo."
                    }
                ],
                quiz: [
                    {
                        question: "Onde começa a digestão dos alimentos?",
                        options: ["No estômago", "Na boca", "No intestino", "No esôfago"],
                        correct: 1,
                        feedback: "Isso mesmo! A digestão começa na boca com a mastigação e a ação da saliva."
                    },
                    {
                        question: "Qual órgão absorve a maior parte dos nutrientes?",
                        options: ["Estômago", "Boca", "Intestino delgado", "Intestino grosso"],
                        correct: 2,
                        feedback: "Correto! O intestino delgado é responsável pela maior absorção de nutrientes."
                    }
                ]
            },
            respiratorio: {
                title: "Sistema Respiratório",
                description: "Responsável por captar o oxigênio do ar e eliminar o gás carbônico do corpo.",
                organs: [
                    {
                        name: "Nariz",
                        position: { top: "10%", left: "42%" },
                        color: "#87CEEB",
                        info: "Entrada de ar do corpo. Filtra, aquece e umidifica o ar antes de chegar aos pulmões.",
                        audioText: "O nariz limpa e prepara o ar que respiramos."
                    },
                    {
                        name: "Traqueia",
                        position: { top: "22%", left: "43%" },
                        color: "#4682B4",
                        info: "Tubo que leva o ar da garganta até os brônquios. Protegida por anéis de cartilagem.",
                        audioText: "A traqueia é o caminho do ar até os pulmões."
                    },
                    {
                        name: "Brônquios",
                        position: { top: "35%", left: "40%" },
                        color: "#5F9EA0",
                        info: "Ramificações que levam o ar da traqueia para cada pulmão.",
                        audioText: "Os brônquios dividem o ar para os dois pulmões."
                    },
                    {
                        name: "Pulmões",
                        position: { top: "40%", left: "45%" },
                        color: "#B0E0E6",
                        info: "Órgãos esponjosos onde acontece a troca gasosa: oxigênio entra no sangue e gás carbônico sai.",
                        audioText: "Os pulmões trocam o oxigênio que precisamos pelo gás carbônico."
                    },
                    {
                        name: "Diafragma",
                        position: { top: "58%", left: "42%" },
                        color: "#ADD8E6",
                        info: "Músculo que se contrai e relaxa, permitindo que o ar entre e saia dos pulmões.",
                        audioText: "O diafragma é o músculo que nos ajuda a respirar."
                    }
                ],
                quiz: [
                    {
                        question: "Qual gás nosso corpo precisa do ar?",
                        options: ["Gás carbônico", "Oxigênio", "Nitrogênio", "Hidrogênio"],
                        correct: 1,
                        feedback: "Excelente! Precisamos do oxigênio para as células do corpo funcionarem."
                    },
                    {
                        question: "Onde acontece a troca de gases?",
                        options: ["No nariz", "Na traqueia", "Nos pulmões", "No diafragma"],
                        correct: 2,
                        feedback: "Correto! Nos pulmões o oxigênio passa para o sangue."
                    }
                ]
            },
            circulatorio: {
                title: "Sistema Circulatório",
                description: "Responsável por transportar sangue, oxigênio e nutrientes para todo o corpo.",
                organs: [
                    {
                        name: "Coração",
                        position: { top: "30%", left: "40%" },
                        color: "#FF6B6B",
                        info: "Músculo que bombeia sangue para todo o corpo. Bate cerca de 100 mil vezes por dia!",
                        audioText: "O coração é como uma bomba que nunca para de trabalhar."
                    },
                    {
                        name: "Artérias",
                        position: { top: "35%", left: "30%" },
                        color: "#EE5A6F",
                        info: "Vasos que levam sangue rico em oxigênio do coração para todo o corpo.",
                        audioText: "As artérias levam sangue limpo do coração para o corpo."
                    },
                    {
                        name: "Veias",
                        position: { top: "45%", left: "55%" },
                        color: "#4A90E2",
                        info: "Vasos que trazem sangue de volta ao coração para ser oxigenado novamente.",
                        audioText: "As veias trazem o sangue de volta para o coração."
                    },
                    {
                        name: "Capilares",
                        position: { top: "55%", left: "42%" },
                        color: "#FFB6B9",
                        info: "Vasos muito finos onde acontece a troca de oxigênio e nutrientes com as células.",
                        audioText: "Os capilares são vasinhos bem fininhos que alimentam as células."
                    }
                ],
                quiz: [
                    {
                        question: "Quantas vezes o coração bate por dia aproximadamente?",
                        options: ["10 mil", "50 mil", "100 mil", "500 mil"],
                        correct: 2,
                        feedback: "Perfeito! O coração bate cerca de 100 mil vezes todos os dias!"
                    },
                    {
                        question: "O que as artérias transportam?",
                        options: ["Sangue com oxigênio", "Apenas água", "Ar", "Alimentos"],
                        correct: 0,
                        feedback: "Isso mesmo! As artérias levam sangue rico em oxigênio."
                    }
                ]
            },
            nervoso: {
                title: "Sistema Nervoso",
                description: "Responsável por controlar e coordenar todas as atividades do corpo, dos movimentos aos pensamentos.",
                organs: [
                    {
                        name: "Cérebro",
                        position: { top: "5%", left: "38%" },
                        color: "#FFB6C1",
                        info: "Centro de controle do corpo. Responsável por pensamentos, memórias, emoções e coordenação.",
                        audioText: "O cérebro é como um computador super poderoso que controla tudo."
                    },
                    {
                        name: "Cerebelo",
                        position: { top: "12%", left: "48%" },
                        color: "#DDA0DD",
                        info: "Responsável pelo equilíbrio e coordenação dos movimentos.",
                        audioText: "O cerebelo nos ajuda a manter o equilíbrio e nos mover bem."
                    },
                    {
                        name: "Medula Espinhal",
                        position: { top: "25%", left: "43%" },
                        color: "#E6E6FA",
                        info: "Conecta o cérebro ao resto do corpo, transmitindo mensagens pelos nervos.",
                        audioText: "A medula é como uma estrada que leva mensagens do cérebro pro corpo."
                    },
                    {
                        name: "Nervos",
                        position: { top: "50%", left: "35%" },
                        color: "#FFF0F5",
                        info: "Fios que levam informações entre o cérebro e todas as partes do corpo.",
                        audioText: "Os nervos são como fios que transmitem mensagens rápidas."
                    }
                ],
                quiz: [
                    {
                        question: "Qual órgão controla nossos pensamentos?",
                        options: ["Coração", "Cérebro", "Estômago", "Pulmão"],
                        correct: 1,
                        feedback: "Correto! O cérebro é responsável por tudo que pensamos e sentimos."
                    },
                    {
                        question: "O que os nervos fazem?",
                        options: ["Bombeiam sangue", "Digerem comida", "Transmitem mensagens", "Filtram ar"],
                        correct: 2,
                        feedback: "Exatamente! Os nervos transmitem mensagens muito rapidamente."
                    }
                ]
            },
            urinario: {
                title: "Sistema Urinário",
                description: "Responsável por filtrar o sangue e eliminar resíduos e excesso de água através da urina.",
                organs: [
                    {
                        name: "Rins",
                        position: { top: "40%", left: "35%" },
                        color: "#CD853F",
                        info: "Filtram o sangue, removendo toxinas e excesso de água, formando a urina.",
                        audioText: "Os rins limpam nosso sangue como um filtro de aquário."
                    },
                    {
                        name: "Ureteres",
                        position: { top: "55%", left: "40%" },
                        color: "#DEB887",
                        info: "Tubos que levam a urina dos rins até a bexiga.",
                        audioText: "Os ureteres são tubinhos que levam a urina dos rins até a bexiga."
                    },
                    {
                        name: "Bexiga",
                        position: { top: "70%", left: "42%" },
                        color: "#F4A460",
                        info: "Órgão em forma de bolsa que armazena a urina até o momento de eliminá-la.",
                        audioText: "A bexiga guarda a urina até a gente ir ao banheiro."
                    },
                    {
                        name: "Uretra",
                        position: { top: "82%", left: "43%" },
                        color: "#D2691E",
                        info: "Canal por onde a urina sai do corpo.",
                        audioText: "A uretra é o caminho final da urina para sair do corpo."
                    }
                ],
                quiz: [
                    {
                        question: "O que os rins fazem?",
                        options: ["Digerem comida", "Filtram o sangue", "Batem como o coração", "Respiram"],
                        correct: 1,
                        feedback: "Muito bem! Os rins filtram nosso sangue e eliminam toxinas."
                    },
                    {
                        question: "Onde a urina fica armazenada?",
                        options: ["Nos rins", "No estômago", "Na bexiga", "No fígado"],
                        correct: 2,
                        feedback: "Correto! A bexiga armazena a urina até irmos ao banheiro."
                    }
                ]
            },
            esqueletico: {
                title: "Sistema Esquelético",
                description: "Responsável por sustentar o corpo, proteger órgãos e permitir movimentos.",
                organs: [
                    {
                        name: "Crânio",
                        position: { top: "8%", left: "40%" },
                        color: "#F0E68C",
                        info: "Protege o cérebro, nosso órgão mais importante.",
                        audioText: "O crânio é como um capacete natural que protege o cérebro."
                    },
                    {
                        name: "Costelas",
                        position: { top: "30%", left: "38%" },
                        color: "#EEE8AA",
                        info: "Formam uma gaiola que protege coração e pulmões.",
                        audioText: "As costelas protegem órgãos importantes como o coração."
                    },
                    {
                        name: "Coluna Vertebral",
                        position: { top: "35%", left: "43%" },
                        color: "#BDB76B",
                        info: "Sustenta o corpo e protege a medula espinhal. É formada por várias vértebras.",
                        audioText: "A coluna é como uma pilha de blocos que sustenta nosso corpo."
                    },
                    {
                        name: "Fêmur",
                        position: { top: "60%", left: "38%" },
                        color: "#F5DEB3",
                        info: "Osso mais longo e forte do corpo humano, localizado na coxa.",
                        audioText: "O fêmur é o osso mais forte que temos."
                    },
                    {
                        name: "Articulações",
                        position: { top: "48%", left: "35%" },
                        color: "#FFE4B5",
                        info: "Pontos onde os ossos se encontram, permitindo movimentos.",
                        audioText: "As articulações são como dobradiças que permitem movimentos."
                    }
                ],
                quiz: [
                    {
                        question: "Quantos ossos aproximadamente tem um adulto?",
                        options: ["106", "206", "306", "506"],
                        correct: 1,
                        feedback: "Isso mesmo! Um adulto tem cerca de 206 ossos."
                    },
                    {
                        question: "Qual é o osso mais longo do corpo?",
                        options: ["Crânio", "Costela", "Fêmur", "Coluna"],
                        correct: 2,
                        feedback: "Correto! O fêmur, na coxa, é o maior osso do corpo."
                    }
                ]
            }
        };

        let currentSystem = null;
        let completedSystems = new Set();

        function toggleInstructions() {
            const inst = document.getElementById('instructions');
            inst.classList.toggle('hidden');
        }

        function playIntroAudio() {
            const text = "Bem-vindo ao explorador do corpo humano! Aqui você vai descobrir como funciona cada parte do seu corpo. Escolha um sistema no menu e clique nos órgãos para aprender mais!";
            speakText(text);
        }

        function speakText(text) {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'pt-BR';
                utterance.rate = 0.9;
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(utterance);
            } else {
                alert(text);
            }
        }

        function loadSystem(systemId) {
            currentSystem = systemId;
            const system = systemsData[systemId];
            
            document.querySelectorAll('.system-card').forEach(card => {
                card.classList.remove('active');
            });
            document.querySelector(`[data-system="${systemId}"]`).classList.add('active');
            
            document.getElementById('system-title').innerHTML = `${getSystemIcon(systemId)} ${system.title}`;
            
            const diagram = document.getElementById('body-diagram');
            diagram.innerHTML = '';
            
            const bodyShape = document.createElement('div');
            bodyShape.className = 'body-shape';
            diagram.appendChild(bodyShape);
            
            system.organs.forEach(organ => {
                const organEl = document.createElement('div');
                organEl.className = 'organ';
                organEl.textContent = organ.name;
                organEl.style.cssText = `
                    top: ${organ.position.top};
                    left: ${organ.position.left};
                    background: ${organ.color};
                    border-color: ${organ.color};
                `;
                organEl.onclick = () => showOrganInfo(organ);
                organEl.setAttribute('tabindex', '0');
                organEl.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') showOrganInfo(organ);
                });
                diagram.appendChild(organEl);
            });
            
            document.getElementById('info-panel').innerHTML = `
                <h3>📋 ${system.title}</h3>
                <p>${system.description}</p>
                <button class="btn btn-success" style="margin-top: 15px;" onclick="speakText('${system.description.replace(/'/g, "\\'")}')">🔊 Ouvir descrição</button>
            `;
            
            const activitySection = document.getElementById('activity-section');
            activitySection.classList.remove('hidden');
            loadQuiz(system.quiz);
            
            activitySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function getSystemIcon(systemId) {
            const icons = {
                digestorio: '🍎',
                respiratorio: '🫁',
                circulatorio: '❤️',
                nervoso: '🧠',
                urinario: '💧',
                esqueletico: '🦴'
            };
            return icons[systemId] || '⚙️';
        }

        function showOrganInfo(organ) {
            const infoPanel = document.getElementById('info-panel');
            infoPanel.innerHTML = `
                <h3>🔍 ${organ.name}</h3>
                <p>${organ.info}</p>
                <button class="btn btn-success" style="margin-top: 15px;" onclick="speakText('${organ.audioText.replace(/'/g, "\\'")}')">🔊 Ouvir explicação</button>
            `;
            infoPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function loadQuiz(questions) {
            const container = document.getElementById('quiz-container');
            container.innerHTML = '';
            
            questions.forEach((q, index) => {
                const questionDiv = document.createElement('div');
                questionDiv.className = 'question';
                questionDiv.innerHTML = `
                    <h4>Pergunta ${index + 1}: ${q.question}</h4>
                    <button class="btn" style="margin-top: 10px;" onclick="speakText('${q.question.replace(/'/g, "\\'")}')">🔊 Ouvir pergunta</button>
                    <div class="options" id="options-${index}">
                        ${q.options.map((opt, i) => `
                            <button class="option-btn" onclick="checkAnswer(${index}, ${i}, ${q.correct}, '${q.feedback.replace(/'/g, "\\'")}')">${opt}</button>
                        `).join('')}
                    </div>
                    <div id="feedback-${index}"></div>
                `;
                container.appendChild(questionDiv);
            });
        }

        function checkAnswer(questionIndex, selectedIndex, correctIndex, feedback) {
            const optionsDiv = document.getElementById(`options-${questionIndex}`);
            const buttons = optionsDiv.querySelectorAll('.option-btn');
            const feedbackDiv = document.getElementById(`feedback-${questionIndex}`);
            
            buttons.forEach((btn, i) => {
                btn.disabled = true;
                if (i === correctIndex) {
                    btn.classList.add('correct');
                } else if (i === selectedIndex) {
                    btn.classList.add('incorrect');
                }
            });
            
            if (selectedIndex === correctIndex) {
                feedbackDiv.innerHTML = `<div class="feedback correct">✅ ${feedback}</div>`;
                speakText("Parabéns! Resposta correta! " + feedback);
                completedSystems.add(currentSystem);
                updateProgress();
            } else {
                feedbackDiv.innerHTML = `<div class="feedback incorrect">❌ Não foi dessa vez. Tente novamente! A resposta correta está destacada em verde.</div>`;
                speakText("Ops, não foi dessa vez. A resposta correta é outra. Observe qual ficou verde!");
                setTimeout(() => {
                    buttons.forEach(btn => {
                        if (!btn.classList.contains('correct')) {
                            btn.disabled = false;
                            btn.classList.remove('incorrect');
                        }
                    });
                    feedbackDiv.innerHTML = '';
                }, 3000);
            }
        }

        function updateProgress() {
            const total = Object.keys(systemsData).length;
            const completed = completedSystems.size;
            const percentage = Math.round((completed / total) * 100);
            
            const progressBar = document.getElementById('progress');
            progressBar.style.width = percentage + '%';
            progressBar.textContent = percentage + '%';
            
            document.getElementById('progress-text').textContent = `${completed}/${total} sistemas completados`;
            
            if (completed === total) {
                setTimeout(() => {
                    const congratsMsg = '🎉 Parabéns! Você completou todos os sistemas do corpo humano! Continue explorando para aprender cada vez mais!';
                    alert(congratsMsg);
                    speakText('Parabéns! Você completou todos os sistemas do corpo humano!');
                }, 500);
            }
        }

        // Keyboard accessibility for system cards
        document.querySelectorAll('.system-card').forEach(card => {
            card.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    card.click();
                }
            });
        });