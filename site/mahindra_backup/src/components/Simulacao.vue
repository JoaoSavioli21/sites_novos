<template>


    <div class="rounded-md flex w-full justify-center relative overflow-hidden botao_div">
        <button
            class="botao-simular inline w-[310px] min-[1900px]:w-[360px] font-medium relative block md:inline text-xl rounded-md text-white bg-red-500 backdrop-blur-sm z-20 h-[40px] min-[1900px]:h-[50px] max-[600px]:w-[250px] transition-all min-[1900px]:text-2xl max-[600px]:font-semibold"
            @click="modalOpen">
            Faça sua simulação
        </button>

    </div>

    <dialog id="my_modal_5" class="modal modal-bottom sm:modal-middle bg-red-900/[0.3]"
        :class="{ 'modal-open': modalOn }">
        <div class="modal-box pt-1 overflow-x-hidden">

            <div class="top-modal">

                <div class="modal-action flex justify-between">
                    <a @click="step_back()" class="cursor-pointer" :class="{ 'opacity-0 pointer-events-none': step1 }">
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

            <div class="modal-steps-secs flex overflow-x-auto relative h-full">

                <form @submit.prevent="step_3" class="flex overflow-x-hidden relative h-full w-full">

                    <div id="step-1-sec" class="w-full flex flex-col relative"
                        :class="[(step2 || step3 ? 'animate__animated animate__fadeOutLeft' : ''), (step1 ? ' animate__animated animate__fadeInLeft  ' : '')]">

                        <div class="text-modal mt-4 h-[140px]">
                            <h3 class="text-lg font-bold">
                                Selecione o <span class="textred500">crédito</span>
                                desejado.
                            </h3>
                            <p class="py-1">Quanto você quer receber?</p>
                        </div>
                        <div class="flex flex-col items-center h-full justify-center">

                            <div class="w-[190px] h-[160px] overflow-hidden">
                                <img :src="imagemAtual" alt="Imagem correspondente ao valor selecionado"
                                    class="w-50 h-50" />
                            </div>

                            <input name="credito" type="range" v-model.number="valor_credito" min="140000" max="500000"
                                value="50000" step="5000" class="range range-xs range-error mt-4" />
                            <div class="flex w-full justify-between">
                                <span>R$140.000,00</span>
                                <span>R$500.000,00</span>
                            </div>
                            <div class="flex w-full items-center justify-center">
                                <div class="px-2 py-1 border-2 rounded-l-lg border-red-500 mt-8 h-[48px]">
                                    <h1 class="text-2xl ">
                                        <span class="font-semibold">R$</span>{{
                                            valor_credito > 50000 ? formatar_valor : '50.000,00'
                                        }}
                                    </h1>
                                </div>
                                <button @click.prevent="step_2()" type="button"
                                    class="mt-8 text-lg px-2 rounded-l-none btn btn-error text-white h-[45px]">
                                    Simular
                                </button>
                            </div>
                        </div>
                    </div>

                    <div v-if="step2" id="step-2-sec" class="flex flex-col w-full -translate-x-[100px] absolute h-full"
                        :class="[(step3 ? 'animate__animated animate__fadeOutLeft' : ''), (returned2 ? 'animate__animated animate__fadeInLeft' : ''), (step2 && !returned2 ? 'animate__animated animate__fadeInRight' : ''), (step1 ? 'animate__animated animate__fadeOutRight' : '')]">

                        <div class="text-modal mt-4">
                            <h3 class="text-lg font-bold">
                                Preencha algumas<span class="textred500"> informações</span>.
                            </h3>
                            <p class="py-1">E te enviaremos a melhor proposta!</p>
                        </div>

                        <div class="px-6 py-2 w-full">
                            <div class="flex flex-wrap">
                                <label class="block form-control w-full">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">Nome*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-red-500 px-3 py-2 rounded-md w-full focus:ring-red-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        name="nome" type="text" v-model="name">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">E-mail*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-red-500 px-3 py-2 rounded-l-md w-full focus:ring-red-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        name="email" type="text" v-model="email">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">Telefone*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] w-full border-red-500 px-3 py-2 rounded-r-md focus:ring-red-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        name="telefone" type="text" :value="phone" @input="updatePhoneNumber"
                                        maxlength="14">
                                </label>

                                <label class="inline form-control w-1/3">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">UF</span>
                                    </div>
                                    <select name="uf" id="uf" v-model="uf" @change="cidades()"
                                        class="block border-[1px] w-full border-red-500 px-3 py-2 rounded-l-md focus:ring-red-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                        <option v-for="estado in estados.estados" :key="estado.sigla"
                                            :value="estado.sigla">
                                            {{ estado.nome }}
                                        </option>
                                    </select>
                                </label>

                                <label class="inline form-control w-2/3">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md"
                                            :class="{ 'text-gray-400': !uf }">Cidade</span>
                                    </div>
                                    <select name="cidade" id="cidade" :disabled="!uf"
                                        :class="{ 'border-gray-400': !uf }"
                                        class="block border-[1px] w-full border-red-500 px-3 py-2 rounded-r-md focus:ring-red-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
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
                                <button :disabled="carregando" :class="{ 'pointer-events-none': carregando }"
                                    type="submit"
                                    class="w-full flex items-center justify-center mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-red-500 hover:bg-red-600 hover:text-white text-red-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                                    <span v-if="carregando" class="loading loading-spinner text-error"></span>
                                    <span v-else>Simular</span>
                                </button>
                            </div>
                        </div>
                    </div>


                    <div id="step-3-sec" class="flex flex-col w-full -translate-x-[100px] absolute h-full z-10"
                        :class="[((step1 || step2) ? 'animate__animated animate__fadeOutLeft' : ''), (step3 ? 'animate__animated animate__fadeInRight' : '')]">

                        <div class="text-modal mt-4">
                            <h3 class="text-3xl font-bold">
                                Sua solicitação de simulação foi<span class="text-red-500"> enviada com sucesso!</span>
                            </h3>
                            <p class="py-1 text-xl">Em até um dia entraremos em contato com informações!</p>
                        </div>
                    </div>

                </form>
            </div>




            <div class="indicators">
                <div class="step-1-indicator w-full relative mt-5" :class="{ 'hidden': step2 || step3 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <span class="relative flex size-4">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full size-4 bg-red-500"></span>
                        </span>
                        <div class="size-4 rounded-full bg-blue-100"></div>
                    </div>
                </div>

                <div class="step-2-indicator w-full relative mt-5" :class="{ 'hidden': step1 || step3 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <div class="size-4 rounded-full bg-red-500"></div>
                        <span class="relative flex size-4">
                            <span
                                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full size-4 bg-red-500"></span>
                        </span>
                    </div>
                </div>

                <div class="step-2-indicator w-full relative mt-5" :class="{ 'hidden': step1 || step2 }">
                    <div class="flex space-x-2 ml-auto mr-auto w-min">
                        <div class="size-4 rounded-full bg-red-500"></div>
                        <div class="size-4 rounded-full bg-red-500"></div>
                    </div>
                </div>

            </div>
        </div>
    </dialog>
</template>

<script>
import json from '@/data.json'
/* global gtag */
// import Captcha from './Captcha.vue';

export default {
    name: 'Simulacao',
    data() {
        return {
            modalOn: false,
            selectedType: "Mahindra",
            step1: true,
            step2: false,
            step3: false,
            returned1: false,
            returned2: false,
            valor_min_sim: 0,
            valor_max_sim: 0,
            valor_credito: 140000,
            credito: 140000,
            uf: '',
            city: '',
            cidades_uf: [],
            sliders: [],
            currentSlider: {},
            estados: json,
            name: '',
            email: '',
            imagens: [
                { limite: 140000, src: require('../assets/img1.png') },
                { limite: 200000, src: require('../assets/img2.jpg') },
                { limite: 250000, src: require('../assets/img3.png') },
                { limite: 350000, src: require('../assets/img4.jpg') },
                { limite: 450000, src: require('../assets/img5.jpeg') },
            ],
            //showSuggestions: false,
            //emailSuggestions: ['@gmail.com', '@hotmail.com', 'outlook.com', '@yahoo.com'],
            phone: '',
            simulationSent: false,
            carregando: false,
            message: '',
            visible: false,
            captchaValid: true
        }
    },
    mounted() {
        /* global RDStationForms */
        this.$nextTick(() => {
            if (typeof RDStationForms !== "undefined") {
                RDStationForms.init();
            }
        });
    },
    components: {
        // Captcha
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
            this.modalOn = true;
        },
        modalClose() {
            this.modalOn = false;
            this.step1 = true;
            this.step2 = false;
            this.step3 = false;
            this.valor_credito = 140000;
            this.credito = 140000;
            this.simulationSent = false;
            this.name = '';
            this.email = '';
            this.phone = '';
            this.uf = '';
            this.city = '';
            this.captchaValid = true;
        },
        step_2() {
            this.step1 = false;
            this.step3 = false;
            this.step2 = true;
            this.returned1 = false;
        },

        //checkEmail() {
        //    this.showSuggestions = this.email.includes('@') && this.email.split('@')[1].length === 0;
        //},
        //selectSuggestion(suggestion) {
        //    this.email = this.email.split('@')[0] + suggestion;
        //    this.showSuggestions = false;
        //},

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

        async fetchSliders() {
            try {
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Slider/Mahindra');
                this.sliders = await response.json();

                const mahindraSlider = this.sliders.find(slider => slider.nome === "Mahindra");
                if (mahindraSlider) {
                    this.currentSlider = mahindraSlider;
                    this.valor_credito = mahindraSlider.minValue;
                }
            } catch (error) {
                console.error('Erro ao buscar sliders:', error);
            }
        },

        step_3() {
            // if (this.captchaValid == false) {
            //     alert("Valide o captcha!");
            //     return;
            // }
            console.log("Entrou step_3")
            if (!this.name || !this.phone || !this.email || !this.uf || !this.city || this.credito === null) {
                this.alertaErro('Por favor, preencha todos os campos obrigatórios.');
                console.log("Erro")
                return;
            }



            this.carregando = true;

            // Captura o valor do tipo selecionado (nome)
            const typeString = this.selectedType || '';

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
                    this.step3 = true;
                    if (typeof gtag === 'function') {
                        gtag('event', 'conversion_event_request_quote', {
                            event_callback: () => {
                                console.log('Evento de conversão enviado com sucesso.');
                            },
                            event_timeout: 2000
                        });
                    } else {
                        console.warn('gtag não está disponível');
                    }

                })
                .catch((error) => {
                    console.error('Error:', error.message);
                })
                .finally(() => {
                    this.carregando = false;
                });

        },

        step_back() {
            if (this.step2) {
                this.step2 = false;
                this.returned1 = true;
                this.step1 = true;
                this.returned2 = false;
            } else if (this.step3) {
                this.step3 = false;
                this.returned1 = false;
                this.returned2 = false;
                this.step2 = true;
            }
        },
        cidades() {
            this.estados.estados.forEach(element => {
                if (element.sigla === this.uf) {
                    this.cidades_uf = element.cidades;
                }
            });
        },
        created() {
            this.fetchSliders();
        },

    },
    computed: {
        formatar_valor() {
            return this.valor_credito.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        },
        imagemAtual() {
            const imagem = this.imagens.find((item, index) => {
                const proximoLimite = this.imagens[index + 1]?.limite;
                return this.valor_credito >= item.limite &&
                    (proximoLimite === undefined || this.valor_credito < proximoLimite);
            });
            return imagem ? imagem.src : '';
        }
    }
}
</script>

<style scoped>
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

.botao-simular:before {
    content: '';
    position: absolute;
    width: 100px;
    height: 140%;
    background-image: linear-gradient(120deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, .8), rgba(255, 255, 255, 0) 70%);
    top: -3px;
    left: -100px;
    animation: shine 3s infinite linear;
    pointer-events: none;
}

@keyframes shine {
    0% {
        left: -100px;
        visibility: hidden;
    }

    20% {
        left: 100%
    }

    100% {
        left: 100%;

    }
}
</style>