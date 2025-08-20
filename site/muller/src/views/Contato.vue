<template>
    <section id="contato">
        <div
            class="w-full bg-zinc-800 flex justify-start px-4 sm:px-60 px-8 items-end h-[220px] min-[1900px]:h-[240px] border-b-2 border-gray-200">
            <router-link to="/">
                <a class="cursor-pointer filtro-branco">
                    <svg xmlns="http://www.w3.org/2000/svg" class="size-[40px] sm:size-[50px] mb-[59px] sm:mb-[52px]"
                        viewBox="0 0 24 24">
                        <path
                            d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                        <path
                            d="m12.707 8.707-1.414-1.414L6.586 12l4.707 4.707 1.414-1.414L10.414 13H16v-2h-5.586l2.293-2.293z" />
                    </svg>
                </a>
            </router-link>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-zinc-50 mb-[50px] ml-4 sm:ml-8 text-center py-2">
                CONTATO
            </h1>
        </div>
        <div class="w-full h-fit min-[1900px]:h-[60vh] flex justify-start items-center">
            <div class="md:px-32 xl:px-60 md:py-12 p-6 grid lg:grid-cols-2 lg:gap-72 gap-6 w-full">
                <!-- Grid com 2 colunas e espaço entre os itens -->
                <!-- Coluna 1 -->
                <div class="flex flex-col gap-8">


                    <div class="contato-box w-max">
                        <div class="relative">
                            <h1 class="text-xl font-bold text-gray-500 w-screen">Para vendas e Informações:</h1>
                            <h1 class="text-3xl font-bold text-gray-800">Whatsapp</h1>
                            <div class="h-[4px] w-[30px] bg-yellow-400"></div>
                            <div class="flex items-center mt-4">
                                <img src="../assets/whatsapp-icon.svg" class="hidden sm:flex size-[35px]">
                                <p @click="redirecionaWhatsapp('5511998916837')"
                                    class="cursor-pointer text-yellow-500 text-lg font-semibold sm:ml-5 underline">
                                    +55 11 99891-6837</p>
                            </div>
                        </div>
                    </div>

                    <div class="contato-box w-max">
                        <div class="relative">
                            <h1 class="text-xl font-bold text-gray-500 w-screen">Para demais fins:</h1>
                            <h1 class="text-3xl font-bold text-gray-800">Telefone fixo</h1>
                            <div class="h-[4px] w-[30px] bg-yellow-400"></div>
                            <div class="flex items-center mt-4">
                                <img src="../assets/phone-icon.svg" class="hidden sm:flex size-[35px]">
                                <p class="text-yellow-500 text-lg font-semibold sm:ml-5">+55 11 4858-2720</p>
                            </div>
                        </div>
                    </div>

                    <div class="contato-box">
                        <div class="relative">
                            <h1 class="text-3xl font-bold text-gray-800">DDG</h1>
                            <div class="h-[4px] w-[30px] bg-yellow-400"></div>
                            <div class="flex items-center mt-4">
                                <img src="../assets/phone-icon.svg" class="hidden sm:flex size-[35px]">
                                <p class="text-yellow-500 text-lg font-semibold sm:ml-5">0800 591 0777</p>
                            </div>


                        </div>
                    </div>
                </div>

                <!-- Coluna 2 -->
                <div class="flex flex-col gap-8">
                    <div class="contato-box">
                        <div class="relative">
                            <h1 class="text-3xl font-bold text-gray-800">Ouvidoria</h1>
                            <div class="h-[4px] w-[30px] bg-yellow-400"></div>
                            <div class="flex items-center mt-4">
                                <img src="../assets/phone-icon.svg" class="hidden sm:flex size-[35px]">
                                <p class="text-yellow-500 text-lg font-semibold sm:ml-5">0800 591 0707</p>
                            </div>
                        </div>
                    </div>

                    <div class="contato-box">
                        <div class="relative">
                            <h1 class="text-3xl font-bold text-gray-800">E-mail</h1>
                            <div class="h-[4px] w-[30px] bg-yellow-400"></div>
                            <div class="flex items-center mt-4 ">
                                <img src="../assets/mail-icon.svg" class="hidden sm:flex size-[35px]">
                                <a href="mailto:contato@consorciomahindra.com.br"
                                    class="text-yellow-500 text-md sm:text-lg font-semibold sm:ml-5 underline">contato@consorcioapice.com.br</a>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "ContatoPage",
    methods: {
        redirecionaWhatsapp(numero) {
            let mensagem = `Olá!`
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
            window.open(url, '_blank')
        }
    }
}
</script>

<style scoped></style>