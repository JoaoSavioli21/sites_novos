<template>
    <section id="ConsorcioSimulacao">
        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>
        <div
            class="w-full bg-zinc-800 flex justify-start px-4 sm:px-60 px-8 items-end h-[230px] min-[1900px]:h-[250px] border-b-2 border-gray-200">
            <router-link to="/consorcios">
                <a class="cursor-pointer filtro-branco">
                    <svg xmlns="http://www.w3.org/2000/svg" class="size-[40px] sm:size-[50px]  mb-[59px] sm:mb-[52px]"
                        viewBox="0 0 24 24">
                        <path
                            d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                        <path
                            d="m12.707 8.707-1.414-1.414L6.586 12l4.707 4.707 1.414-1.414L10.414 13H16v-2h-5.586l2.293-2.293z" />
                    </svg>
                </a>
            </router-link>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-zinc-50 mb-[50px] ml-4 sm:ml-8 text-center py-2">
                PRODUTOS
            </h1>
        </div>

        <div class="w-full flex justify-center text-zinc-50 md:py-8">
            <div
                class="lg:w-2/5 flex justify-center flex-col relative overflow-x-hidden overflow-y-hidden bg-yellow-400 md:rounded-xl px-0 md:px-4 pt-8">

                <div class="text-modal md:px-6 z-[30]">
                    <div class="flex items-center flex-col lg:flex-row">
                        <img :src="formIcon" class="w-[70px] h-auto shrink-0 filtro-branco">

                        <div class="ml-8">
                            <h3 class="text-3xl font-bold lg:mt-0 mt-4">
                                Simule<span class="text-zinc-800">{{ formModelo }}</span>
                            </h3>
                            <p class="py-1 text-lg" v-if="!step3">{{ formDesc }}</p>
                        </div>
                    </div>

                </div>

                <div class="top-modal z-[30]">
                    <a @click="step_back()" class="flex cursor-pointer w-fit"
                        :class="{ 'opacity-0 pointer-events-none': step1 || step3 }" :disabled="carregando">
                        <div class="modal-action flex justify-start items-center px-6 w-fit">

                            <img src="../assets/voltar_icon.png" alt="" class="size-[30px] filtro-branco">


                            <span class="ml-2">Voltar</span>
                        </div>
                    </a>
                </div>

                <div class="h-[380px] px-6 pb-12 w-full step-1-sec animate__animated relative z-[30]"
                    :class="[({ 'animate__fadeOutLeft': step2 || step3 }), ({ 'animate__fadeInLeft': returned_to_1 })]">
                    <form>
                        <div class="flex flex-wrap">
                            <label class="block form-control w-full">
                                <div class="label">
                                    <span class="label-text text-zinc-800 -mb-2 text-md">Nome*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-yellow-400 px-3 py-3 rounded-md w-full focus:ring-yellow-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 text-zinc-800"
                                    type="text" v-model="name" maxlength="70">
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-zinc-800 -mb-2 text-md">E-mail*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-yellow-400 px-3 py-3 rounded-l-md w-full focus:ring-yellow-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 text-zinc-800"
                                    type="text" v-model="email" maxlength="60">
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-zinc-800 -mb-2 text-md">Telefone*</span>
                                </div>
                                <input
                                    class="block border-[1px] w-full border-yellow-400 px-3 py-3 rounded-r-md focus:ring-yellow-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 text-zinc-800"
                                    type="text" :value="phone" @input="updatePhoneNumber" maxlength="14">
                            </label>

                            <label class="inline form-control w-1/3">
                                <div class="label">
                                    <span class="label-text text-zinc-800 -mb-2 text-md">UF*</span>
                                </div>
                                <select name="" id="uf" v-model="uf" @change="cidades()"
                                    class="block border-[1px] w-full border-yellow-400 px-3 py-3 rounded-l-md focus:ring-yellow-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer text-zinc-800">
                                    <option v-for="estado in estados.estados" :key="estado.sigla" :value="estado.sigla">
                                        {{ estado.nome }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-2/3">
                                <div class="label">
                                    <span class="label-text -mb-2 text-md"
                                        :class="[!uf ? 'text-gray-400' : 'text-zinc-800']">Cidade*</span>
                                </div>
                                <select name="" id="cidade" :disabled="!uf" :class="{ 'border-gray-400': !uf }"
                                    class="block border-[1px] w-full border-yellow-400 px-3 py-3 rounded-r-md focus:ring-yellow-500 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer text-zinc-800"
                                    v-model="city">
                                    <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                        {{ cidade }}
                                    </option>
                                </select>
                            </label>
                        </div>
                        <div class="flex justify-center">
                            <button type="button"
                                class="w-full mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-yellow-400 text-yellow-400 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                                @click="step_2">
                                Continuar
                            </button>
                        </div>
                    </form>
                </div>

                <div class="h-[380px] overflow-y-hidden px-6 md:pr-16 py-2 w-full step-2-sec absolute top-[200px] lg:top-[10px] mt-[100px] md:mt-[180px] z-[20]"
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
                        :step="10000" class="range range-md range-neutral mt-8" />

                    <div class="flex w-full justify-between">
                        <span>{{ valor_min_sim_format || '0,00' }}</span>
                        <span>{{ valor_max_sim_format || '0,00' }}</span>
                    </div>


                    <!-- <label class="inline form-control w-full flex justify-center" v-if="captchaValid == false">
                        <Captcha @captcha-valid="handleCaptchaValid" />
                    </label> -->


                    <div class="flex items-center-center flex-col w-full" v-if="captchaValid">
                        <button :disabled="carregando" :class="{ 'pointer-events-none': carregando }" type="button"
                            class="w-full flex items-center justify-center mt-8 text-lg px-4 py-2 rounded-md bg-white border-2 border-yellow-400 text-yellow-400 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                            @click="enviaSimulacao">
                            <span v-if="carregando" class="loading loading-spinner text-warning"></span>
                            <span v-else>Simular</span>
                        </button>
                    </div>
                </div>

                <div class="mt-8 h-[380px] overflow-y-hidden px-6 py-2 w-full step-3-sec absolute top-[100px] lg:top-[10px] mt-[150px] z-[10]"
                    :class="([step3 ? 'animate__animated animate__fadeInRight' : 'animate__animated animate__fadeOutRight'])">
                    <div class="text-modal mt-4 xl:pt-24">
                        <h3 class="text-3xl font-bold">
                            Sua solicitação de simulação foi<span class="text-yellow-400"> enviada com sucesso!</span>
                        </h3>
                        <p class="py-1 text-xl">Em até um dia entraremos em contato com informações!</p>
                        <Concluido v-if="step3" />
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script>
// import Captcha from '@/components/Captcha.vue';
import Concluido from '@/components/Concluido.vue';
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
                1: 'Compactadores',
                2: 'Retroescavadeiras',
                3: 'Caminhões fora de estrada'
            },
            captchaValid: true
        }
    },
    mounted() {
        // Quando o componente for montado, chama a função para buscar os limites
        if (this.id) {
            this.fetchSimulationLimits(this.id);
        }
        window.history.replaceState(null, "", "/simulacao/2");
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
            this.formDesc = "Selecione o valor de crédito.";
            this.step2 = true;
            this.valor_credito = this.valor_min_sim;
        },
        async fetchSimulationLimits(tipoId) {
            try {
                this.carregando = true;
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Slider/Muller');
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
                return ' Compactadores'
            } else if (this.id == 2) {
                return " Retroescavadeiras"
            } else if (this.id == 3) {
                return " Caminhões fora de estrada"
            }

            return ""
        },
        formIcon() {
            if (this.id == 1) return require('../assets/compactador.svg')

            if (this.id == 2) return require('../assets/retro.svg')

            if (this.id == 3) return require('../assets/caminhoes.svg')

            return ""
        }
    }
}
</script>

<style scoped>
.filtro {
    filter: brightness(0) saturate(100%) invert(56%) sepia(100%) saturate(423%) hue-rotate(8deg) brightness(104%) contrast(101%);
}
</style>