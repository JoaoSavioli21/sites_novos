<template>
    <section>
        <div
            class="w-full bg-white flex justify-center items-end h-[240px] min-[1900px]:h-[270px] border-b-2 border-gray-200">
            <h1 class="text-5xl font-extrabold gradiente_cinza py-2 text-gray-700 mb-[50px] px-20 text-center">SERVIÇOS
            </h1>
        </div>

        <dialog ref="protocoloSucesso" class="modal">
            <div class="modal-box">
                <h1 class="font-bold text-2xl">Lance enviado com sucesso!</h1>
                <h2>Seu protocolo será enviado no seu email em alguns instantes</h2>
                <p class="mt-4"><span class="font-semibold">Nome: </span>{{ lance.name }}</p>
                <p class="mt-2"><span class="font-semibold">Grupo: </span>{{ lance.grupo }}</p>
                <p class="mt-2"><span class="font-semibold">Cota: </span>{{ lance.cota }}</p>
                <p class="mt-2"><span class="font-semibold">Tipo: </span>{{ lanceTypeString }}</p>
                <p class="mt-2" v-if="tipoLance <= 3"><span class="font-semibold">Valor:
                    </span>{{ lance.lance ? mascaraLance(lance.lance.toString().replace(/\D/g, "")) : "" }}
                </p>
                <p class="mt-2" v-else>
                    <span class="font-semibold">Valor:</span>
                    {{ tipoLance == 4 ? "Quitação" : `${lance.lance}%` }}
                </p>
                <div class="modal-action">
                    <form method="dialog">
                        <button
                            class="mt-4 text-lg px-4 py-2 rounded-md bg-white border-2 border-red-500 hover:bg-red-600 hover:text-white text-red-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">Fechar</button>
                    </form>
                </div>
            </div>
        </dialog>
        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 md:rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>
        <div class="items-center w-full h-fit p-0 md:px-8 lg:pt-[50px] md:pb-20 flex justify-center">

            <div
                class="border-2 border-gray-200 w-full md:w-[700px] h-max p-8 flex flex-col items-center bg-white md:rounded-lg relative ">

                <div class="flex w-full justify-start items-center ">
                    <router-link to="/servicos">
                        <a class="cursor-pointer justify-self-start">
                            <img src="../assets/voltar_icon.png" alt="" class="size-[30px]">
                        </a>
                    </router-link>
                    <h1 class="text-center text-3xl md:text-4xl font-semibold text-gray-700 md:ml-[150px] ml-4 ">
                        Envie seu
                        lance</h1>
                </div>

                <div class="w-full flex justify-center py-16 w-full sm:w-1/2">
                    <form action="">


                        <div class="block flex sm:justify-around w-full items-center flex-row">

                            <div class="relative w-1/2">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Grupo<span class="text-red-600">*</span>
                                    <span v-if="carregandoGrupo"
                                        class="loading text-error loading-xs absolute ml-2 top-[4px]"></span>
                                </span>
                                <input id="grupo" type="text" v-model="grupoInput" @input="atualizarDadosGrupo"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 sm:rounded-lg focus:border-red-500 focus:outline-none transition duration-300 sm:w-[200px] w-full rounded-l-lg"
                                    maxlength="4" placeholder="0000">
                            </div>

                            <div class="relative ml-0 sm:ml-[20px] w-1/2">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Cota<span class="text-red-600">*</span>
                                </span>
                                <input id="cota" type="text" v-model="cotaInput"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 sm:rounded-lg focus:border-red-500 focus:outline-none transition duration-300 sm:w-[200px] w-full rounded-r-lg"
                                    maxlength="5" placeholder="000">
                            </div>

                        </div>

                        <div v-if="dataAssembleia"
                            class="block flex sm:justify-around w-full items-center flex-col sm:flex-row mt-[20px] sm:mt-[40px]">
                            <div class="inline-block relative w-full">
                                <span class="ml-[5px]">
                                    Lance válido para a
                                    Assembleia do dia: {{ dataAssembleia }}
                                </span>
                            </div>
                        </div>

                        <div
                            class="block flex sm:justify-around w-full items-center flex-col sm:flex-row mt-[20px] sm:mt-[40px]">
                            <div class="relative ml-0 sm:ml-[20px] w-full sm:w-1/2">
                                <div
                                    class="flex sm:flex-col p-3 sm:rounded-lg focus:border-red-500 focus:outline-none transition duration-300 sm:w-[200px] w-full rounded-r-lg flex-row justify-between">
                                    <div class="flex">
                                        <input type="radio" name="radio-2" v-model="pessoa" class="radio radio-error"
                                            value="fisica" checked="checked" /><span class="ml-[5px]">
                                            Pessoa
                                            física
                                        </span>
                                    </div>
                                    <div class="flex sm:mt-[10px]">
                                        <input type="radio" name="radio-2" v-model="pessoa" value="juridica"
                                            class="radio radio-error" /><span class="ml-[5px]">
                                            Pessoa
                                            jurídica
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="relative w-full sm:w-1/2 mt-[40px] sm:mt-0">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Documento<span class="text-red-600">*</span>
                                </span>
                                <input id="document" type="text" v-model="cpfcnpjInput"
                                    @input="Validador(cpfcnpjInput), mascaraCpf(cpfcnpjInput)"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none transition duration-300 sm:w-[200px] w-full"
                                    :class="([!cpfValido ? 'border-rose-600 focus:border-rose-600' : 'border-slate-200 focus:border-red-500'])"
                                    :maxlength="(pessoa == 'fisica' ? 14 : 18)"
                                    :placeholder="(pessoa == 'juridica' ? 'CNPJ' : 'CPF')">
                            </div>




                        </div>

                        <div class="block justify-around w-full mt-[50px]">
                            <div class="inline-block relative w-full">
                                <span class="h-max absolute text-md top-[-35px]  px-[5px]">
                                    Nome<span class="text-red-600">*</span>
                                </span>
                                <input id="name" type="text" v-model="nomeInput"
                                    class="border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none w-full transition duration-300"
                                    maxlength="60">
                            </div>

                        </div>

                        <div class="block justify-around w-full mt-[50px]">
                            <div class="inline-block relative w-full">
                                <span class="h-max absolute text-md top-[-35px]  px-[5px]">
                                    E-mail<span class="text-red-600">*</span>
                                </span>
                                <input id="email" type="text" v-model="emailInput"
                                    class="border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none w-full transition duration-300"
                                    maxlength="50">
                            </div>

                        </div>

                        <div class="block justify-around w-full mt-[50px]">
                            <div class="inline-block relative w-full">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Telefone<span class="text-red-600">*</span>
                                </span>
                                <input id="phone" type="text" v-model="numeroInput" @input="mascaraNumero(numeroInput)"
                                    maxlength="15"
                                    class="border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none w-full transition duration-300">
                            </div>

                        </div>
                        <br>
                        <hr>

                        <div class="block justify-around w-full mt-[50px]">
                            <div class="inline-block relative w-full">
                                <span class="h-max absolute text-md top-[-35px]  px-[5px]">Tipo de Lance</span>
                                <select id="Type" v-model.number="tipoLance" @change="definirValorPadrao"
                                    class="border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none w-full transition duration-300">
                                    <option value="1">Percentual</option>
                                    <option value="2">Reais</option>
                                    <!--<option value="3">Quantidade de parcelas</option>-->
                                    <option value="4">Quitação</option>
                                    <option v-for="(perclance, index) in lancesFixos" 
                                            :key="'fixo-' + index" 
                                            :value="50 + index">
                                        Fixo {{ perclance }}%
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div class="block justify-around w-full mt-[50px]" v-if="tipoLance <= 3">
                            <div class="inline-block relative w-full">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]"
                                    v-html="[(tipoLance <= 2 ? 'Digite seu lance' : 'Digite a quantidade de parcelas')]"></span>
                                <input id="Lance" ref="lanceInput" type="text" :value="valorFormatado"
                                    @input="formatarValorInput"
                                    class="border-2 bg-slate-50 p-3 rounded-lg focus:border-red-500 focus:outline-none w-full transition duration-300"
                                    :maxlength="[(tipoLance == 1 ? 8 : 12)]" :disabled="tipoLance > 3">
                            </div>

                        </div>
                        <div>
                            <button @click.prevent="enviarLance()" :disabled="carregando"
                                class="flex justify-center items-center border-2 border-red-500 px-5 py-3 text-red-500 text-md  bg-white hover:bg-red-500 hover:text-white rounded-lg w-full mt-8 transition duration-300"
                                :class="{ 'bg-red-500': carregando }">
                                <span v-if="carregando" class="loading loading-spinner text-white"></span>
                                <span v-else>Ofertar lance</span>
                            </button>
                            <span class="italic text-gray-500 text-xs">Para ofertar um lance embutido contate nossos
                                consultores</span>
                        </div>
                    </form>

                </div>
                <p>© 2024 Consórcio Nacional Ápice. Todos os direitos reservados.</p>
            </div>
        </div>
    </section>
</template>

<script>
import { validarCPF } from '../validarCpf.js'
import { validarCnpj } from '@/validarCnpj.js';

export default {
    name: "LancesPage",
    data() {
        return {
            visible: false,
            message: '',
            pessoa: 'fisica',
            cpfValido: true,
            cnpjValido: true,
            cpfcnpjInput: '',
            numeroInput: '',
            nomeInput: '',
            tipoLance: 1,
            valorLance: '',
            grupoInput: '',
            cotaInput: '',
            emailInput: '',
            erros: '',
            lance: {},
            tiposLance: [],
            lancesFixos: [],
            fixoExiste: false,
            dataAssembleia: '',
            grupoValido: true,
            tiposMapping: {
                1: 'P', //Percentual
                2: 'V', //Valor
                //3: 'N', //Nº Parcelas
                4: 'Q', //Quitação
            },
            mensagemSucesso: '', // Adicionando a propriedade de mensagem de sucesso
            carregando: false, // Adicionando a propriedade para controlar o estado de carregamento
            carregandoGrupo: false,
            lanceTypeString: "",
            lanceValorString: "",
            virgula: 0,
        }
    },
    methods: {
        alertaErro(erros) {
            if (erros) {
                this.message = erros;
                this.visible = true;
                let time = this.calculaTempo(this.message.length);
                setTimeout(() => {
                    this.visible = false;
                }, time);
            }
        },

        calculaTempo(tamanho) {
            if (tamanho > 100) {
                let time = tamanho / 10;
                if (time > 25) {
                    return 25;
                } else {
                    return time * 1000;
                }
            } else {
                return 6000;
            }
        },

        limparDocumento(documento) {
            let documentoLimpo = documento.replace(/\D/g, ''); // Remove caracteres não numéricos
            return documentoLimpo;
        },
        
        formatarValor(documento) {
            if (this.tipoLance == 1) {

                if (documento.length == 1) documento = "0" + documento
                if (documento.length > 2) documento = documento / (10 ** (documento.length - 2))
                if (!documento.toString().includes(".")) documento = documento + "."

                documento = documento.toString().padEnd(7, "0");

            } else if (this.tipoLance == 2) {
                documento = documento / 100

            } else if (this.tipoLance == 4) {
                return 0;
            }

            return documento;
        },
        

        // tirarZeros(documentoLimpo) {
        //     let parte1 = documentoLimpo.slice(0, -2);
        //     let parte2 = documentoLimpo.slice(-2);

        //     parte1 = parte1.replace(/^0+/, '');  // Remove os zeros à esquerda da primeira parte
        //     parte2 = parte2.replace(/^0+/, '');  // Remove os zeros à esquerda da segunda parte

        //     return parte1 + parte2;  // Retorna as partes concatenadas
        // },


        async atualizarDadosGrupo() {

            if (this.grupoInput.length !== 4) {
                console.log('Grupo não possui 4 dígitos. Não atualizando dados.');
                return;
            }

            console.log(`Buscando dados para o grupo: ${this.grupoInput}`);
            this.carregandoGrupo = true

            try {
                console.log('Iniciando busca pela data da assembleia...');
                const responseData = await fetch(`https://restrito.consorcioapice.com.br/apisite/Lance/obter_data_assembleia?grupo=${this.grupoInput}`);
                if (!responseData.ok) throw new Error('Erro ao buscar data da assembleia');
                const date = await responseData.json();
                this.dataAssembleia = date ? new Date(date).toLocaleDateString() : 'Data não disponível';
                console.log(`Data da assembleia recebida: ${this.dataAssembleia}`);

                console.log('Iniciando busca pelos tipos de lance...');
                const responseTiposLance = await fetch(`https://restrito.consorcioapice.com.br/apisite/Lance/obter_tipos_lance?grupo=${this.grupoInput}`);
                if (!responseTiposLance.ok) throw new Error('Erro ao buscar tipos de lance');
                const data = await responseTiposLance.json();

                this.grupoValido = (responseData.ok && responseTiposLance.ok);

                if (Array.isArray(data.fixoExiste) && data.fixoExiste.length > 0) {
                this.fixoExiste = true;
                this.lancesFixos = data.fixoExiste.map(item => item.perclance);
                } else {
                this.fixoExiste = false;
                this.lancesFixos = [];
                }

            } catch (error) {
                console.error('Erro ao buscar dados do grupo:', error);
                this.alertaErro('Erro ao buscar dados do grupo');
                this.dataAssembleia = 'Grupo inválido';
                this.grupoValido = false;

            }
            this.carregandoGrupo = false
        },

        definirValorPadrao() {
            if (this.tipoLance === 4) {
                this.valorLance = 'Quitação';
            } else if (this.tipoLance === 50) {
                this.valorLance = 'Fixo 30%';
            }
            else if (this.tipoLance === 51) {
                this.valorLance = 'Fixo 40%';
            }
        },

        Validador(cpfcnpj) {
            if (this.pessoa === 'fisica') {
                this.cpfValido = validarCPF(cpfcnpj)
            } else if (this.pessoa === 'juridica') {
                this.cnpjValido = validarCnpj(cpfcnpj)
            }
        },

        mascaraNumero(v) {
            v = v.replace(/\D/g, "")                 //Remove tudo o que não é dígito
            v = v.replace(/^(\d\d)(\d)/g, "($1) $2") //Coloca parênteses em volta dos dois primeiros dígitos
            if (v.length == 14) {
                v = v.replace(/(\d{5})(\d)/, "$1-$2") //Coloca hífen entre o quinto e o sexto dígitos
            } else {
                v = v.replace(/(\d{4})(\d)/, "$1-$2") //Coloca hífen entre o quarto e o quinto dígitos
            }

            this.numeroInput = v
        },

        mascaraCpf(v) {
            if (this.pessoa == 'fisica') {
                v = v.replace(/\D/g, "")                    //Remove tudo o que não é dígito
                v = v.replace(/(\d{3})(\d)/, "$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
                v = v.replace(/(\d{3})(\d)/, "$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
                //de novo (para o segundo bloco de números)
                v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2") //Coloca um hífen entre o terceiro e o quarto dígitos
                this.cpfcnpjInput = v
            } else if (this.pessoa == 'juridica') {
                v = v.replace(/\D/g, "")
                v = v.replace(/(\d{2})(\d)/, "$1.$2")
                v = v.replace(/(\d{3})(\d)/, "$1.$2")
                v = v.replace(/(\d{3})(\d)/, "$1/$2")
                v = v.replace(/(\d{4})(\d)/, "$1-$2")
                this.cpfcnpjInput = v
            }
        },

        mascaraLance(valor) {

            if (this.tipoLance == 1) { // Porcentagem
                if (!valor) return "%"

                let inteiro = valor
                let decimal

                if (valor.length > 2 && valor.length < 6) {
                    let tamanhoDecimal = valor.length - (decimal ? decimal.length : 2)
                    decimal = valor.slice(-tamanhoDecimal);
                    inteiro = valor.slice(0, -tamanhoDecimal);
                } else if (valor.length == 6) {
                    decimal = valor.slice(-4);
                    inteiro = valor.slice(0, -4);
                }

                // Reverte o valor para aplicar a máscara corretamente
                let valorReverso = inteiro.split("").reverse().join("");
                let mascara = "###.###".split("").reverse().join(""); // Máscara invertida
                let resultado = "";

                for (let x = 0, y = 0; x < mascara.length && y < valorReverso.length;) {
                    if (mascara[x] !== "#") {
                        resultado += mascara[x];
                        x++;
                    } else {
                        resultado += valorReverso[y];
                        y++;
                        x++;
                    }
                }

                // Reverte de volta e adiciona os centavos
                let inteiroFormatado = resultado.split("").reverse().join("");

                if (valor.length > 2) {
                    // console.log("valorLance porcentagem: " + this.valorLance / (10 ** decimal.length))
                    return `%${inteiroFormatado},${decimal}`;
                } else {
                    console.log("valorLance porcentagem: " + this.valorLance)
                    return `%${inteiroFormatado}`
                }

            } else if (this.tipoLance == 2) { // Reais

                if (!valor) return "R$"; // Exibe apenas "R$0" se nada foi digitado

                let inteiro
                let centavos

                console.log("Valor: " + (this.valorLance / 100).toString().replace(".", ","))
                if (valor.length < 2) {
                    // Se houver apenas 1 ou 2 números, tratá-los como centavos
                    centavos = valor.slice(-1);
                    inteiro = valor.slice(0, -1);
                } else {
                    centavos = valor.slice(-2);
                    inteiro = valor.slice(0, -2);
                }

                // Reverte o valor para aplicar a máscara corretamente
                let valorReverso = inteiro.split("").reverse().join("");
                let mascara = "###.###".split("").reverse().join(""); // Máscara invertida
                let resultado = "";

                for (let x = 0, y = 0; x < mascara.length && y < valorReverso.length;) {
                    if (mascara[x] !== "#") {
                        resultado += mascara[x];
                        x++;
                    } else {
                        resultado += valorReverso[y];
                        y++;
                        x++;
                    }
                }

                // Reverte de volta e adiciona os centavos
                let inteiroFormatado = resultado.split("").reverse().join("");
                if (valor.length <= 2) {
                    return `R$${centavos}`
                }
                return `R$${inteiroFormatado},${centavos}`;
            }
        },

        formatarValorInput(event) {
            let input = event.target.value.replace(/\D/g, ""); // Remove tudo que não for número      

            if (this.tipoLance == 1) { //Porcentagem
                input = input.slice(0, 6);
            } else if (this.tipoLance == 2) { //Reais
                input = input.slice(0, 8); // Limita a 8 caracteres (6 inteiros + 2 centavos)
            }

            this.valorLance = input;
        },
        
        async enviarLance() {
            if (!this.grupoValido) {
                this.alertaErro('Verifique o seu grupo');
                return;
            }
            if (!this.validarGrupo()) return;
            if (!this.validarCota()) return;
            if (!this.validarNome()) return;

            const documentoLimpo = this.limparDocumento(this.cpfcnpjInput);
            const minLength = this.pessoa === 'fisica' ? 11 : 14;
            if (documentoLimpo.length < minLength) {
                this.alertaErro(`Insira um documento válido com pelo menos ${minLength} dígitos`);
                return;
            }

            // const documentoSemZeros = this.tirarZeros(documentoLimpo);

            if (!this.validarCPFouCNPJ()) return;
            if (!this.validarTelefone()) return;
            if (!this.validarEmail()) return;
            if (!this.validarValorLance()) return;

            this.carregando = true;

            //let tipoLanceString = this.tipoLancesString[this.tipoLance];
            const isFixo = this.tipoLance >= 50;

            this.lance = {
                grupo: this.grupoInput,
                cota: this.cotaInput,
                name: this.nomeInput,
                docType: "Mahindra",
                phone: this.numeroInput,
                document: documentoLimpo,
                email: this.emailInput,
                type: this.tipoLancesString,
                //lance: this.tipoLance >= 50 ? this.valorFormatado : this.formatarValor(this.valorLance),
                //formaLance: this.tipoLance >= 50 ? "F" : ""
                lance: isFixo ? this.valorFormatado : this.formatarValor(this.valorLance),
                formaLance: isFixo ? `F${this.tipoLance - 49}` : "",
                tipoLance: this.tipoLance
            };

            this.lanceValorString = this.valorLance;
            switch (this.tipoLance) {
                case 1: this.lanceTypeString = "Percentual"; break;
                case 2: this.lanceTypeString = "Reais"; break;
                case 3: this.lanceTypeString = "Parcelas"; break;
                case 4: this.lanceTypeString = "Quitação"; break;
                case 50: this.lanceTypeString = "Lance fixo"; break;
                case 51: this.lanceTypeString = "Lance fixo"; break;
            }


            try {
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/Lance/enviar_lance', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.lance)
                });

                if (!response.ok) {
                    const error = await response.json();
                    console.error('Error response:', error);

                    if ((error.error || error.errors)) {
                        let mensagemErro = "";
                        if (error.errors) {
                            mensagemErro = error.errors[0];
                        } else {
                            mensagemErro = error.error;
                        }
                        if (mensagemErro.includes("Data de contemplação já existe para essa cota.")) {
                            this.alertaErro('Essa cota já foi contemplada.');
                        } else {
                            this.alertaErro(mensagemErro);
                        }
                    } else {
                        this.alertaErro('Erro desconhecido ao enviar lance.');
                    }

                    throw new Error(`Error: ${error.errors}`);
                }

                const data = await response.json();
                console.log('Success:', data);
                this.mensagemSucesso = 'Lance enviado com sucesso!';
                this.alertaProtocolo();
                this.reiniciarFormulario();

            } catch (error) {
                console.error('Error:', error.message);
            } finally {
                this.carregando = false;
            }
        },



        reiniciarFormulario() {
            this.grupoInput = '';
            this.cotaInput = '';
            this.nomeInput = '';
            this.valorLance = '';
            this.emailInput = '';
            this.numeroInput = '';
            this.cpfcnpjInput = '';
            this.dataAssembleia = '';
            this.fixoExiste = 0;
            this.mensagemSucesso = ''; // Limpa a mensagem de sucesso
        },

        validarGrupo() {
            if (this.grupoInput.length <= 3) {
                this.alertaErro('Insira um grupo válido');
                return false;
            }
            return true;
        },

        validarCota() {
            if (this.cotaInput == 0) {
                this.alertaErro('Insira uma cota');
                return false;
            }
            return true;
        },

        validarNome() {
            if (this.nomeInput.length <= 10 || /\d/.test(this.nomeInput)) {
                this.alertaErro('Insira um nome válido');
                return false;
            }
            return true;
        },

        validarCPFouCNPJ() {
            console.log(this.pessoa)
            if (this.pessoa === 'fisica' && (!this.cpfValido || this.cpfcnpjInput === '')) {
                this.alertaErro('Insira um CPF válido');
                return false;
            } else if (this.pessoa === 'juridica' && (!this.cnpjValido || this.cpfcnpjInput === '')) {
                console.log("juridico false")
                this.alertaErro('Insira um CNPJ válido');
                return false;
            }
            console.log("juridico true")
            return true;
        },

        validarTelefone() {
            if (this.numeroInput.length < 14) {
                this.alertaErro('Insira um número de telefone válido');
                return false;
            }
            return true;
        },

        validarEmail() {
            let emailvalidacao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailvalidacao.test(this.emailInput)) {
                this.alertaErro('Insira um e-mail válido');
                return false;
            }
            return true;
        },

        alertaProtocolo() {
            const modal = this.$refs.protocoloSucesso
            modal.showModal()
        },

        validarValorLance() {
            if (this.tipoLance <= 3 && this.valorLance === '') {
                this.alertaErro('Insira um valor de lance');
                return false;
            }

            let valorLanceNum = parseFloat(this.formatarValor(this.valorLance));

            switch (this.tipoLance) {
              case 1:
                if (valorLanceNum > 100 || valorLanceNum < 0.01) {
                  this.alertaErro('Insira um percentual de lance válido');
                  return false;
                }
                break;
              case 2:
                if (valorLanceNum < 10) {
                  this.alertaErro('Insira um valor de lance válido');
                  return false;
                }
                break;
              case 3:
                if (this.valorLance > 200 || this.valorLance < 2) {
                  this.alertaErro('Insira uma quantidade de parcelas válida');
                  return false;
                }
                break;
              case 4:
                // Quitação - nenhuma validação?
                break;
              default:
                if (this.tipoLance >= 50) {
                  // Lance fixo - validado por estar na lista
                  break;
                }

                // Se não cair em nenhum, é inválido
                this.alertaErro('Tipo de lance inválido');
                return false;
            }

            return true;
        }
    },
    watch: {
        grupoInput: function (newValue) {
            if (newValue.length === 4) {
                this.atualizarDadosGrupo();
            }
        },
        pessoa() {
            this.cpfcnpjInput = ''; // Limpa o campo ao trocar a opção
        },
        tipoLance() {
            this.valorLance = "";
        },
    },
    computed: {
        valorFormatado() {
            if (this.tipoLance >= 50) {
                const index = this.tipoLance - 50;
                const perc = this.lancesFixos[index];
                return perc ? perc.toFixed(4) : "0.0000";
            }
            return this.mascaraLance(this.valorLance);
        },
        tipoLancesString() {
            if (this.tipoLance >= 50) return "P"; // Fixo também é Percentual
            return {
                1: 'P',
                2: 'V',
                4: 'Q'
            }[this.tipoLance];
        }
    }
}
</script>

<style>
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
</style>