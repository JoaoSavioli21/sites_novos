<template>
    <nav
        class="w-screen px-4 md:px-8 lg:px-60 flex justify-between max-[600px]:justify-center z-[100] fixed top-0 transition-all duration-300 min-[1900px]:h-[74px] items-center bg-white shadow-md h-[60px]">

        <router-link :to="'/'" class="p-0">

            <div class="logo transition-all w-[110px] min-[1900px]:w-[150px] flex justify-center cursor-pointer ">
                <img src="../assets/logo.png" alt="" class="transition-all w-[90px] min-[1900px]:w-[100px]">
            </div>
        </router-link>
        <div
            class="navbar-buttons absolute hidden md:inline md:static w-max min-w-[500px] transition-all flex justify-center relative">
            <ul class="mt-2 flex justify-center">

                <li v-for="item in navItemsAtivados" :key="item.id"
                    class="nav_item inline-block text-sm text-center font-regular hover:cursor-pointer w-[25%] min-[1900px]:text-md overflow-hidden h-fit text-gray-500"
                    :class="{ 'text-sky-400': item.ativo, 'servicos': item.id == 4 }"
                    @mouseenter="item.id == 4 ? mouseBotao() : menuServicos = false"
                    @mouseleave="mouseSobre = false, fechaMenu()">

                    <router-link :to="item.route">
                        <a :href="item.href" class="px-5 block" @click="ativarItem(item.id)">

                            {{ item.text }}

                        </a>
                    </router-link>

                    <div class="flex w-full justify-center z-[220] pointer-events-none relative">
                        <div class="relative w-[70%] h-[2px] bg-sky-300 underline_hover" :class="[{ 'bg-sky-400': item.id == 1 }, { 'underline2': item.id == 2 }, { 'underline3': item.id == 3 },
                        { 'bg-lime-500': item.id == 4 }
                        ]"></div>
                    </div>

                    <div v-if="item.id == 4 && menuServicos"
                        class="mt-[-3px] min-[1900px]:mt-[-7px] absolute w-max px-2 py-4 bg-white z-[210]"
                        @mouseenter="mouseMenu()" @mouseleave="mouseSobreMenu = false, fechaMenu()">
                        <ul class="text-black gap-y-2 text-left menu_servicos">
                            <router-link class="p-0" :to="'/servicos/2_via_boleto'"
                                @click="menuServicos = false, ativarItem(4)">
                                <li>2º Via de boleto</li>
                            </router-link>

                            <router-link class="p-0" :to="'/servicos/resultados_assembleias'"
                                @click="menuServicos = false, ativarItem(4)">
                                <li>Resultado de Assembleias</li>
                            </router-link>

                            <router-link class="p-0" :to="'/servicos/envie_seu_lance'"
                                @click="menuServicos = false, ativarItem(4)">
                                <li>Lances</li>
                            </router-link>

                            <a class="p-0" target="_blank"
                                href="https://restrito.consorcioapice.com.br/restrito/NewRNP/RNPGruposNewLayout.asp"
                                @click="menuServicos = false">
                                <li>Grupos Encerrados</li>
                            </a>

                            <a class="p-0" target="_blank"
                                href="https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp"
                                @click="menuServicos = false">
                                <li>Área Restrita</li>
                            </a>

                            <a class="p-0" target="_blank"
                                href="https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp"
                                @click="menuServicos = false">
                                <li>Informe de bens e direitos</li>
                            </a>
                        </ul>
                        <div class="relative">
                            <div class="bg-sky-400 w-full h-[2px] absolute bottom-[-8px]"></div>
                        </div>
                    </div>

                </li>

            </ul>
        </div>

        <router-link :to="'/servicos/2_via_boleto'" @click="ativarItem(4)" class="p-0">
            <button
                class="boleto px-4 py-[4px] border-2 border-white hover:border-lime-200 bg-lime-500 hover:bg-white rounded-md font-medium transition hidden md:flex text-white text-sm min-[1900px]:text-md min-[1900px]:font-medium min-[1900px]:px-4">
                2ª Via boleto</button>
        </router-link>

        <div class="md:hidden absolute end-[20px] drawer w-max drawer-end z-[410]">
            <input id="my-drawer-4" type="checkbox" class="drawer-toggle" ref="drawerCheckbox" v-model="sidenavopen" />
            <div class="drawer-content">
                <label for="my-drawer-4" class="drawer-button cursor-pointer">
                    <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                        stroke="#000000" stroke-width="0.00024000000000000003">
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                            stroke-width="0.288"></g>
                        <g id="SVGRepo_iconCarrier">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5 8.25H4.5V6.75H19.5V8.25Z"
                                fill="#212121"></path>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5 12.75H4.5V11.25H19.5V12.75Z"
                                fill="#212121"></path>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5 17.25H4.5V15.75H19.5V17.25Z"
                                fill="#212121"></path>
                        </g>
                    </svg></label>
            </div>

            <div class="drawer-side">
                <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>

                <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 gap-y-2">
                    <div @click="this.$refs.drawerCheckbox.checked = false, this.sidenavopen = false"
                        class="cursor-pointer w-full flex justify-end">
                        <svg width="60px" height="60px" viewBox="-2.4 -2.4 28.80 28.80" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z"
                                    fill="#262626"></path>
                            </g>
                        </svg>
                    </div>
                    <div class="pb-6 w-full flex justify-center overflow-x-hidden">
                        <img src="../assets/logo.png" alt="" class="w-[130px] h-auto">
                    </div>
                    <li v-for="item in navItemsAtivados" :key="item.id"
                        class="inline-block text-black font-medium hover:cursor-pointer rounded-l-lg text-lg"
                        :class="([item.ativo ? 'bg-sky-500 text-white' : ''])">

                        <router-link :to="item.route" @click="ativarItem(item.id)">
                            <a :href="item.href" class="px-2 py-1 block">

                                {{ item.text }}

                            </a>
                        </router-link>
                    </li>

                    <li>
                        <router-link :to="'/servicos/2_via_boleto'" @click="ativarItem2Via()" class="p-0">
                            <a class="px-6 py-3 block inline-block font-medium hover:cursor-pointer rounded-l-lg text-lg w-80"
                                :class="([item2Via ? 'bg-sky-500 text-white' : 'text-black'])">
                                2ª Via do boleto
                            </a>
                        </router-link>
                    </li>

                    <li>
                        <a class="px-6 py-3 block inline-block font-medium hover:cursor-pointer rounded-l-lg text-lg w-80"
                            href="https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp"
                            target="_blank">
                            Informe de bens e direitos
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <div :class="([cookieOpen ? 'animate__backInLeft' : 'animate__backOutLeft'])"
        class="fixed bottom-[15px] left-[15px] w-[290px] lg:w-[400px] h-max bg-white rounded-lg shadow-lg z-[200] p-6 font-bold animate__animated">
        <div class="w-full text-xl">Valorizamos sua privacidade</div>
        <p class="text-gray-600 font-normal mt-2">Este site salva seu histórico de uso. Ao continuar navegando você
            concorda
            com a
            política de cookies e privacidade.</p>
        <div class="flex mt-4">
            <button class="px-6 p-2 rounded-lg text-sky-600 border-sky-500 border-2"
                @click="atualizaCookies(false)">Rejeitar</button>
            <button class="px-6 p-2 rounded-lg text-white bg-sky-500 ml-4"
                @click="atualizaCookies(true)">Aceitar</button>
        </div>
    </div>


    <div :class="([whatsappVisible ? 'aparecer' : 'escondido'])"
        class="z-[170] fixed end-[15px] bottom-[15px] transition-all" @click="redirecionaWhatsapp()">

        <a class="whatsappIcon flex cursor-pointer z-[20]">
            <img class="w-[50px] h-auto z-[20]" src="../assets/whatsapp.png" alt="">
        </a>
        <div
            class="z-[10] flex items-center transition-all duration-400 whatsappBox fixed w-[0px] h-[35px] px-3 py-1 bg-green-500 end-[25px] bottom-[15px] rounded-lg text-white font-semibold opacity-0 text-nowrap pointer-events-none">
            Nos chame no Whatsapp!
        </div>
    </div>

    <div v-if="!paginaSimulacao" :class="([whatsappVisible ? 'aparecer' : 'escondido2'])"
        class="botao-simular overflow-hidden z-[170] fixed start-[15px] bottom-[30px] transition-all">

        <router-link to="/consorcios" class="p-0">
            <div
                class="bg-sky-400 border-2 border-sky-100 cursor-pointer rounded-lg px-6 py-[5px] font-bold text-white">
                SIMULE JÁ</div>
        </router-link>
    </div>

    <div class="min-[1800px]:hidden flex absolute left-1/2 transform w-fit -translate-x-1/2 z-[200] justify-center items-center bottom-[50px] animate__animated flex-col"
        :class="([arrowVisible && this.$route.path === '/' ? 'animate__fadeIn' : 'animate__fadeOut'])">
        <span class="text-blue-500">Saiba mais</span>
        <img src="../assets/seta.svg" class="animate-bounce w-[20px] h-auto filtro-azul mt-2">
    </div>


</template>

<script>
export default {
    name: "Header",
    data() {
        return {
            sidenavopen: false,
            navbarcheck: false,
            menuServicos: false,
            paginaSimulacao: false,
            paginaInicial: true,
            timerId: null,
            position: "",
            isShrunk: false,
            yBackup: 0,
            itemAtivo: 1,
            item2Via: false,
            whatsappVisible: false,
            mouseSobre: false,
            mouseSobreMenu: false,
            navItems: [
                { id: 1, text: 'Início', href: '#diferenciais', route: '/' },
                { id: 2, text: 'Produtos', href: '', route: '/consorcios' },
                { id: 3, text: 'Contato', href: '', route: '/contatos' },
                { id: 4, text: 'Serviços', href: '', route: '/servicos' }
            ],
            cookieOpen: false,
            aceitaCookies: false,
            arrowVisible: true
        }
    },
    mounted() {
        window.addEventListener('scroll', this.handleScroll.bind(this));
        this.verificarUrl();
        const consent = localStorage.getItem("cookiesConsent");
        if (!consent) {
            this.cookieOpen = true;
        }
    },
    methods: {
        atualizaCookies(preferencia) {
            this.cookieOpen = false;
            this.aceitaCookies = preferencia;
            if (this.aceitaCookies) {
                localStorage.setItem("cookiesConsent", "accepted");
            } else {
                localStorage.setItem("cookiesConsent", "denied");
            }
        },
        ativarItem2Via() {
            this.item2Via = true
            this.itemAtivo = 10
            this.$refs.drawerCheckbox.checked = false;
            this.sidenavopen = false;
        },
        ativarItem(id) {
            this.item2Via = false
            this.itemAtivo = id
            this.$refs.drawerCheckbox.checked = false
            this.sidenavopen = false;
        },
        redirecionaAreaRestrita() {
            window.location.href = 'https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApice.asp'
        },
        handleScroll() {
            this.whatsappVisible = window.scrollY > 200
            if (this.arrowVisible) {
                this.arrowVisible = window.scrollY < 80
            }
            this.yBackup = window.scrollY

            this.isShrunk = window.scrollY > 50;
        },
        verificarUrl() {
            if (this.$route.path === '/') {
                this.ativarItem(1);
                this.paginaInicial = true;
                this.paginaSimulacao = false;
            } else if (this.$route.path === '/contatos') {
                this.ativarItem(3);
                this.paginaSimulacao = true;
                this.paginaInicial = false;
            } else if (this.$route.path === '/consorcios') {
                this.paginaSimulacao = true;
                this.paginaInicial = false;
                this.ativarItem(2);
            } else {
                this.paginaSimulacao = true;
                this.paginaInicial = false;
            }
            console.log(this.paginaInicial);
        },
        redirecionaWhatsapp() {

            const numero = '5511998916837'
            let mensagem = `Olá! Gostaria de saber mais sobre as opções de consórcio.`
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
            window.open(url, '_blank')

        },

        verificarMouse() {
            if (!this.mouseSobre) {
                this.menuServicos = false;
            }
        },

        mouseBotao() {
            this.mouseSobre = true;
            this.menuServicos = true;
        },

        mouseMenu() {
            this.mouseSobre = true;
            this.mouseSobreMenu = true;
        },

        fechaMenu() {
            if (!this.mouseSobre && !this.mouseSobreMenu) {
                this.menuServicos = false;
            }
        }
    },
    computed: {
        navItemsAtivados() {
            return this.navItems.map(item => ({
                ...item,
                ativo: this.itemAtivo === item.id
            }))
        }

    },
    watch: {
        $route() {
            this.verificarUrl();
        },
        mouseSobre(val) {
            if (val) {
                this.verificarMouse();
            }
        }
    }
}

</script>

<style>
.navdrop {
    animation: dropnav .5s ease-in-out;
    animation-fill-mode: forwards;
}

@keyframes dropnav {
    0% {
        right: -300px;
    }

    100% {
        right: 0px;
    }
}

.baixo {
    background-color: #ffffff;
    box-shadow: 2px 2px 5px 1px rgba(0, 0, 15, 0.5);
    height: 4rem;
}

.topo {
    background-color: transparent;
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
    height: 6rem;
}

.whatsappIcon:hover+.whatsappBox {
    width: 240px;
    opacity: 1;
}

.aparecer {
    transform: translateX(0px);
    opacity: 1 !important;
}

.escondido {
    transform: translateX(50px);
    opacity: 0 !important;
}

.escondido2 {
    transform: translateX(-50px);
    opacity: 0 !important;
}

.underline_hover {
    animation: move_underline 0.2s ease-in;
    animation-fill-mode: forwards;
}

.nav_item:hover .underline_hover {
    animation: move_underline_hover 0.2s ease-out;
    animation-fill-mode: forwards;
}

@keyframes move_underline_hover {
    0% {
        transform: translateX(-200px);
    }

    100% {
        transform: translateX(0px);
    }
}

@keyframes move_underline {
    0% {
        transform: translateX(0px);
    }

    100% {
        transform: translateX(200px);
    }
}

.menu_servicos li {
    padding-top: 7px;
    padding-bottom: 7px;
    padding-left: 25px;
    padding-right: 25px;
}

.menu_servicos li:hover {
    background-color: rgb(239, 239, 239);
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

.bg-lime-500 {
    background-color: #b5cd2a !important;
}

.underline2 {
    background: rgb(56, 189, 248);
    background: linear-gradient(90deg, rgba(56, 189, 248, 1) 0%, rgba(250, 204, 21, 1) 100%);
}

.underline3 {
    background: rgb(250, 204, 21);
    background: linear-gradient(90deg, rgba(250, 204, 21, 1) 0%, rgba(181, 205, 42, 1) 100%);
}

.filtro-azul {
    filter: brightness(0) saturate(100%) invert(51%) sepia(84%) saturate(2329%) hue-rotate(166deg) brightness(90%) contrast(95%);
}
</style>