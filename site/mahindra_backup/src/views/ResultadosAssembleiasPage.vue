<template>
    <section>
        <div
            class="w-full bg-white flex justify-center items-end h-[240px] min-[1900px]:h-[270px] border-b-2 border-gray-200">
            <h1 class="text-5xl font-extrabold gradiente_cinza py-2 text-gray-700 mb-[50px] px-20 text-center">
                SERVIÇOS
            </h1>
        </div>

        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>
        <div class="items-center w-full h-max md:p-8 lg:pt-[50px] flex justify-center">
            <div
                class="border-2 border-gray-200 min-w-[300px] md:w-[700px] w-fit h-max p-8 flex flex-col items-center bg-white md:rounded-lg relative ">

                <div class="flex w-full justify-start items-center">
                    <router-link to="/servicos" class="shrink-0">
                        <a class="cursor-pointer justify-self-start">
                            <img src="../assets/voltar_icon.png" alt="" class="size-[30px]">
                        </a>
                    </router-link>
                    <h1 class="text-center text-3xl md:text-4xl font-semibold text-gray-700 md:ml-[68px] ml-4">
                        Resultados de Assembleias
                    </h1>
                </div>

                <div class="w-full flex justify-center py-16 w-1/2 min-w-[500px]">
                    <form @submit.prevent="consultarResultados">
                        <div class="block flex flex-col sm:flex-row justify-around w-full">
                            <div class="inline-block relative">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Grupo <span class="text-red-600">*</span>
                                </span>
                                <input id="grupo" type="text" v-model="grupo"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none transition duration-300"
                                    maxlength="4" placeholder="0000">
                            </div>
                            <div class="inline-block relative ml-0 sm:ml-[20px] mt-12 sm:mt-0 w-full sm:w-[200px]">
                                <span class="h-max absolute text-md top-[-35px]  px-[5px]">
                                    Mês <span class="text-red-600">*</span>
                                </span>
                                <select id="data" v-model="data"
                                    class="border-slate-200 w-full border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none transition duration-300 cursor-pointer"
                                    :disabled="datas.length < 1" placeholder="109">
                                    <option v-for="(date, index) in datas" :key="index" :value="date">
                                        {{
                                            formatarData(date)
                                        }}
                                    </option>
                                </select>
                                <span v-if="dataLoading"
                                    class="loading loading-spinner text-error absolute top-[10px] ml-2"></span>

                            </div>
                        </div>

                        <button @click.prevent="consultarResultados()" :disabled="carregando"
                            class="flex justify-center items-center border-2 border-red-500 px-5 py-3 text-red-500 text-md bg-white hover:bg-red-500 hover:text-white rounded-lg w-full mt-8 transition duration-300">
                            <span v-if="carregando" class="loading loading-spinner text-white"></span>
                            <span v-else>Consultar resultados</span>
                        </button>
                    </form>
                </div>

                <div v-if="resultados.length > 0" class="mt-0 md:mt-8 w-full">
                    <h2 class="text-center text-2xl font-semibold text-gray-700">Resultados</h2>
                    <div class="table-container overflow-hidden rounded-[11px] m-[20px] shadow-lg shadow-red-500/30">
                        <table class="min-w-full bg-slate-50">
                            <thead>
                                <tr class="w-full border-b">
                                    <th class="px-6 py-3 text-center text-white uppercase">Cota</th>
                                    <th class="px-6 py-3 text-center text-white uppercase">Tipo</th>
                                    <th class="px-6 py-3 text-center text-white uppercase">Percentual</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(resultado, index) in resultados" :key="index" class="border-b">
                                    <td class="px-6 py-2 text-center">{{ resultado.cota }}</td>
                                    <td class="px-20 py-2 text-center">{{ resultado.tipo }}</td>
                                    <td class="px-3 py-2 text-center">{{ percentualDecimal(resultado.perc) }}%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <p>© 2024 Consórcio Nacional Ápice. Todos os direitos reservados.</p>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "BoletoPage",
    data() {
        return {
            carregando: false,
            message: '',
            visible: false,
            grupo: '',
            data: '',
            datas: [],
            resultados: [],
            dataLoading: false
        };
    },
    methods: {
        async carregarDatas() {
            if (this.grupo) {
                this.dataLoading = true;  // Inicia o carregamento
                try {
                    const response = await fetch(`https://restrito.consorcioapice.com.br/apisite/Assembly/LastThreeDates?grupo=${this.grupo}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    });

                    // Converte a resposta para JSON
                    const datas = await response.json();
                    console.log('Resultado do carregarDatas:', datas);

                    // Verifica se o resultado é um array com pelo menos um elemento
                    if (Array.isArray(datas) && datas.length > 0) {
                        this.datas = datas; // Atribui os dados recebidos
                    } else {
                        this.alertaErro('Nenhuma data disponível para o grupo fornecido.');
                    }
                } catch (error) {
                    console.error('Erro ao carregar datas:', error);
                    this.alertaErro('Erro ao carregar datas.');
                } finally {
                    this.dataLoading = false;  // Finaliza o carregamento
                }
            }
        },
        async consultarResultados() {
            this.carregando = true
            if (this.formValido(this.grupo, this.cota)) {
                try {
                    const response = await fetch(`https://restrito.consorcioapice.com.br/apisite/Assembly/Results?grupo=${this.grupo}&data=${this.data}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    });
                    this.resultados = await response.json();
                    console.log(this.resultados);
                } catch (error) {
                    console.error('Erro ao consultar resultados:', error);
                }
            }
            this.carregando = false
        },
        formatarData(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'short', day: 'numeric' });
        },
        formValido() {
            if (!this.grupo) {
                this.alertaErro("Insira um grupo válido");
                return false;
            } else if (!this.data) {
                this.alertaErro("Insira uma data válida")
                return false;
            }
            return true;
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
        percentualDecimal(percentual) {
            const split = String(percentual).split('.')
            if (split.length > 1) {
                const decimal = split[1]
                if (decimal.length == 1) {
                    return percentual + "000"
                } else if (decimal.length == 2) {
                    return percentual + "00"
                } else if (decimal.length == 3) {
                    return percentual + "0"
                }
            } else {
                return percentual + ".0000"
            }


            return percentual;
        }
    },
    watch: {
        grupo(value) {
            this.data = '';
            this.datas = [];

            if (value.length === 4) {
                this.carregarDatas();
            }
        }
    }
};
</script>

<style scoped>
th,
td {
    border: 1px solid white;
    padding: 8px;
    text-align: center;
}

th {
    background-color: #f83838;
    color: white;
    text-align: center;
}

td {
    text-align: center;
    border-radius: 5px;
}
</style>