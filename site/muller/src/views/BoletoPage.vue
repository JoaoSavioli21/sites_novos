<template>
    <section>
        <div
            class="w-full bg-zinc-800 flex justify-center items-end h-[230px] min-[1900px]:h-[250px] border-b-2 border-gray-200">
            <h1 class="text-5xl font-bold text-zinc-50 py-2 mb-[50px] px-20 text-center">
                SERVIÇOS
            </h1>
        </div>
        <dialog ref="protocoloSucesso" class="modal">
            <div class="modal-box">
                <h1 class="font-bold text-2xl">Boleto solicitado com sucesso!</h1>
                <p class="mt-4"><span class="font-semibold">Grupo: </span>{{ dialogData.group }}</p>
                <p class="mt-2"><span class="font-semibold">Cota: </span>{{ dialogData.quota }}</p>
                <p class="mt-2"><span class="font-semibold">Documento: </span>{{ dialogData.document }}</p>
                <div class="modal-action">
                    <button @click="closeDialog"
                        class="mt-4 text-lg px-4 py-2 rounded-md bg-white border-2 border-yellow-500 hover:bg-yellow-600 hover:text-white text-yellow-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                        Fechar
                    </button>
                </div>
            </div>
        </dialog>
        <div class="fixed top-[100px] right-5 max-w-xs bg-red-500 text-white p-4 rounded-lg shadow-lg transition-opacity duration-500 ease-in-out z-[100] animate__animated"
            :class="[(visible ? 'animate__fadeIn' : 'animate__fadeOut')]">
            <p>{{ message }}</p>
        </div>
        <div class="items-center w-full h-max md:p-8 lg:pt-[50px] flex justify-center">
            <div
                class="border-2 border-gray-200 min-w-[300px] md:w-[700px] w-full h-max p-8 flex flex-col items-center md:rounded-lg relative bg-white">

                <div class="flex w-full justify-start items-center">
                    <router-link to="/servicos">
                        <a class="cursor-pointer justify-self-start">
                            <img src="../assets/voltar_icon.png" alt="" class="size-[30px]">
                        </a>
                    </router-link>
                    <h1 class="text-center text-3xl md:text-4xl font-semibold text-gray-700 md:ml-[150px] ml-4">
                        2ª Via de
                        Boleto
                    </h1>
                </div>

                <div class="flex justify-center py-16 w-1/2 min-w-[500px]">
                    <form @submit.prevent="handleSubmit">
                        <div class="flex flex-col md:flex-row">
                            <div class="relative">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Grupo <span class="text-sky-600">*</span>
                                </span>
                                <input v-model="formData.group" id="grupo" type="text" maxlength="4"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-yellow-400 focus:outline-none transition duration-300"
                                    placeholder="0000">
                            </div>

                            <div class="relative ml-0 sm:ml-[20px] mt-[50px] sm:mt-0">
                                <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                    Cota <span class="text-sky-600">*</span>
                                </span>
                                <input v-model="formData.quota" id="quota" type="text" maxlength="4"
                                    class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-yellow-400 focus:outline-none transition duration-300"
                                    placeholder="000">
                            </div>
                        </div>

                        <div class="block justify-around w-full mt-[50px] relative">
                            <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                CPF/CNPJ<span class="text-sky-600">*</span>
                            </span>
                            <input v-model="formattedDocument" id="document" type="text"
                                class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-yellow-400 focus:outline-none w-full transition duration-300"
                                placeholder="000.000.000-00" @input="formatDocument" maxlength="18">
                        </div>

                        <div class="block justify-around w-full mt-[50px] relative">
                            <span class="h-max absolute text-md top-[-35px] px-[5px]">
                                Telefone<span class="text-sky-600">*</span>
                            </span>
                            <input v-model="formData.phone" id="telefone" type="text"
                                class="border-slate-200 border-2 bg-slate-50 p-3 rounded-lg focus:border-yellow-400 focus:outline-none w-full transition duration-300"
                                placeholder="(00)00000-0000" @input="mascaraNumero(formData.phone)" maxlength="15">
                        </div>



                        <button @click.prevent="handleSubmit" type="button" :disabled="carregando"
                            class="flex justify-center items-center border-2 border-yellow-400 px-5 py-3 text-yellow-400 text-md hover:bg-yellow-400 hover:text-white rounded-lg w-full mt-8 transition duration-300 hover:text-white">
                            <span v-if="carregando" class="loading loading-spinner text-info"></span>
                            <span v-else>Solicitar boleto</span>
                        </button>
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
    name: 'BoletoPage',
    data() {
        return {
            visible: false,
            message: '',
            carregando: false,
            formData: {
                group: '',
                quota: '',
                document: '',
                phone: ''
            },
            errorMessages: {
                group: '',
                quota: '',
                document: ''
            },
            dialogData: {}
        };
    },
    computed: {
        formattedDocument: {
            get() {
                return this.formData.document;
            },
            set(value) {
                this.formData.document = value;
            }
        }
    },
    methods: {
        formatDocument(event) {
            let value = event.target.value.replace(/\D/g, ''); // Remove all non-digit characters

            if (value.length <= 11) {
                // Format CPF
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            } else if (value.length <= 14) {
                // Format CNPJ
                value = value.replace(/^(\d{2})(\d)/, '$1.$2');
                value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
                value = value.replace(/\.(\d{3})(\d)/, '.$1/$2');
                value = value.replace(/(\d{4})(\d{1,2})$/, '$1-$2');
            }

            this.formData.document = value;
            event.target.value = value;
        },

        mascaraNumero(v) {
            v = v.replace(/\D/g, "")                 //Remove tudo o que não é dígito
            v = v.replace(/^(\d\d)(\d)/g, "($1) $2") //Coloca parênteses em volta dos dois primeiros dígitos
            if (v.length == 14) {
                v = v.replace(/(\d{5})(\d)/, "$1-$2") //Coloca hífen entre o quinto e o sexto dígitos
            } else {
                v = v.replace(/(\d{4})(\d)/, "$1-$2") //Coloca hífen entre o quarto e o quinto dígitos
            }

            this.formData.phone = v
        },

        validarTelefone() {
            if (this.formData.phone.length < 14) {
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

        async handleSubmit() {
            this.carregando = true; // Ativa o carregamento

            // Validações
            if (!this.grupoValido(this.formData.group)) {
                this.carregando = false;
                return;
            }
            if (!this.cotaValido(this.formData.quota)) {
                this.carregando = false;
                return;
            }
            if (!this.documentoValido(this.formattedDocument)) {
                this.carregando = false;
                return;
            }

            if (!this.validarTelefone(this.formData.phone)) {
                this.carregando = false;
                return;
            }

            const rawDocument = this.formData.document.replace(/\D/g, '');

            try {
                // Requisição de validação
                const validateResponse = await fetch(`https://restrito.consorcioapice.com.br/apisite/Boleto/Validate?group=${this.formData.group}&quota=${this.formData.quota}&document=${rawDocument}`);
                const translations = {
                    'The Cota field is required.': 'O campo Cota é obrigatório.',
                    'The Document field is required.': 'O campo Documento é obrigatório.',
                    'The Group field is required.': 'O campo Grupo é obrigatório.'
                };

                const validateData = await validateResponse.json();

                if (validateData.length <= 0) {

                    let errorMessages = '';

                    if (validateData.errors) {
                        for (const messages of Object.values(validateData.errors)) {
                            for (const message of messages) {
                                errorMessages += (translations[message] || message) + '\n';
                            }
                        }
                    }

                    this.alertaErro('Erro na validação dos dados!\n' + (errorMessages));
                    this.carregando = false;
                    return;
                }

                // Requisição para gerar e enviar o boleto
                const sendResponse = await fetch('https://restrito.consorcioapice.com.br/apisite/Boleto/Send', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...this.formData,
                        document: rawDocument,
                        name: validateData.Name,
                        email: validateData.Email,
                        type: "Muller",
                        message: "Seu boleto está pronto."
                    })
                });

                if (!sendResponse.ok) {
                    this.alertaErro('Erro ao enviar o boleto.');
                    this.carregando = false;
                    return;
                }

                this.dialogData = {
                    group: this.formData.group,
                    quota: this.formData.quota,
                    document: this.formData.document
                };
                this.$refs.protocoloSucesso.showModal();
                this.formData = { group: '', quota: '', document: '' }; // Limpar formData

            } catch (error) {
                this.alertaErro('Erro ao enviar a requisição.');
            } finally {
                this.carregando = false; // Desativa o carregamento
            }
        },
        documentoValido(cpfcnpj) {
            let rawValue = cpfcnpj.replace(/\D/g, '');

            if (this.formattedDocument === '') {
                return false
            } else if (rawValue.length == 11) {
                if (!validarCPF(cpfcnpj)) {
                    this.alertaErro('Insira um documento válido');
                    return false;
                } else {
                    return true;
                }
            } else if (rawValue.length == 14) {
                if (!validarCnpj(cpfcnpj)) {
                    this.alertaErro('Insira um documento válido');
                    return false;
                } else {
                    return true;
                }
            }

        },
        grupoValido(grupo) {
            if (grupo.length == '') {
                this.alertaErro('Insira um grupo válido');
                return false;
            }
            return true;
        },
        cotaValido(quota) {
            if (quota.length == '') {
                this.alertaErro('Insira uma cota válida');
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
        closeDialog() {
            this.$refs.protocoloSucesso.close(); // Fecha o diálogo
        },
    }
};
</script>
<style scoped>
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