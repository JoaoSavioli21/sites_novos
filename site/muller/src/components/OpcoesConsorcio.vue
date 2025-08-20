<template>

    <div class="w-full px-6 lg:px-48 py-12 flex flex-col gap-y-12">

        <div class="bg-white shadow-lg flex lg:flex-row flex-col rounded-lg" v-for="opcao in opcoes" :key="opcao.id">
            <div
                class="w-full h-[260px] lg:h-[350px] lg:w-1/3 overflow-hidden rounded-t-lg lg:rounded-t-none lg:rounded-l-lg box-border">
                <img :src="opcao.imagem" class="w-full h-full object-cover sm:rounded-l-lg" alt="">
            </div>
            <div class="flex flex-col justify-between py-4 lg:py-12 lg:w-2/3 w-full">
                <div class="px-6 lg:px-12 py-2 lg:py-6">
                    <h2 class="text-3xl max-[600px]:text-xl font-bold">{{ opcao.titulo }}</h2>
                    <p class="text-lg text-gray-600 mt-6 max-[600px]:text-sm">{{ opcao.texto }}</p>
                </div>
                <div class="flex px-6 lg:px-12 w-full lg:w-max lg:mt-0 mt-4">
                    <router-link :to="{ name: 'consorcio_simulacao', params: { id: opcao.id } }" class="p-0">
                        <button
                            class="px-6 py-1 min-[1900px]:py-2 min-[1900px]:text-2xl bg-zinc-800 font-semibold text-white rounded-md botao-simule-agora">Simule
                            agora</button>
                    </router-link>
                </div>
            </div>
        </div>
    </div>

</template>

<script>
export default {
    name: 'OpcoesConsorcio',
    mounted() {
        this.carregaPixel()
    },
    methods: {
        carregaPixel() {
            // Botão simular
            const botaoSimular = document.querySelector(".botao-simule-agora")

            if (botaoSimular) {
                botaoSimular.addEventListener("click", function () {
                    if (typeof window.fbq === "function") {
                        window.fbq('trackCustom', 'Clique_Simulador')
                    }
                })
            }
        }
    },
    data() {
        return {
            opcoes: [
                {
                    id: 1,
                    titulo: "Compactadores",
                    texto: "Adquira seu compactador com um consórcio planejado para sua necessidade. Condições facilitadas e flexibilidade nos lances.",
                    imagem: require('../assets/compactador.png'),
                    routerSaibaMais: "/consorcio_agricola"
                },
                {
                    id: 2,
                    titulo: "Retroescavadeiras",
                    texto: "Invista em retroescavadeiras com planos flexíveis e diversas opções de lance.",
                    imagem: require("../assets/retro.jpg"),
                    routerSaibaMais: "/consorcio_retroescavadeiras"
                },

            ]
        }
    }
}

</script>