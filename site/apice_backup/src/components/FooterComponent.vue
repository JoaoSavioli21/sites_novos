<template>
    <footer class="footer bg-base-200 text-base-content py-10 px-20 md:px-40 max-[600px]:px-4">
        <!-- Modal de Sucesso -->
        <div v-if="isSuccessModalOpen"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" role="dialog"
            aria-labelledby="success-modal-title" aria-modal="true">
            <div class="bg-white w-full max-w-md rounded-lg shadow-lg animate__animated animate__fadeInLeft">
                <div class="text-modal p-6">
                    <h3 id="success-modal-title" class="text-lg font-bold text-center">
                        Mensagem enviada com sucesso!
                    </h3>
                </div>
                <div class="flex justify-center mt-6">
                    <button @click="closeSuccessModal"
                        class="text-lg px-4 py-2 rounded-md bg-blue-500 text-white font-semibold transition duration-300 ease-in-out transform hover:scale-105 mb-6">
                        Fechar
                    </button>
                </div>
            </div>
        </div>
        <nav>
            <div>
                <h6 class="footer-title mb-0">Suporte ao Cliente</h6>
                <span><b>Tel.:</b> +55 11 4858-2720</span><br>
                <span><b>Whatsapp:</b> +55 11 91783-0719</span><br>
                <span><b>Whatsapp 2:</b> +55 11 94496-2444</span>
            </div>
            <div>
                <h6 class="footer-title mb-0 mt-4">Horário de Atendimento</h6>
                <span>Segunda à sexta: 08:00 às 18:00</span>
            </div>
            <div>
                <h6 class="footer-title mb-0 mt-4">E-mail para contato</h6>
                <span class="link link-hover">contato@consorcioapice.com.br</span>
            </div>
        </nav>
        <nav>
            <a href="https://abac.org.br/" target="_blank"><img src="../assets/abac.png" alt=""
                    class="w-[110px] h-auto"></a>
        </nav>
        <div class="flex justify-between">
            <nav class="w-[45%] flex flex-col gap-y-2">
                <h6 class="footer-title">Consórcios</h6>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 1 } }" class="p-0">
                    <a class="link link-hover">Máquinas Agrícolas</a>
                </router-link>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 2 } }" class="p-0">
                    <a class="link link-hover">Máquinas Industriais</a>
                </router-link>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 3 } }" class="p-0">
                    <a class="link link-hover">Implementos Rodoviários</a>
                </router-link>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 4 } }" class="p-0">
                    <a class="link link-hover">Embarcações</a>
                </router-link>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 5 } }" class="p-0">
                    <a class="link link-hover">Imóveis</a>
                </router-link>
                <router-link :to="{ name: 'consorcio_simulacao', params: { id: 6 } }" class="p-0">
                    <a class="link link-hover">Veículos</a>
                </router-link>
            </nav>
            <nav class="w-[45%] flex flex-col gap-y-2">
                <h6 class="footer-title">Links</h6>
                <a class="link link-hover" @click="openDialog('DemosFinc')">Demonstrações financeiras</a>
                <div class="contato-box cursor-pointer" @click="openModal('trabalhe')">
                    <div class="relative">
                        <a class="link link-hover">Trabalhe conosco</a>
                    </div>
                </div>
                <div class="contato-box cursor-pointer" @click="openModal('parceiro')">
                    <div class="relative">
                        <a class="link link-hover">Torne-se um parceiro</a>
                    </div>
                </div>
                <a class="link link-hover"
                    href="https://restrito.consorcioapice.com.br/restrito/NewPDF/politica_de_privacidade.PDF"
                    target="_blank">
                    Política de
                    privacidade
                </a>
                <a class="link link-hover"
                    href="https://restrito.consorcioapice.com.br/restrito/NewPDF/Relatorio_da_Ouvidoria.PDF"
                    target="_blank">Relatório de ouvidoria</a>
                <a class="link link-hover"
                    href="https://restrito.consorcioapice.com.br/restrito/NewPDF/Novo_Contrato_Apice.PDF"
                    target="_blank">Contrato de adesão</a>
                <a class="link link-hover"
                    href="https://restrito.consorcioapice.com.br/restrito/NewPDF/Educacao_Financeira.PDF"
                    target="_blank">Educação financeira</a>
            </nav>
        </div>
    </footer>
    <footer class="footer bg-base-200 text-base-content border-base-300 border-t px-10 py-4 px-40 max-[600px]:px-4">
        <aside class="grid-flow-col items-center ">
            <img src="../assets/logo.png" alt="" class="w-[80px] h-auto">
            <i class="ml-4 text-zinc-400 text-xs">
                Ápice Administradora de Consórcios Ltda. CNPJ:03.762.583/0001-86, Endereço: Av.Plaza, nº6 Sala A-2
                Edifício Campus Office - Jardim
                Paraiso, Itu-SP, 13302-100 - Fiscalizado e Autorizado pelo Banco Central do Brasil através do
                Certificado de Autorização nº 03/00/223/88 em conformidade com a Lei 11.795, de 08 de outubro de 2008.
            </i>
        </aside>
        <nav class="md:place-self-center md:justify-self-end">
            <div class="grid grid-flow-col gap-4">
                <a href="https://api.whatsapp.com/send/?phone=5511998916837&text&type=phone_number&app_absent=0"
                    target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <path
                            d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                </a>
                <a href="https://www.instagram.com/consorcioapice/" target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <path
                            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                </a>

            </div>
        </nav>
        <!--Modal para Demonstração Financeira-->
        <dialog ref="demonsFinc" class="modal w-screen h-screen flex justify-center items-center">
            <div class="modal-box">
                <h1 class="font-bold text-2xl">Demonstração Financeira</h1>
                <div class="w-full h-full flex justify-center items-center" v-if="!items">
                    <span class="loading loading-spinner text-info"></span>
                </div>
                <table class="demo-finance-table">
                    <tbody>
                        <tr v-for="item in items" :key="item.nome">
                            <td>
                                <a :href="item.link" target="_blank" class="link">{{ item.nome }}</a>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="modal-action">
                    <button @click="closeDialog"
                        class="mt-4 text-lg px-4 py-2 rounded-md bg-white border-2 border-blue-500 hover:bg-blue-600 hover:text-white text-blue-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                        Fechar
                    </button>
                </div>
            </div>
        </dialog>
        <!-- Modal Trabalhe Conosco -->
        <div v-if="isTrabalheModalOpen"
            class="fixed inset-0 z-[500] flex items-center justify-center bg-black bg-opacity-50"
            @click.self="closeModal">
            <div class="bg-white w-full max-w-md rounded-lg shadow-lg animate__animated animate__fadeInLeft pb-4">
                <div class="text-modal p-6">
                    <h3 class="text-lg font-bold">Trabalhe <span class="text-sky-500">conosco!</span></h3>
                </div>
                <div class="px-6 py-2">
                    <form @submit.prevent="handleSubmit('send-work')">
                        <div class="flex flex-wrap">
                            <label class="block form-control w-full">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Nome*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-500 px-3 py-2 rounded-md w-full focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" v-model="name" required>
                            </label>

                            <label class="block form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">E-mail*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-500 px-3 py-2 rounded-l-md w-full focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="email" v-model="email" @input="checkEmail" required>
                                <div v-if="emailError" class="text-red-500 text-xs mt-1">{{ emailError }}</div>
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Telefone*</span>
                                </div>
                                <input
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-r-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" :value="phone" @input="updatePhoneNumber" maxlength="14">
                            </label>

                            <label class="inline form-control w-1/3">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">UF*</span>
                                </div>
                                <select name="" id="uf" v-model="uf" @change="cidades()"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-l-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                    <option v-for="estado in estados.estados" :key="estado.sigla" :value="estado.sigla">
                                        {{ estado.nome }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-2/3">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md"
                                        :class="{ 'text-gray-400': !uf }">Cidade*</span>
                                </div>
                                <select name="" id="cidade" :disabled="!uf" :class="{ 'border-gray-400': !uf }"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-r-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
                                    v-model="city">
                                    <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                        {{ cidade }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-full mt-4">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Mensagem*</span>
                                </div>
                                <textarea v-model="mensagem"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    style="resize: none; height: 100px;" maxlength="500"
                                    placeholder="Escreva sua mensagem (até 500 caracteres)"></textarea>
                                <small class="text-gray-500">{{ mensagem.length }}/500 caracteres</small>
                            </label>

                            <label class="inline form-control w-full" v-if="captchaValid == false">
                                <Captcha @captcha-valid="handleCaptchaValid" />
                            </label>
                        </div>

                        <div class="flex justify-center mt-6" v-if="captchaValid == true">
                            <button type="submit" :disabled="carregando"
                                class="text-lg w-full px-4 py-2 rounded-md bg-white border-2 border-blue-500 hover:bg-blue-600 hover:text-white text-blue-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                                <span v-if="carregando" class="loader"></span>
                                <span v-else>Enviar</span>
                            </button>
                        </div>
                    </form>
                </div>
                <button @click="closeModal" class="absolute top-2 right-2 text-gray-500 hover:text-gray-700"><img
                        data-v-35e88b7e=""
                        src="data:image/png;base64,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"
                        alt="" class="size-[30px]"></button>
            </div>
        </div>
        <!-- Modal Torne-se um Parceiro -->
        <div v-if="isParceiroModalOpen"
            class="fixed inset-0 z-[500] flex items-center justify-center bg-black bg-opacity-50"
            @click.self="closeModal">
            <div class="bg-white w-full max-w-md rounded-lg shadow-lg animate__animated animate__fadeInLeft pb-4">
                <div class="text-modal p-6">
                    <h3 class="text-lg font-bold">Torne-se um <span class="text-sky-500">parceiro!</span></h3>
                </div>
                <div class="px-6 py-2">
                    <form @submit.prevent="handleSubmit('send-partner')">
                        <div class="flex flex-wrap">
                            <label class="block form-control w-full">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Nome*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-500 px-3 py-2 rounded-md w-full focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" v-model="name" required>
                            </label>

                            <label class="block form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">E-mail*</span>
                                </div>
                                <input
                                    class="block border-[1px] border-sky-500 px-3 py-2 rounded-l-md w-full focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="email" v-model="email" @input="checkEmail" required>
                                <div v-if="emailError" class="text-red-500 text-xs mt-1">{{ emailError }}</div>
                            </label>

                            <label class="inline form-control w-1/2">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Telefone*</span>
                                </div>
                                <input
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-r-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    type="text" :value="phone" @input="updatePhoneNumber" maxlength="14">
                            </label>

                            <label class="inline form-control w-1/3">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">UF*</span>
                                </div>
                                <select name="" id="uf" v-model="uf" @change="cidades()"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-l-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer">
                                    <option v-for="estado in estados.estados" :key="estado.sigla" :value="estado.sigla">
                                        {{ estado.nome }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-2/3">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md"
                                        :class="{ 'text-gray-400': !uf }">Cidade*</span>
                                </div>
                                <select name="" id="cidade" :disabled="!uf" :class="{ 'border-gray-400': !uf }"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-r-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0 cursor-pointer"
                                    v-model="city">
                                    <option v-for="cidade in cidades_uf" :key="cidade" :value="cidade">
                                        {{ cidade }}
                                    </option>
                                </select>
                            </label>

                            <label class="inline form-control w-full mt-4">
                                <div class="label">
                                    <span class="label-text text-sky-500 -mb-2 text-md">Mensagem*</span>
                                </div>
                                <textarea v-model="mensagem"
                                    class="block border-[1px] w-full border-sky-500 px-3 py-2 rounded-md focus:ring-sky-700 focus:ring-offset-2 focus:ring-1 focus:outline-0"
                                    style="resize: none; height: 100px;" maxlength="500"
                                    placeholder="Escreva sua mensagem (até 500 caracteres)"></textarea>
                                <small class="text-gray-500">{{ mensagem.length }}/500 caracteres</small>
                            </label>

                            <label class="inline form-control w-full" v-if="captchaValid == false">
                                <Captcha @captcha-valid="handleCaptchaValid" />
                            </label>
                        </div>

                        <div class="flex justify-center mt-6" v-if="captchaValid == true">
                            <button type="submit" :disabled="carregando"
                                class="text-lg w-full px-4 py-2 rounded-md bg-white border-2 border-blue-500 hover:bg-blue-600 hover:text-white text-blue-500 font-semibold transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                                <span v-if="carregando" class="loader"></span>
                                <span v-else>Enviar</span>
                            </button>
                        </div>
                    </form>
                </div>
                <button @click="closeModal" class="absolute top-2 right-2 text-gray-500 hover:text-gray-700"><img
                        data-v-35e88b7e=""
                        src="data:image/png;base64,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"
                        alt="" class="size-[30px]"></button>
            </div>
        </div>

    </footer>
    <div class="w-full py-2 text-center bg-sky-500">
        <p class="text-sm text-white">© 2024 Consórcio Nacional Ápice. Todos os direitos reservados.</p>
    </div>
</template>

<script>
import { ref } from 'vue';
import json from '@/data.json';
import Captcha from './Captcha.vue';

export default {
    name: 'FooterComponent',
    setup() {
        const demonsFinc = ref(null);
        const items = ref(null);

        const fetchItems = async () => {
            try {
                const response = await fetch(`https://restrito.consorcioapice.com.br/apisite/DemosFinc`);
                if (response.ok) {
                    items.value = await response.json();
                } else {
                    console.error('Erro ao buscar os dados da API');
                }
            } catch (error) {
                console.error('Erro na comunicação com a API', error);
            }
        };

        const openDialog = (type) => {
            fetchItems();
            if (type === 'DemosFinc') {
                demonsFinc.value.showModal();
            }
        };

        const closeDialog = () => {
            demonsFinc.value.close();
        };

        return {
            demonsFinc,
            openDialog,
            closeDialog,
            items,
        };
    },
    data() {
        return {
            name: '',
            email: '',
            phone: '',
            uf: '',
            city: '',
            cidades_uf: [],
            estados: json,
            mensagem: '',
            emailError: '',
            carregando: false,
            isTrabalheModalOpen: false,
            isParceiroModalOpen: false,
            isSuccessModalOpen: false,
            captchaValid: false
        };
    },
    components: {
        Captcha
    },
    methods: {
        handleCaptchaValid(isValid) {
            // Atualiza a variável `captchaInvalid` com base na validade do CAPTCHA
            this.captchaValid = isValid;
            if (isValid == false) {
                alert("Captcha Inválido");
            }
        },
        openModal(type) {
            if (type === 'trabalhe') {
                this.isTrabalheModalOpen = true;
                this.resetForm();
            } else if (type === 'parceiro') {
                this.isParceiroModalOpen = true;
                this.resetForm();
            }
            document.body.classList.add('overflow-hidden');
        },
        closeModal() {
            this.captchaValid = false;
            this.isTrabalheModalOpen = false;
            this.isParceiroModalOpen = false;
            this.resetForm();
            document.body.classList.remove('overflow-hidden');
        },
        closeSuccessModal() {
            this.isSuccessModalOpen = false;
            document.body.classList.remove('overflow-hidden');
        },
        resetForm() {
            this.captchaValid = false;
            this.name = '';
            this.email = '';
            this.phone = '';
            this.uf = '';
            this.city = '';
            this.mensagem = '';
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

        checkEmail() {
            const emailPattern = /.+@.+\..+/;
            this.emailError = emailPattern.test(this.email) ? '' : 'Por favor, insira um e-mail válido.';
        },
        async handleSubmit(endpoint) {
            if (this.captchaValid == false) {
                alert("Valide o captcha!");
                return;
            }
            this.checkEmail();
            if (this.emailError) {
                return;
            }
            this.carregando = true;

            const formData = {
                name: this.name,
                phone: this.phone,
                email: this.email,
                uf: this.uf,
                city: this.city,
                message: this.mensagem
            };

            try {
                const response = await fetch(`https://restrito.consorcioapice.com.br/apisite/Contato/${endpoint}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                console.log(result);
                this.isSuccessModalOpen = true;
                this.isTrabalheModalOpen = false;
                this.isParceiroModalOpen = false;
            } catch (error) {
                console.error('Erro ao enviar a mensagem:', error);
                alert("Houve um erro ao enviar a mensagem. Tente novamente mais tarde.");
            } finally {
                this.carregando = false;
                setTimeout(() => {
                    this.isModalOpen = false;
                    this.isSuccessModalOpen = true;
                }, 1);
            }
        },

        handleClickOutside(event) {
            if (event.target.classList.contains('modal-overlay')) {
                this.closeModal();
            }
        },

        cidades() {
            this.estados.estados.forEach(element => {
                if (element.sigla === this.uf) {
                    this.cidades_uf = element.cidades;
                }
            });
        }
    },
    mounted() {
        this.estados = json;
    }
};
</script>


<style scoped>
.demo-finance-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
    margin-bottom: 1rem;
    box-shadow: 0 4px 6px rgba(14, 165, 233, 0.1), 0 2px 4px rgba(14, 165, 233, 0.3);
}

.demo-finance-table td {
    border: 1px solid rgba(14, 165, 233, 0.3);
    padding: 8px;
    text-align: center;
    border-radius: 5px;
}

.demo-finance-table th {
    background-color: #38bdf8;
    color: white;
    text-align: center;
    padding: 10px;
    border-radius: 5px;
}

.demo-finance-table tr:nth-child(even) {
    background-color: #f9f9f9;
}

.demo-finance-table tr:hover {
    background-color: #f1f1f1;
}

.demo-finance-table a.link {
    color: #3490dc;
    text-decoration: none;
    transition: color 0.2s ease;
}

.demo-finance-table a.link:hover {
    color: #1d72b8;
    text-decoration: underline;
}

svg {
    filter: invert(9%) sepia(7%) saturate(4271%) hue-rotate(176deg) brightness(93%) contrast(83%);
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-content {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    max-width: 400px;
    width: 100%;
}

.overflow-hidden {
    overflow: hidden;
}
</style>