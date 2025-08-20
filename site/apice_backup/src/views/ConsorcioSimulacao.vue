<template>
    <section id="ConsorcioSimulacao">
        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>
        <div
            class="w-full bg-white flex justify-start px-4 sm:px-60 px-8 items-end h-[210px] min-[1900px]:h-[250px] border-b-2 border-gray-200">
            <router-link to="/consorcios">
                <a class="cursor-pointer ">
                    <svg xmlns="http://www.w3.org/2000/svg" class="size-[40px] sm:size-[50px]  mb-[59px] sm:mb-[52px]"
                        viewBox="0 0 24 24">
                        <path
                            d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                        <path
                            d="m12.707 8.707-1.414-1.414L6.586 12l4.707 4.707 1.414-1.414L10.414 13H16v-2h-5.586l2.293-2.293z" />
                    </svg>
                </a>
            </router-link>
            <h1
                class="text-3xl sm:text-4xl font-extrabold gradiente_cinza text-gray-700 mb-[50px] ml-4 sm:ml-8 text-center py-2">
                Produtos
            </h1>
        </div>

        <div class="w-full flex justify-center ">
            <div class="lg:w-2/5 flex justify-center flex-col relative overflow-x-hidden overflow-y-hidden">

                <div class="text-modal mt-8 px-6 bg-white z-[30]">
                    <div class="flex items-center flex-col lg:flex-row">
                        <div v-html="formIcon"></div>

                        <div class="ml-8">
                            <h3 class="text-3xl font-bold lg:mt-0 mt-4">
                                Simule<span class="text-sky-400">{{ formModelo }}</span>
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
                                    <span class="label-text text-sky-400 -mb-2 text-md">Nome*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-400 px-3 py-3 rounded-md w-full focus:ring-sky-500 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" v-model="name" maxlength="70">
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-400 -mb-2 text-md">E-mail*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-400 px-3 py-3 rounded-l-md w-full focus:ring-sky-500 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" v-model="email" maxlength="60">
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-400 -mb-2 text-md">Telefone*</span>
                                </div>
                                <input
                                    class="block border-[1px] w-full border-sky-400 px-3 py-3 rounded-r-md focus:ring-sky-500 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" :value="phone" @input="updatePhoneNumber" maxlength="14">
                            </label>

                            <label class="inline form-control w-1/3">
                                <div class="label">
                                    <span class="label-text text-sky-400 -mb-2 text-md">UF*</span>
                                </div>
                                <select name="" id="uf" v-model="uf" @change="cidades()"
                                    class="block border-[1px] w-full border-sky-400 px-3 py-3 rounded-l-md focus:ring-sky-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                    <option v-for="estado in estados.estados" :key="estado.sigla" :value="estado.sigla">
                                        {{ estado.nome }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-2/3">
                                <div class="label">
                                    <span class="label-text text-sy-400 -mb-2 text-md"
                                        :class="{ 'text-gray-400': !uf }">Cidade*</span>
                                </div>
                                <select name="" id="cidade" :disabled="!uf" :class="{ 'border-gray-400': !uf }"
                                    class="block border-[1px] w-full border-sky-400 px-3 py-3 rounded-r-md focus:ring-sky-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
                                    v-model="city">
                                    <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                        {{ cidade }}
                                    </option>
                                </select>
                            </label>
                        </div>
                        <div class="flex justify-center">
                            <button type="button"
                                class="w-full mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-sky-400 hover:bg-sky-400 hover:text-white text-sky-400 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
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
                        <h1 class="text-3xl font-bold">Crédito desejado:</h1>
                        <h1 class="text-3xl">
                            <span class="font-semibold"></span>{{ formatar_valor }}
                        </h1>
                    </div>
                    <input type="range" v-model.number="valor_credito" :min="valor_min_sim" :max="valor_max_sim"
                        :step="10000" class="range range-md range-info mt-8" />

                    <div class="flex w-full justify-between">
                        <span>{{ valor_min_sim_format || '0,00' }}</span>
                        <span>{{ valor_max_sim_format || '0,00' }}</span>
                    </div>


                    <!-- <label class="inline form-control w-full flex justify-center" v-if="captchaValid == false">
                        <Captcha @captcha-valid="handleCaptchaValid" />
                    </label> -->


                    <div class="flex items-center-center flex-col w-full" v-if="captchaValid">
                        <button :disabled="carregando" :class="{ 'pointer-events-none': carregando }" type="button"
                            class="w-full flex items-center justify-center mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-sky-400 hover:bg-blue-600 hover:text-white text-sky-400 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                            @click="enviaSimulacao">
                            <span v-if="carregando" class="loading loading-spinner text-info"></span>
                            <span v-else>Simular</span>
                        </button>
                    </div>
                </div>

                <div class="mt-8 h-[380px] overflow-y-hidden px-6 py-2 w-full step-3-sec absolute top-[100px] lg:top-[10px] mt-[150px] z-[10]"
                    :class="([step3 ? 'animate__animated animate__fadeInRight' : 'animate__animated animate__fadeOutRight'])">
                    <div class="text-modal mt-4 xl:pt-24">
                        <h3 class="text-3xl font-bold">
                            Sua solicitação de simulação foi<span class="text-sky-400"> enviada com sucesso!</span>
                        </h3>
                        <p class="py-1 text-xl">Em até um dia entraremos em contato com informações!</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script>
// import Captcha from '@/components/Captcha.vue';
import json from '@/data.json';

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
                1: 'Máquinas Agrícolas',
                2: 'Máquinas Industriais',
                3: 'Implementos Rodoviários',
                4: 'Embarcações',
                5: 'Imóveis',
                6: 'Veículos'
            },
            captchaValid: true
        }
    },
    mounted() {
        // Quando o componente for montado, chama a função para buscar os limites
        if (this.id) {
            this.fetchSimulationLimits(this.id);
        }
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
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Slider');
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
                    window.history.replaceState(null, "", "/simulacao/concluida");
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
                return ' Máquinas Agrícolas'
            } else if (this.id == 2) {
                return " Máquinas Industriais"
            } else if (this.id == 3) {
                return " Implementos Rodoviários"
            } else if (this.id == 4) {
                return " Embarcações"
            } else if (this.id == 5) {
                return " Imóveis"
            } else if (this.id == 6) {
                return " Veículos"
            }

            return ""
        },
        formIcon() {
            if (this.id == 1) return `<svg width="135px" height="135px" viewBox="-6 -6 36.00 36.00" id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-6, -6), scale(2.25)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><defs><style>.cls-1{fill:none;stroke:#ffffff;stroke-miterlimit:10;stroke-width:1.2;}</style></defs><circle class="cls-1" cx="6.24" cy="17.74" r="4.78"></circle><circle class="cls-1" cx="19.63" cy="19.65" r="2.87"></circle><line class="cls-1" x1="11.02" y1="19.65" x2="16.76" y2="19.65"></line><polyline class="cls-1" points="22.5 19.65 22.5 12 12.94 9.13 11.98 1.48 3.37 1.48 3.37 9.13 1.46 11.04 1.46 17.74"></polyline><line class="cls-1" x1="14.85" y1="1.48" x2="0.5" y2="1.48"></line><line class="cls-1" x1="3.37" y1="9.13" x2="13.89" y2="9.13"></line><path class="cls-1" d="M22.5,5.3h-1a1.92,1.92,0,0,0-1.91,1.92V11"></path></g></svg>`

            if (this.id == 2) return `<svg version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-3.2 -3.2 38.40 38.40" xml:space="preserve" width="135px" height="135px" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-3.2, -3.2), scale(2.4)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css"> .st0{fill:none;stroke:#ffffff;stroke-width:1.248;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10;} .st1{fill:none;stroke:#ffffff;stroke-width:1.248;stroke-linejoin:round;stroke-miterlimit:10;} .st2{fill:none;stroke:#ffffff;stroke-width:1.248;stroke-linecap:round;stroke-miterlimit:10;} </style> <line class="st0" x1="3" y1="11" x2="3" y2="14"></line> <path class="st0" d="M18,18l-1.7-8.3c-0.2-1-1-1.7-2-1.7H11c-1.1,0-2,0.9-2,2v4"></path> <path class="st0" d="M31,26h-5.6c-0.9,0-1.8-0.4-2.4-1l0,0c-0.6-0.6-1-1.5-1-2.4V17l8,9"></path> <circle class="st0" cx="4" cy="23" r="3"></circle> <circle class="st0" cx="16" cy="23" r="3"></circle> <polyline class="st0" points="19,8 12,8 12,15 "></polyline> <line class="st0" x1="13.2" y1="22" x2="6.8" y2="22"></line> <path class="st0" d="M1.5,21.3C1.2,21,1,20.5,1,20v-4c0-1.1,0.9-2,2-2h6l9,4h4"></path> </g></svg>`

            if (this.id == 3) return `<svg fill="#38BDF8" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="135px" height="135px" viewBox="-91.54 -91.54 664.89 664.89" xml:space="preserve" stroke="#38BDF8" stroke-width="0.00481815"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-91.54, -91.54), scale(41.555625)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#ffffff" stroke-width="62.63595"> <g> <g> <path d="M0,288.732h381.769c14.812,14.611,28.598,30.48,34.652,50.79c0.092,0.321,0.244,0.589,0.361,0.882 c0.067,5.049,0.1,10.103,0.16,15.156h-15.594c-6.5,0-11.773,5.266-11.773,11.773s5.273,11.778,11.773,11.778h41.217 c6.5,0,11.773-5.271,11.773-11.778s-5.273-11.773-11.773-11.773h-5.983c-0.136-22.281-0.497-44.551-0.705-66.82h45.938V100.752H0 V288.732z M416.253,288.732c0.032,3.158,0.06,6.308,0.092,9.458c-2.452-3.219-4.997-6.393-7.666-9.458H416.253z"></path> <path d="M75.292,298.92c22.684,0,41.076,18.39,41.076,41.067c0,22.694-18.392,41.076-41.076,41.076 c-22.68,0-41.072-18.382-41.072-41.076C34.219,317.31,52.611,298.92,75.292,298.92z"></path> <path d="M163.435,298.92c22.686,0,41.074,18.39,41.074,41.067c0,22.694-18.388,41.076-41.074,41.076 c-22.68,0-41.072-18.382-41.072-41.076C122.363,317.31,140.754,298.92,163.435,298.92z"></path> </g> </g> </g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M0,288.732h381.769c14.812,14.611,28.598,30.48,34.652,50.79c0.092,0.321,0.244,0.589,0.361,0.882 c0.067,5.049,0.1,10.103,0.16,15.156h-15.594c-6.5,0-11.773,5.266-11.773,11.773s5.273,11.778,11.773,11.778h41.217 c6.5,0,11.773-5.271,11.773-11.778s-5.273-11.773-11.773-11.773h-5.983c-0.136-22.281-0.497-44.551-0.705-66.82h45.938V100.752H0 V288.732z M416.253,288.732c0.032,3.158,0.06,6.308,0.092,9.458c-2.452-3.219-4.997-6.393-7.666-9.458H416.253z"></path> <path d="M75.292,298.92c22.684,0,41.076,18.39,41.076,41.067c0,22.694-18.392,41.076-41.076,41.076 c-22.68,0-41.072-18.382-41.072-41.076C34.219,317.31,52.611,298.92,75.292,298.92z"></path> <path d="M163.435,298.92c22.686,0,41.074,18.39,41.074,41.067c0,22.694-18.388,41.076-41.074,41.076 c-22.68,0-41.072-18.382-41.072-41.076C122.363,317.31,140.754,298.92,163.435,298.92z"></path> </g> </g> </g></svg>`

            if (this.id == 4) return `<svg fill="#ffffff" height="135px" width="135px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-51.2 -51.2 614.40 614.40" xml:space="preserve" stroke="#ffffff" stroke-width="0.0051200099999999995"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-51.2, -51.2), scale(38.4)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M506.197,217.801c-4.864-5.931-12.126-9.37-19.797-9.37h-85.12l-57.933-84.062l-21.103,14.524l47.923,69.538H153.6v-51.2 c0-14.14-11.46-25.6-25.6-25.6H25.6c-14.14,0-25.6,11.46-25.6,25.6v204.8c0,14.14,11.46,25.6,25.6,25.6h307.2 c117.854,0,168.422-97.186,178.705-148.582C513.007,231.531,511.061,223.732,506.197,217.801z M25.6,157.232H128v51.2H25.6 V157.232z M332.8,362.032c-102.4,0-307.2,0-307.2,0v-76.8h440.141C445.013,320.875,405.393,362.032,332.8,362.032z M478.182,259.632H25.6v-25.6H128h358.4C486.4,234.032,484.173,244.664,478.182,259.632z"></path> </g> </g> </g></svg>`

            if (this.id == 5) return `<svg width="135px" height="135px" viewBox="-2.4 -2.4 28.80 28.80" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-2.4, -2.4), scale(1.7999999999999998)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M5 9.77746V16.2C5 17.8802 5 18.7203 5.32698 19.362C5.6146 19.9265 6.07354 20.3854 6.63803 20.673C7.27976 21 8.11984 21 9.8 21H14.2C15.8802 21 16.7202 21 17.362 20.673C17.9265 20.3854 18.3854 19.9265 18.673 19.362C19 18.7203 19 17.8802 19 16.2V5.00002M21 12L15.5668 5.96399C14.3311 4.59122 13.7133 3.90484 12.9856 3.65144C12.3466 3.42888 11.651 3.42893 11.0119 3.65159C10.2843 3.90509 9.66661 4.59157 8.43114 5.96452L3 12" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>`

            if (this.id == 6) return `<svg width="135px" height="135px" viewBox="-2.4 -2.4 28.80 28.80" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"><path transform="translate(-2.4, -2.4), scale(1.7999999999999998)" fill="#38BDF8" d="M9.166.33a2.25 2.25 0 00-2.332 0l-5.25 3.182A2.25 2.25 0 00.5 5.436v5.128a2.25 2.25 0 001.084 1.924l5.25 3.182a2.25 2.25 0 002.332 0l5.25-3.182a2.25 2.25 0 001.084-1.924V5.436a2.25 2.25 0 00-1.084-1.924L9.166.33z" strokewidth="0"></path></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M8.71454 16.826C8.7177 17.7092 8.20137 18.5073 7.40665 18.8476C6.61193 19.1878 5.6956 19.0031 5.08554 18.3797C4.47547 17.7563 4.29202 16.8172 4.62085 16.0008C4.94968 15.1845 5.72591 14.652 6.58709 14.652C7.15029 14.6509 7.69084 14.8794 8.08981 15.2871C8.48879 15.6948 8.71351 16.2483 8.71454 16.826Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M19.1636 16.826C19.1667 17.7092 18.6504 18.5073 17.8557 18.8476C17.061 19.1878 16.1446 19.0031 15.5346 18.3797C14.9245 17.7563 14.7411 16.8172 15.0699 16.0008C15.3987 15.1845 16.1749 14.652 17.0361 14.652C17.5993 14.6509 18.1399 14.8794 18.5388 15.2871C18.9378 15.6948 19.1625 16.2483 19.1636 16.826Z" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M2.61096 9.99042C2.46815 10.3792 2.66758 10.8102 3.05639 10.953C3.44521 11.0958 3.87618 10.8964 4.01899 10.5076L2.61096 9.99042ZM4.0628 8.213L3.36486 7.93844C3.36278 7.94374 3.36075 7.94907 3.35879 7.95442L4.0628 8.213ZM9.79678 5.75C10.211 5.75 10.5468 5.41421 10.5468 5C10.5468 4.58579 10.211 4.25 9.79678 4.25V5.75ZM3.31498 10.999C3.72919 10.999 4.06498 10.6632 4.06498 10.249C4.06498 9.83479 3.72919 9.499 3.31498 9.499V10.999ZM2.0387 10.249L2.033 10.999H2.0387V10.249ZM1.28976 10.5605L1.82287 11.0881L1.82287 11.0881L1.28976 10.5605ZM0.974976 11.324L0.224976 11.3186V11.324H0.974976ZM0.224976 13C0.224976 13.4142 0.560762 13.75 0.974976 13.75C1.38919 13.75 1.72498 13.4142 1.72498 13H0.224976ZM3.31498 9.499C2.90076 9.499 2.56498 9.83479 2.56498 10.249C2.56498 10.6632 2.90076 10.999 3.31498 10.999V9.499ZM9.79678 10.999C10.211 10.999 10.5468 10.6632 10.5468 10.249C10.5468 9.83479 10.211 9.499 9.79678 9.499V10.999ZM17.5236 10.5076C17.6664 10.8964 18.0974 11.0958 18.4862 10.953C18.875 10.8102 19.0744 10.3792 18.9316 9.99042L17.5236 10.5076ZM17.4798 8.213L18.1838 7.95442C18.1818 7.94907 18.1798 7.94374 18.1777 7.93844L17.4798 8.213ZM9.79678 4.25C9.38256 4.25 9.04678 4.58579 9.04678 5C9.04678 5.41421 9.38256 5.75 9.79678 5.75V4.25ZM18.2276 10.999C18.6418 10.999 18.9776 10.6632 18.9776 10.249C18.9776 9.83479 18.6418 9.499 18.2276 9.499V10.999ZM9.79678 9.499C9.38256 9.499 9.04678 9.83479 9.04678 10.249C9.04678 10.6632 9.38256 10.999 9.79678 10.999V9.499ZM18.2276 9.499C17.8134 9.499 17.4776 9.83479 17.4776 10.249C17.4776 10.6632 17.8134 10.999 18.2276 10.999V9.499ZM21.3622 10.249L21.3622 10.999L21.3672 10.999L21.3622 10.249ZM22.425 11.324L23.175 11.324L23.175 11.3186L22.425 11.324ZM21.675 13C21.675 13.4142 22.0108 13.75 22.425 13.75C22.8392 13.75 23.175 13.4142 23.175 13H21.675ZM14.9087 17.576C15.3229 17.576 15.6587 17.2402 15.6587 16.826C15.6587 16.4118 15.3229 16.076 14.9087 16.076V17.576ZM8.71453 16.076C8.30031 16.076 7.96453 16.4118 7.96453 16.826C7.96453 17.2402 8.30031 17.576 8.71453 17.576V16.076ZM19.1636 16.076C18.7494 16.076 18.4136 16.4118 18.4136 16.826C18.4136 17.2402 18.7494 17.576 19.1636 17.576V16.076ZM21.3613 16.826L21.367 16.076H21.3613V16.826ZM22.1102 16.5145L21.5771 15.9869L21.5771 15.9869L22.1102 16.5145ZM22.425 15.751L23.175 15.7564V15.751H22.425ZM23.175 13C23.175 12.5858 22.8392 12.25 22.425 12.25C22.0108 12.25 21.675 12.5858 21.675 13H23.175ZM4.45963 17.576C4.87384 17.576 5.20963 17.2402 5.20963 16.826C5.20963 16.4118 4.87384 16.076 4.45963 16.076V17.576ZM2.0387 16.826L2.0387 16.076L2.033 16.076L2.0387 16.826ZM0.974976 15.751L0.224956 15.751L0.224995 15.7564L0.974976 15.751ZM1.72498 13C1.72498 12.5858 1.38919 12.25 0.974976 12.25C0.560762 12.25 0.224976 12.5858 0.224976 13H1.72498ZM10.5468 5C10.5468 4.58579 10.211 4.25 9.79678 4.25C9.38256 4.25 9.04678 4.58579 9.04678 5H10.5468ZM9.04678 10.249C9.04678 10.6632 9.38256 10.999 9.79678 10.999C10.211 10.999 10.5468 10.6632 10.5468 10.249H9.04678ZM0.974976 12.25C0.560762 12.25 0.224976 12.5858 0.224976 13C0.224976 13.4142 0.560762 13.75 0.974976 13.75V12.25ZM2.91815 13.75C3.33236 13.75 3.66815 13.4142 3.66815 13C3.66815 12.5858 3.33236 12.25 2.91815 12.25V13.75ZM22.425 13.75C22.8392 13.75 23.175 13.4142 23.175 13C23.175 12.5858 22.8392 12.25 22.425 12.25V13.75ZM20.3999 12.25C19.9857 12.25 19.6499 12.5858 19.6499 13C19.6499 13.4142 19.9857 13.75 20.3999 13.75V12.25ZM4.01899 10.5076L4.76681 8.47158L3.35879 7.95442L2.61096 9.99042L4.01899 10.5076ZM4.76074 8.48756C5.12559 7.5601 5.49128 6.87863 5.94824 6.42712C6.37329 6.00714 6.91377 5.75 7.74245 5.75V4.25C6.53923 4.25 5.6138 4.64886 4.89396 5.36013C4.20602 6.03987 3.74784 6.9649 3.36486 7.93844L4.76074 8.48756ZM7.74245 5.75H9.79678V4.25H7.74245V5.75ZM3.31498 9.499H2.0387V10.999H3.31498V9.499ZM2.0444 9.49902C1.55922 9.49533 1.09635 9.6897 0.756637 10.033L1.82287 11.0881C1.88214 11.0282 1.95808 10.9984 2.033 10.999L2.0444 9.49902ZM0.756637 10.033C0.41756 10.3757 0.22844 10.8385 0.224995 11.3186L1.72496 11.3294C1.72563 11.235 1.76297 11.1486 1.82287 11.0881L0.756637 10.033ZM0.224976 11.324V13H1.72498V11.324H0.224976ZM3.31498 10.999H9.79678V9.499H3.31498V10.999ZM18.9316 9.99042L18.1838 7.95442L16.7758 8.47158L17.5236 10.5076L18.9316 9.99042ZM18.1777 7.93844C17.7947 6.9649 17.3366 6.03987 16.6486 5.36013C15.9288 4.64886 15.0033 4.25 13.8001 4.25V5.75C14.6288 5.75 15.1693 6.00714 15.5943 6.42712C16.0513 6.87863 16.417 7.5601 16.7818 8.48756L18.1777 7.93844ZM13.8001 4.25H9.79678V5.75H13.8001V4.25ZM18.2276 9.499H9.79678V10.999H18.2276V9.499ZM18.2276 10.999H21.3622V9.499H18.2276V10.999ZM21.3672 10.999C21.5182 10.998 21.6735 11.1277 21.675 11.3294L23.175 11.3186C23.1678 10.3248 22.3719 9.49226 21.3572 9.49902L21.3672 10.999ZM21.675 11.324V13H23.175V11.324H21.675ZM14.9087 16.076H8.71453V17.576H14.9087V16.076ZM19.1636 17.576H21.3613V16.076H19.1636V17.576ZM21.3555 17.576C21.8407 17.5797 22.3036 17.3853 22.6433 17.042L21.5771 15.9869C21.5178 16.0468 21.4419 16.0766 21.367 16.076L21.3555 17.576ZM22.6433 17.042C22.9824 16.6993 23.1715 16.2365 23.175 15.7564L21.675 15.7456C21.6743 15.84 21.637 15.9264 21.5771 15.9869L22.6433 17.042ZM23.175 15.751V13H21.675V15.751H23.175ZM4.45963 16.076H2.0387V17.576H4.45963V16.076ZM2.033 16.076C1.95808 16.0766 1.88214 16.0468 1.82287 15.9869L0.756638 17.042C1.09635 17.3853 1.55922 17.5797 2.0444 17.576L2.033 16.076ZM1.82287 15.9869C1.76297 15.9264 1.72563 15.84 1.72496 15.7456L0.224995 15.7564C0.22844 16.2365 0.41756 16.6993 0.756638 17.042L1.82287 15.9869ZM1.72498 15.751V13H0.224976V15.751H1.72498ZM9.04678 5V10.249H10.5468V5H9.04678ZM0.974976 13.75H2.91815V12.25H0.974976V13.75ZM22.425 12.25H20.3999V13.75H22.425V12.25Z" fill="#ffffff"></path> </g></svg>`

            return ""
        }
    }
}
</script>