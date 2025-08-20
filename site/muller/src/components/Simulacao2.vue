<template>

    <div class="rounded-md flex w-full justify-center relative overflow-hidden botao_div">
        <button
            class="max-[600px]:shadow-md botao-simular inline w-[310px] min-[1900px]:w-[360px] font-semibold relative block md:inline text-xl rounded-md text-zinc-800 bg-[#FFB900] backdrop-blur-sm z-20 h-[40px] min-[1900px]:h-[50px] max-[600px]:w-[250px] transition-all min-[1900px]:text-2xl"
            @click="modalOpen">
            Faça sua simulação
        </button>

    </div>


    <dialog id="my_modal_5" class="modal modal-bottom sm:modal-middle bg-sky-950/[0.3]"
        :class="{ 'modal-open': modalOn }">
        <div class="modal-box pt-1 overflow-x-hidden">

            <div class="top-modal">

                <div class="modal-action flex justify-between">
                    <a @click="step_back()" class="cursor-pointer"
                        :class="{ 'opacity-0 pointer-events-none': step1 || step4 }">
                        <img src="../assets/voltar_icon.png" alt="" class="size-[30px]">
                    </a>
                    <form method="dialog">
                        <!-- if there is a button in form, it will close the modal -->
                        <button @click="modalClose">

                            <img src="../assets/close_icon.png" alt="" class="size-[30px]">

                        </button>
                    </form>
                </div>
            </div>

            <div class="modal-steps-secs flex overflow-x-auto relative">

                <div id="step-1-sec" class="w-full flex flex-col relative bg-white z-40 h-[400px]"
                    :class="[(step2 || step3 || step4 ? 'animate__animated animate__fadeOutLeft' : ''), (step1 ? ' animate__animated animate__fadeInLeft  ' : '')]">

                    <div class="text-modal mt-4 lg:px-3">
                        <h3 class="text-lg font-bold">Simule sua <span class="text-sky-500">máquina</span>!</h3>
                        <p class="py-1 text-gray-700">Qual a sua necessidade?</p>
                    </div>

                    <div class="flex flex-col mt-4 lg:p-3 buttons-modal">

                        <div v-for="(slider, index) in sliders" :key="slider.id" @click="step_2(index)"
                            class="w-full h-min flex justify-between rounded-lg px-3 items-center cursor-pointer hover:bg-yellow-100 py-1.5 slider"
                            :class="{ 'animate__animated animate__fadeInRight': modalOn }">

                            <div class="flex space-x-4 items-center">
                                <div class="p-1 rounded-full">
                                    <i>
                                        <img v-if="slider.nome === 'Retroescavadeiras'" src="../assets/retro.svg"
                                            class="w-[30px] h-auto">

                                        <img v-if="slider.nome === 'Compactadores'" src="../assets/compactador.svg"
                                            class="w-[30px] h-auto">

                                        <img v-if="slider.nome === 'Caminhões fora de estrada'"
                                            src="../assets/caminhoes.svg" class="w-[30px] h-auto">
                                    </i>
                                </div>
                                <a class="text-black text-md text-gray-700 text-left"
                                    :class="{ 'modelo_nome animate__animated animate__fadeIn': modalOn }">
                                    {{ slider.nome }}
                                </a>
                            </div>

                            <svg xmlns="http://www.w3.org/2000/svg"
                                :class="{ 'arrow animate__animated animate__fadeIn': modalOn }" width="20" height="20">
                                <path
                                    d="M10 20A10 10 0 1 0 0 10a10 10 0 0 0 10 10zM8.711 4.3l5.7 5.766L8.7 15.711l-1.4-1.422 4.289-4.242-4.3-4.347z" />
                            </svg>
                        </div>
                        <hr v-if="index < sliders.length - 1" />
                    </div>
                </div>


                <div v-if="step2" id="step-2-sec"
                    class="flex flex-col w-full -translate-x-[100px] absolute h-full bg-white z-30"
                    :class="[(step3 || step4 ? 'animate__animated animate__fadeOutLeft' : ''), (returned2 ? 'animate__animated animate__fadeInLeft' : ''), (step2 && !returned2 ? 'animate__animated animate__fadeInRight' : ''), (step1 ? 'animate__animated animate__fadeOutRight' : '')]">

                    <div class="text-modal mt-4">
                        <h3 class="text-lg font-bold">
                            Selecione o <span class="text-sky-500">crédito</span>
                            desejado.
                        </h3>
                        <p class="py-1">Quanto você quer receber?</p>
                    </div>
                    <div class="flex flex-col items-center h-full justify-center">
                        <div class="w-full text-center text-lg font-semibold text-yellow-400 mt-2">
                            {{ this.currentSlider.nome }}
                        </div>

                        <input type="range" v-model.number="valor_credito" :min="currentSlider.minValue"
                            :max="currentSlider.maxValue" :step="10000" class="range range-md range-warning mt-2" />
                        <div class="flex w-full justify-between mt-[5px]">
                            <span>{{ valor_min_sim_format || 'R$0,00' }}</span>
                            <span>{{ valor_max_sim_format || 'R$0,00' }}</span>
                        </div>
                        <div class="flex w-full items-center justify-center">
                            <div class="px-2 py-1 border-2 rounded-l-lg border-yellow-400 mt-8 h-[48px]">
                                <h1 class="text-2xl ">
                                    <span class="font-semibold">R$</span>{{ valor_credito > 70000 ? formatar_valor :
                                        '70.000,00' }}
                                </h1>
                            </div>
                            <button @click.prevent="validarEIrParaStep3" type="button"
                                class="mt-8 text-lg px-2 rounded-l-none btn bg-yellow-400 hover:bg-yellow-400 border-yellow-400 border-1 text-white h-[45px]">
                                Simular
                            </button>
                        </div>
                    </div>
                </div>

                <div id="step-3-sec" class="flex flex-col w-full -translate-x-[100px] absolute h-full bg-white z-20"
                    :class="[((step1 || step2 || step4) ? 'animate__animated animate__fadeOutLeft' : ''), (step3 ? 'animate__animated animate__fadeInRight' : ''), (returned2 ? 'animate__animated animate__fadeOutRight' : '')]">

                    <div class="text-modal mt-4">
                        <h3 class="text-lg font-bold">
                            Preencha algumas<span class="text-sky-500"> informações</span>.
                        </h3>
                        <p class="py-1">E te enviaremos a melhor proposta!</p>
                    </div>

                    <div class="px-6 py-2 w-full">
                        <form @submit.prevent="validarEIrParaStep3">
                            <div class="flex flex-wrap">
                                <label class="block form-control w-full">
                                    <div class="label">
                                        <span class="label-text text-yellow-500 -mb-2 text-md">Nome*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-yellow-500 px-3 py-2 rounded-md w-full focus:ring-yellow-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" v-model="name">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-yellow-500 -mb-2 text-md">E-mail*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-yellow-500 px-3 py-2 rounded-l-md w-full focus:ring-yellow-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" v-model="email">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-yellow-500 -mb-2 text-md">Telefone*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] w-full border-yellow-500 px-3 py-2 rounded-r-md focus:ring-yellow-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" :value="phone" @input="updatePhoneNumber" maxlength="14">
                                </label>

                                <label class="inline form-control w-1/3">
                                    <div class="label">
                                        <span class="label-text text-yellow-500 -mb-2 text-md">UF</span>
                                    </div>
                                    <select name="" id="uf" v-model="uf" @change="cidades()"
                                        class="block border-[1px] w-full border-yellow-500 px-3 py-2 rounded-l-md focus:ring-yellow-600 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                        <option v-for="estado in estados.estados" :key="estado.sigla"
                                            :value="estado.sigla">
                                            {{ estado.nome }}
                                        </option>
                                    </select>
                                </label>

                                <label class="inline form-control w-2/3">
                                    <div class="label">
                                        <span class="label-text text-yellow-500 -mb-2 text-md"
                                            :class="{ 'text-gray-400': !uf }">Cidade</span>
                                    </div>
                                    <select name="" id="cidade" :disabled="!uf" :class="{ 'border-gray-400': !uf }"
                                        class="block border-[1px] w-full border-yellow-500 px-3 py-2 rounded-r-md focus:ring-yellow-600 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
                                        v-model="city">
                                        <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                            {{ cidade }}
                                        </option>
                                    </select>
                                </label>

                                <!-- <label class="inline form-control w-full" v-if="captchaValid == false">
                                    <Captcha @captcha-valid="handleCaptchaValid" />
                                </label> -->

                            </div>
                            <div class="flex justify-center" v-if="captchaValid == true">
                                <button :disabled="carregando" type="button"
                                    class="w-full flex items-center justify-center mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-yellow-400 hover:bg-yellow-400 hover:text-white text-yellow-400 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                                    @click="step_3">
                                    <span v-if="carregando" class="loading loading-spinner text-warning"></span>
                                    <span v-else>Simular</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>



                <div id="step-4-sec" class="flex flex-col w-full -translate-x-[100px] absolute h-full z-10"
                    :class="[((step1 || step2 || step3) ? 'animate__animated animate__fadeOutLeft' : ''), (step4 ? 'animate__animated animate__fadeInRight' : '')]">

                    <div class="text-modal mt-4">
                        <h3 class="text-3xl font-bold">
                            Sua solicitação de simulação foi<span class="text-yellow-500"> enviada com sucesso!</span>
                        </h3>
                        <p class="py-1 text-xl">Em breve entraremos em contato com mais informações!</p>
                    </div>
                    <Concluido v-if="step4" />
                </div>
            </div>

            <div class="indicators">
                <div class="step-1-indicator w-full relative mt-5" :class="{ 'hidden': step2 || step3 || step4 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <span class="relative flex size-4">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75"></span>
                            <span class="relative inline-flex rounded-full size-4 bg-yellow-500"></span>
                        </span>
                        <div class="size-4 rounded-full bg-yellow-100"></div>
                        <div class="size-4 rounded-full bg-yellow-100"></div>
                    </div>
                </div>

                <div class="step-2-indicator w-full relative mt-5" :class="{ 'hidden': step1 || step3 || step4 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                        <span class="relative flex size-4">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full size-4 bg-yellow-500"></span>
                        </span>
                        <div class="size-4 rounded-full bg-blue-100"></div>
                    </div>
                </div>

                <div class="step-2-indicator w-full relative mt-5" :class="{ 'hidden': step1 || step2 || step4 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                        <span class="relative flex size-4">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75"></span>
                            <span class="relative inline-flex rounded-full size-4 bg-yellow-500"></span>
                        </span>
                    </div>
                </div>

                <div class="step-2-indicator w-full relative mt-5" :class="{ 'hidden': step1 || step2 || step3 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min items-center relative">
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                        <div class="size-4 rounded-full bg-yellow-500"></div>
                    </div>
                </div>
            </div>
        </div>
    </dialog>
</template>

<script>
import json from '@/data.json'
import Concluido from './Concluido.vue';
// import Captcha from './Captcha.vue';


export default {
    name: 'Simulacao',
    data() {
        return {
            modalOn: false,
            selectedType: null,
            step1: true,
            step2: false,
            step3: false,
            step4: false,
            valor_min_sim: 0,
            valor_max_sim: 0,
            valor_min_sim_format: '0,00',
            valor_max_sim_format: '0,00',
            returned1: false,
            returned2: false,
            sliders: [],
            currentSlider: {},
            valor_credito: 0, // Inicializando com o valor mínimo
            credito: 0, // Inicializando com o mesmo valor do slider
            uf: '',
            city: '',
            cidades_uf: [],
            estados: json,
            icon_casa: false,
            icon_maq_ind: false,
            icon_maq_agr: false,
            icon_embarc: false,
            icon_carro: false,
            icon_implem: false,
            carregando: false,
            simulationSent: false,
            name: '',
            email: '',
            //showSuggestions: false,
            //emailSuggestions: ['@gmail.com', '@hotmail.com', 'outlook.com', '@yahoo.com'],
            phone: '',
            typeMapping: {
                1: 'compactadores',
                2: 'retroescavadeiras',
                3: 'caminhoes-fora-de-estrada',
            },
            captchaValid: true
        }
    },

    components: {
        Concluido
    },

    methods: {
        // handleCaptchaValid(isValid) {
        //     // Atualiza a variável `captchaInvalid` com base na validade do CAPTCHA
        //     this.captchaValid = isValid;
        //     if (isValid == false) {
        //         alert("Captcha Inválido");
        //     }
        // },
        alertaErro(erros) {
            if (erros) {
                this.message = erros;
                this.visible = true;
                setTimeout(() => {
                    this.visible = false;
                }, 3000);
            }
        },

        modalOpen() {
            if (typeof window.fbq === "function") {
                window.fbq('trackCustom', 'Clique_Simulador')
            }
            this.modalOn = true;
            window.history.replaceState(null, "", "/simulacao/1");
        },

        modalClose() {
            this.resetSteps();
            this.modalOn = false;
            // this.captchaValid = false;
            window.history.replaceState(null, "", "/");
        },

        resetSteps() {
            // Resetando os steps para o estado inicial
            this.step1 = true;
            this.step2 = false;
            this.step3 = false;
            this.step4 = false;

            // Resetando os valores de simulação
            this.name = '';
            this.phone = '';
            this.email = '';
            this.uf = '';
            this.city = '';
            this.credito = 20000; // Voltando ao valor inicial
            this.valor_credito = 20000; // Resetando o valor do slider
            this.selectedType = null;
            this.simulationSent = false;

            // Resetando ícones
            this.icon_casa = false;
            this.icon_maq_ind = false;
            this.icon_maq_agr = false;
            this.icon_embarc = false;
            this.icon_carro = false;
            this.icon_implem = false;

            // Resetando status de carregamento
            this.carregando = false;
        },

        async fetchSliders() {
            try {
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Slider/Muller');
                this.sliders = await response.json();
                this.carregaPixel()
            } catch (error) {
                console.error('Erro ao buscar sliders:', error);
            }
        },

        updateSlider() {
            console.log(this.valor_credito);
        },

        step_2(index) {
            this.currentSlider = this.sliders[index];
            this.valor_credito = this.currentSlider.minValue;
            this.valor_min_sim_format = this.valor_min_sim !== undefined && this.valor_min_sim !== null
                ? this.currentSlider.minValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                : '0,00';
            this.valor_max_sim_format = this.valor_max_sim !== undefined && this.valor_max_sim !== null
                ? this.currentSlider.maxValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                : '0,00';
            this.step1 = false;
            this.step2 = true;
            this.resetIcons(this.currentSlider.id);
            this.selectedType = this.currentSlider.nome;
        },

        resetIcons(id) {
            this.icon_casa = this.icon_maq_ind = this.icon_maq_agr = this.icon_carro = this.icon_embarc = this.icon_implem = false;
            if (id == 1) this.icon_maq_agr = true;
            else if (id == 2) this.icon_maq_ind = true;
            else if (id == 3) this.icon_casa = true;
            else if (id == 4) this.icon_carro = true;
            else if (id == 5) this.icon_embarc = true;
            else if (id == 6) this.icon_implem = true;
        },

        validarEIrParaStep3() {
            this.credito = this.valor_credito;
            this.step1 = false;
            this.step2 = false;
            this.step3 = true;
            window.history.replaceState(null, "", "/simulacao/2");
            this.returned2 = false;
        },

        formatPhoneNumber(value) {
            value = value.replace(/\D/g, '');
            if (value.length <= 10) {
                return value.replace(/^(\d{2})(\d{0,4})(\d{0,4})$/, '($1)$2-$3');
            } else {
                return value.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1)$2-$3');
            }
        },

        updatePhoneNumber(event) {
            const rawValue = event.target.value;
            this.phone = this.formatPhoneNumber(rawValue);
        },

        //checkEmail() {
        //    this.showSuggestions = this.email.includes('@') && this.email.split('@')[1].length === 0;
        //},
        //selectSuggestion(suggestion) {
        //    this.email = this.email.split('@')[0] + suggestion;
        //    this.showSuggestions = false;
        //},


        step_3() {
            // if (this.captchaValid == false) {
            //     alert("Valide o captcha!");
            //     return;
            // }
            if (!this.name || !this.phone || !this.email || !this.uf || !this.city || this.credito === null) {
                this.alertaErro('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            this.carregando = true;

            // Captura o valor do tipo selecionado (nome)
            const typeString = this.selectedType || this.slider.nome || '';

            const simulationData = {
                name: this.name,
                phone: this.phone,
                email: this.email,
                state: this.uf,
                city: this.city,
                value: this.credito,
                type: typeString // Envia o valor de 'slider.nome'
            };

            fetch('https://restrito.consorcioapice.com.br/apisite/Simulation/step3', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(simulationData)
            })
                .then(response => {
                    if (!response.ok) {
                        return response.json().then(error => {
                            this.alertaErro(`Error: ${error.error}`);
                            console.error('Error response:', error);
                            throw new Error(`Error: ${error.error}`);
                        });
                    }
                    return response.json();
                })
                .then(data => {
                    console.log('Success:', data);
                    this.step1 = false;
                    this.step2 = false;
                    this.step3 = false;
                    window.history.replaceState(null, "", "/simulacao/concluida");
                    this.step_4();
                })
                .catch((error) => {
                    console.error('Error:', error.message);
                })
                .finally(() => {
                    this.carregando = false;
                });
        },


        step_4() {
            this.step1 = false;
            this.step2 = false;
            this.step3 = false;
            this.step4 = true;
            this.returned3 = false;
            this.simulationSent = true;
        },

        step_back() {
            if (this.step2) {
                this.step2 = false;
                this.returned1 = true;
                this.step1 = true;
                this.valor_credito = 20000;
                this.credito = 20000;
                this.returned2 = false;
                this.resetIcons();
            } else if (this.step3) {
                this.step3 = false;
                this.returned1 = false;
                this.returned2 = true;
                this.step2 = true;
            }
        },

        cidades() {
            this.estados.estados.forEach(element => {
                if (element.sigla === this.uf) {
                    this.cidades_uf = this.ufnome = element.cidades;
                }
            });
        },

        carregaPixel() {
            // Botões compactador e retroescavadeira
            const botoesProdutos = document.querySelectorAll(".slider")
            console.log("botoesProdutos: ", botoesProdutos)
            if (botoesProdutos.length >= 2) {
                console.log("Acohou")
                // Compactadores = primeiro botão
                botoesProdutos[0].addEventListener("click", function () {
                    if (typeof window.fbq === "function") {
                        window.fbq('trackCustom', 'Formulario_Compactadores')
                    }
                })
                // Retroescavadeiras = segundo botão
                botoesProdutos[1].addEventListener("click", function () {
                    if (typeof window.fbq === "function") {
                        window.fbq('trackCustom', 'Formulario_Retroescavadeiras')
                    }
                })
            }
        }
    },

    created() {
        this.fetchSliders();
    },

    computed: {
        formatar_valor() {
            return this.valor_credito.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
    }
}
</script>


<style scoped>
dialog {
    font-family: "Montserrat", serif;
}

.buttons-modal img {
    filter: brightness(0) saturate(100%) invert(74%) sepia(32%) saturate(4028%) hue-rotate(6deg) brightness(101%) contrast(102%);
}

.modelo-botoes i {
    filter: brightness(0) saturate(100%) invert(41%) sepia(83%) saturate(4371%) hue-rotate(179deg) brightness(93%) contrast(98%);
}

.arrow,
.modelo_nome {
    animation-delay: 1.1s;
}

#maquina-industrial {
    animation-delay: 0.1s;
}

#imovel {
    animation-delay: 0.17s;
}

#veiculo {
    animation-delay: 0.24s;
}

#embarcacao {
    animation-delay: 0.31s;
}

#step-1-sec,
#step-2-sec {
    animation-duration: 0.5s;
    scroll-snap-align: start;
    flex-shrink: 0;
}


.modal-steps-secs {
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}

.botao-simular {
    position: relative;
    overflow: hidden;
}

.botao-simular:hover {
    -webkit-box-shadow: 0px 0px 29px 0px rgba(255, 255, 255, 1);
    -moz-box-shadow: 0px 0px 29px 0px rgba(255, 255, 255, 1);
    box-shadow: 0px 0px 29px 0px rgba(255, 255, 255, 1);
}

.botao-simular:before {
    content: '';
    position: absolute;
    width: 100px;
    height: 100%;
    background-image: linear-gradient(120deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, .8), rgba(255, 255, 255, 0) 70%);
    top: 0;
    left: -100px;
    animation: shine 3s infinite linear;
}

.botao_div:hover .img_div img {
    animation: gira 0.3s;
    animation-fill-mode: forwards;
}

@keyframes gira {
    0% {
        width: 100%;
    }

    50% {
        width: 0%;
    }

    100% {
        width: 100%;
    }
}

@keyframes shine {
    0% {
        left: -100px
    }

    20% {
        left: 100%
    }

    100% {
        left: 100%
    }
}

.loader {
    border: 3px solid rgb(59 130 246 / 0.5);
    border-radius: 50%;
    border-left-color: transparent;
    width: 1em;
    height: 1em;
    animation: spin 1s linear infinite;
    display: inline-block;
    vertical-align: middle;
    margin-right: 8px;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/*.suggestions-list {
    border: 1px solid #ccc;
    list-style: none;
    padding: 0;
    margin-top: 5px;
}

    .suggestions-list li {
        padding: 5px;
        cursor: pointer;
    }

        .suggestions-list li:hover {
            background-color: #f0f0f0;
        }*/
</style>