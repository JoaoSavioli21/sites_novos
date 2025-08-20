<template>
    <div class="captcha-container">
        <span class="w-full text-left font-medium">Preencha o Captcha para continuar</span>
        <div class="flex md:flex-row flex-col w-full justify-center mt-2">

            <div class="flex">
                <button class="reload-captcha-button rounded-l-md">
                    <svg @click="generateCaptcha" class="p-[10px]" width="45px" height="45px" viewBox="0 0 24 24"
                        fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"
                        stroke-width="0.00024000000000000003">
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                        <g id="SVGRepo_iconCarrier">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M13.7071 1.29289C14.0976 1.68342 14.0976 2.31658 13.7071 2.70711L12.4053 4.00896C17.1877 4.22089 21 8.16524 21 13C21 17.9706 16.9706 22 12 22C7.02944 22 3 17.9706 3 13C3 12.4477 3.44772 12 4 12C4.55228 12 5 12.4477 5 13C5 16.866 8.13401 20 12 20C15.866 20 19 16.866 19 13C19 9.2774 16.0942 6.23349 12.427 6.01281L13.7071 7.29289C14.0976 7.68342 14.0976 8.31658 13.7071 8.70711C13.3166 9.09763 12.6834 9.09763 12.2929 8.70711L9.29289 5.70711C9.10536 5.51957 9 5.26522 9 5C9 4.73478 9.10536 4.48043 9.29289 4.29289L12.2929 1.29289C12.6834 0.902369 13.3166 0.902369 13.7071 1.29289Z"
                                fill="#ffffff"></path>
                        </g>
                    </svg>
                </button>
                <canvas ref="captchaCanvas" class="captcha-text"></canvas>
            </div>

            <div class="flex secao-valida">
                <input v-model="userInput" placeholder="Digite o código" class="captcha-input" />
                <button @click="validateCaptcha" class="captcha-button rounded-r-md">Validar</button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "captcha",
    data() {
        return {
            captchaText: '',
            userInput: '',
        };
    },
    mounted() {
        this.generateCaptcha();
    },
    methods: {
        generateCaptcha() {
            const canvas = this.$refs.captchaCanvas;
            const ctx = canvas.getContext('2d');

            // Defina as novas dimensões
            canvas.width = 170;
            canvas.height = 40;  // altura maior

            // Cor de fundo
            ctx.fillStyle = '#f0f0f0';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Texto aleatório e transformando em maiúsculas
            this.captchaText = Math.random().toString(36).substring(2, 7).toUpperCase(); // Gera texto aleatório em maiúsculas

            // Ajuste de alinhamento para centralizar horizontalmente
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';  // Centraliza verticalmente

            // Posições para centralizar o texto
            const textStartX = canvas.width / 1.8;  // Centraliza horizontalmente
            const textStartY = canvas.height / 2; // Centraliza verticalmente

            // Estilos para o texto (agora todas as letras são pretas e mais grossas)
            const fontStyles = ['Arial', 'Verdana', 'Courier', 'Georgia'];
            const fontWeight = 'bold';  // Deixa o texto mais grosso

            // Desenhando o texto com variações de fontes e rotação aleatória
            for (let i = 0; i < this.captchaText.length; i++) {
                const x = textStartX + (i - this.captchaText.length / 2) * 30; // Espalha os caracteres de forma centralizada
                const y = textStartY + Math.random() * 10; // Pequeno ruído na posição Y

                // Aplica a rotação aleatória
                ctx.save();
                ctx.translate(x, y); // Translada para a posição do texto
                ctx.rotate((Math.random() - 0.5) * Math.PI / 6);  // Rotaciona aleatoriamente entre -30 e +30 graus

                // Aplica o estilo da fonte e da cor
                ctx.font = `${fontWeight} ${Math.floor(Math.random() * 10) + 20}px ${fontStyles[Math.floor(Math.random() * fontStyles.length)]}`;
                ctx.fillStyle = 'black'; // Cor preta para o texto

                // Desenha o texto com variação de posição Y para ruído
                ctx.fillText(this.captchaText[i], 0, 0);

                ctx.restore();  // Restaura o estado do canvas
            }

            // Adicionar linhas aleatórias para aumentar a complexidade
            ctx.strokeStyle = '#ccc';
            ctx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.stroke();
            }

            // Adicionar ruído de pontos no fundo
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            for (let i = 0; i < 100; i++) {
                ctx.beginPath();
                ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, 2 * Math.PI);
                ctx.fill();
            }

        },
        validateCaptcha() {
            const isValid = this.userInput.toUpperCase() === this.captchaText;
            this.$emit('captcha-valid', isValid);

        },
    },
};
</script>

<style scoped>
.captcha-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
}

.captcha-input {
    margin-top: 10px;
    padding: 8px;
    width: 200px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.captcha-button {
    margin-top: 10px;
    padding: 10px 20px;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.captcha-button:hover {
    background-color: #45a049;
}

canvas {
    border: 2px solid #ddd;
    border-radius: 4px;
}

.captcha-input {
    height: 45px;
    border-radius: 0 !important;
    width: 130px !important;
    margin-top: 0 !important;
}

.captcha-input:focus {
    border-color: #E31837 !important;
    outline: none !important;
}

.captcha-button {
    height: 45px !important;
    padding-left: 10px;
    padding-right: 10px;
    border-top-left-radius: 0%;
    border-bottom-left-radius: 0%;
    margin-top: 0 !important;
    background-color: #E31837;
}

.reload-captcha-button {

    background-color: #E31837;
}

.captcha-text {
    border-radius: 0 !important;
}

@media (max-width: 768px) {

    .captcha-button {
        height: 45px !important;
        padding-left: 10px;
        padding-right: 10px;
        border-top-left-radius: 0%;
        border-bottom-left-radius: 0%;
        margin-top: 0 !important;
        background-color: #E31837;
    }

    .captcha-text {
        width: 100% !important;
        height: 45px;
    }

    .reload-captcha-button {

        background-color: #E31837;
    }

    .captcha-input {
        height: 45px;
        width: 100% !important;
    }

    .secao-valida {
        margin-top: 10px;
    }
}
</style>