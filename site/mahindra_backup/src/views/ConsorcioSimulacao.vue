<template>
    <section id="ConsorcioSimulacao">
        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>


        <div class="w-full flex justify-center ">
            <div class="lg:w-2/5 flex justify-center flex-col relative overflow-x-hidden overflow-y-hidden">

                <form @submit.prevent="enviaSimulacao">

                    <div class="text-modal mt-8 px-6 bg-white z-[30]">
                        <div class="flex items-center flex-col lg:flex-row">
                            <div v-html="formIcon"></div>

                            <div class="ml-8">
                                <h3 class="text-3xl font-bold lg:mt-0 mt-4">
                                    Simule<span class="text-red-500"> seu plano!</span>
                                </h3>
                                <p class="py-1 text-lg" v-if="!step3">{{ formDesc }}</p>
                            </div>
                        </div>
                    </div>

                    <div class="top-modal bg-white z-[30]">
                        <a @click="step_back()" class="flex cursor-pointer w-fit"
                            :class="{ 'opacity-0 pointer-events-none': step1 || step3 }" :disabled="carregando">
                            <div class="modal-action flex justify-start items-center px-6 w-fit">

                                <img src="../assets/voltar_icon.png" alt="" class="size-[30px]">

                                <span class="ml-2">Voltar</span>
                            </div>
                        </a>
                    </div>

                    <div class="h-[380px] px-6 pb-12 w-full step-1-sec animate__animated bg-white relative z-[30]"
                        :class="[({ 'animate__fadeOutLeft': step2 || step3 }), ({ 'animate__fadeInLeft': returned_to_1 })]">
                        <form>
                            <div class="flex flex-wrap">
                                <label class="block form-control w-full">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">Nome*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-red-500 px-3 py-3 rounded-md w-full focus:ring-red-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" name="nome" v-model="name" maxlength="70">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">E-mail*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] border-red-500 px-3 py-3 rounded-l-md w-full focus:ring-red-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" name="email" v-model="email" maxlength="60">
                                </label>

                                <label class="inline form-control w-1/2">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">Telefone*</span>
                                    </div>
                                    <input
                                        class="block border-[1px] w-full border-red-500 px-3 py-3 rounded-r-md focus:ring-red-600 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                        type="text" name="telefone" :value="phone" @input="updatePhoneNumber"
                                        maxlength="14">
                                </label>

                                <label class="inline form-control w-1/3">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md">UF*</span>
                                    </div>
                                    <select name="uf" id="uf" v-model="uf" @change="cidades()"
                                        class="block border-[1px] w-full border-red-500 px-3 py-3 rounded-l-md focus:ring-red-600 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                        <option v-for="estado in estados.estados" :key="estado.sigla"
                                            :value="estado.sigla">
                                            {{ estado.nome }}
                                        </option>
                                    </select>
                                </label>

                                <label class="inline form-control w-2/3">
                                    <div class="label">
                                        <span class="label-text text-red-500 -mb-2 text-md"
                                            :class="{ 'text-gray-400': !uf }">Cidade*</span>
                                    </div>
                                    <select name="cidade" id="cidade" :disabled="!uf"
                                        :class="{ 'border-gray-400': !uf }"
                                        class="block border-[1px] w-full border-red-500 px-3 py-3 rounded-r-md focus:ring-red-600 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
                                        v-model="city">
                                        <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                            {{ cidade }}
                                        </option>
                                    </select>
                                </label>
                            </div>
                            <div class="flex justify-center">
                                <button type="button"
                                    class="w-full mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-red-500 hover:bg-red-500 hover:text-white text-red-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                                    @click="step_2">
                                    Continuar
                                </button>
                            </div>
                        </form>
                    </div>

                    <div class="h-[380px] overflow-y-hidden px-6 py-2 w-full step-2-sec absolute top-[200px] lg:top-[10px] mt-[200px] z-[20]"
                        :class="[
                            step2 ? 'animate__animated animate__fadeInRight' : '',
                            step3 ? 'animate__animated animate__fadeOutLeft' : '',
                            step1 ? 'animate__animated animate__fadeOutRight' : ''
                        ]">
                        <div class="flex w-full items-center justify-center flex-col mt-6">
                            <h1 class="text-xl md:text-3xl font-bold">Crédito desejado:</h1>
                            <h1 class="text-xl md:text-3xl">
                                <span class="font-semibold"></span>{{ formatar_valor }}
                            </h1>
                        </div>
                        <input type="range" name="credito" v-model.number="valor_credito" :min="valor_min_sim"
                            :max="valor_max_sim" :step="10000" class="range range-md range-error mt-8" />

                        <div class="flex w-full justify-between">
                            <span>{{ valor_min_sim_format || '0,00' }}</span>
                            <span>{{ valor_max_sim_format || '0,00' }}</span>
                        </div>

                        <!-- <label class="inline form-control w-full" v-if="captchaValid == false">
                        <Captcha @captcha-valid="handleCaptchaValid" />
                    </label> -->

                        <div class="flex items-center-center flex-col w-full" v-if="captchaValid == true">
                            <button :disabled="carregando" :class="{ 'pointer-events-none': carregando }" type="submit"
                                class="w-full flex items-center justify-center mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-red-500 hover:bg-red-500 hover:text-white text-red-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                                <span v-if="carregando" class="loading loading-spinner text-error"></span>
                                <span v-else>Simular</span>
                            </button>
                        </div>
                    </div>

                    <div class="mt-8 h-[380px] overflow-y-hidden px-6 py-2 w-full step-3-sec absolute top-[100px] lg:top-[10px] mt-[150px] z-[10]"
                        :class="([step3 ? 'animate__animated animate__fadeInRight' : 'animate__animated animate__fadeOutRight'])">
                        <div class="text-modal mt-4 xl:pt-24">
                            <h3 class="text-3xl font-bold">
                                Sua solicitação de simulação foi<span class="text-red-500"> enviada com sucesso!</span>
                            </h3>
                            <p class="py-1 text-xl">Em até um dia entraremos em contato com informações!</p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>

<script>
import json from '@/data.json';
//import Captcha from '@/components/Captcha.vue';

export default {
    name: "ConsorcioSimulacao",
    props: ['id'],
    data() {
        return {
            carregando: false,
            visible: false,
            step1: true,
            step2: false,
            step3: false,
            returned_to_1: false,
            valor_min_sim: null,
            valor_max_sim: null,
            valor_min_sim_format: '0,00',
            valor_max_sim_format: '0,00',
            valor_credito: 20000,
            message: '',
            formDesc: 'Antes, preencha algumas informações para nos conhecermos melhor.',
            uf: '',
            city: '',
            cidades_uf: [],
            estados: json,
            name: '',
            email: '',
            phone: '',
            typeMapping: {
                7: 'Mahindra'
            },
            captchaValid: true
        }
    },
    components: {
        //Captcha
    },
    mounted() {
        // Quando o componente for montado, chama a função para buscar os limites
        if (this.id) {
            this.fetchSimulationLimits(this.id);
        }
        /* global RDStationForms */
        this.$nextTick(() => {
            if (typeof RDStationForms !== "undefined") {
                RDStationForms.init();
            }
        });
    },
    methods: {
        handleCaptchaValid(isValid) {
            // Atualiza a variável `captchaInvalid` com base na validade do CAPTCHA
            this.captchaValid = isValid;
            if (isValid == false) {
                alert("Captcha Inválido");
            }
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

        cidades() {
            const estado = this.estados.estados.find(e => e.sigla === this.uf);
            this.cidades_uf = estado ? estado.cidades : [];
        },
        alertaErro(erros) {
            if (erros) {
                this.message = erros;
                this.visible = true;
                setTimeout(() => {
                    this.visible = false;
                }, 3000);
            }
        },
        step_2() {
            if (!this.name || !this.phone || !this.email || !this.uf || !this.city) {
                this.alertaErro('Por favor, preencha todos os campos.');
                return;
            }
            this.step1 = false;
            this.formDesc = "Selecione a quantidade de crédito desejada.";
            this.step2 = true;
            this.valor_credito = this.valor_min_sim;
        },
        async fetchSimulationLimits(tipoId) {
            try {
                this.carregando = true;
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Slider/Mahindra');
                if (!response.ok) {
                    throw new Error('Erro ao buscar os limites da simulação.');
                }
                const data = await response.json();
                const selectedType = this.typeMapping[tipoId];

                if (!selectedType) {
                    console.error('Tipo selecionado não encontrado');
                    this.message = 'Tipo de simulação não encontrado.';
                    return;
                }
                const selectedItem = data.find(item => item.nome === selectedType);

                if (selectedItem) {
                    this.valor_min_sim = selectedItem.minValue;
                    this.valor_max_sim = selectedItem.maxValue;
                    this.valor_min_sim_format = this.valor_min_sim !== undefined && this.valor_min_sim !== null
                        ? this.valor_min_sim.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                        : '0,00';
                    this.valor_max_sim_format = this.valor_max_sim !== undefined && this.valor_max_sim !== null
                        ? this.valor_max_sim.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                        : '0,00';
                } else {
                    console.error('Item não encontrado');
                    this.message = 'Não foi possível encontrar o item solicitado.';
                }
            } catch (error) {
                console.error('Erro:', error.message);
                this.message = 'Erro ao carregar os limites de simulação.';
            } finally {
                this.carregando = false;
            }
        },
        enviaSimulacao() {
            this.carregando = true;
            if (!this.name || !this.phone || !this.email || !this.uf || !this.city || this.valor_credito === null) {
                this.alertaErro('Por favor, preencha todos os campos.');
                this.carregando = false;
                return;
            }
            if (this.valor_credito < this.valor_min_sim || this.valor_credito > this.valor_max_sim) {
                this.alertaErro('O valor do crédito está fora do intervalo permitido.');
                this.carregando = false;
                return;
            }
            const typeString = this.typeMapping[this.id] || '';
            const simulationData = {
                name: this.name,
                phone: this.phone,
                email: this.email,
                state: this.uf,
                city: this.city,
                value: this.valor_credito,
                type: typeString
            };
            console.log('Dados enviados:', simulationData);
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
                            this.alertaErro('Ocorreu um erro na solicitação.');
                            console.error('Erro da API:', error);
                            throw new Error(`Erro: ${error.error}`);
                        });
                    }
                    return response.json();
                })
                .then(data => {
                    console.log('Sucesso:', data);
                    this.step1 = false;
                    this.step2 = false;
                    this.step3 = true;
                })
                .catch(error => {
                    console.error('Erro:', error.message);
                    this.alertaErro('Erro ao enviar os dados da simulação.');
                })
                .finally(() => {
                    this.carregando = false;
                });
        },
        step_back() {
            this.returned_to_1 = true;
            this.step1 = true;
            this.step2 = false;
        }
    },
    computed: {
        formatar_valor() {
            return this.valor_credito && !isNaN(this.valor_credito)
                ? this.valor_credito.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                : '0,00';
        },
        formModelo() {
            if (this.id == 1) {
                return ' Máquinas Mahindra'
            }

            return ""
        },
        formIcon() {
            return `<svg width="135px" height="135px" viewBox="-6 -6 36.00 36.00" id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-6, -6), scale(2.25)" fill="#E31837" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><defs><style>.cls-1{fill:none;stroke:#ffffff;stroke-miterlimit:10;stroke-width:1.2;}</style></defs><circle class="cls-1" cx="6.24" cy="17.74" r="4.78"></circle><circle class="cls-1" cx="19.63" cy="19.65" r="2.87"></circle><line class="cls-1" x1="11.02" y1="19.65" x2="16.76" y2="19.65"></line><polyline class="cls-1" points="22.5 19.65 22.5 12 12.94 9.13 11.98 1.48 3.37 1.48 3.37 9.13 1.46 11.04 1.46 17.74"></polyline><line class="cls-1" x1="14.85" y1="1.48" x2="0.5" y2="1.48"></line><line class="cls-1" x1="3.37" y1="9.13" x2="13.89" y2="9.13"></line><path class="cls-1" d="M22.5,5.3h-1a1.92,1.92,0,0,0-1.91,1.92V11"></path></g></svg>`
        }
    }
}
</script>