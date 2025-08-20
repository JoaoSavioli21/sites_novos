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
                    <p class="text-lg mt-6 max-[600px]:text-sm">{{ opcao.texto }}</p>
                </div>
                <div class="flex px-6 lg:px-12 w-full lg:w-max lg:mt-0 mt-4">
                    <router-link :to="{ name: 'consorcio_simulacao', params: { id: opcao.id } }" class="p-0">
                        <button
                            class="px-6 py-1 min-[1900px]:py-2 min-[1900px]:text-2xl bg-sky-500 font-semibold text-white rounded-md">Simule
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
    data() {
        return {
            opcoes: [
                {
                    id: 1,
                    titulo: "Máquinas Agrícolas",
                    texto: "Planos mensais, semestrais e anuais para aquisição de máquinas e implementos de pequeno a grande porte.",
                    imagem: require('../assets/bg_consorcio_agricola.jpg'),
                    routerSaibaMais: "/consorcio_agricola"
                },
                {
                    id: 2,
                    titulo: "Máquinas Industriais",
                    texto: "Créditos para máquinas de construção, pavimentação e movimentação de cargas. Planos com parcelas flexíveis e diversas opções de lance para clientes finais e de locação.",
                    imagem: require("../assets/bg_consorcio_industrial.jpg"),
                    routerSaibaMais: "/consorcio_industrial"
                },
                {
                    id: 3,
                    titulo: "Caminhões e Implementos",
                    texto: "Créditos para baús sobre chassis, carretas e aparelhos de refrigeração, com prazos longos e parcelas acessíveis.",
                    imagem: require("../assets/bg_consorcio_implementos.jpg"),
                    routerSaibaMais: "/consorcio_implementos"
                },
                {
                    id: 4,
                    titulo: "Embarcações",
                    texto: "Condições de crédito exclusivas para o segmento náutico. Entre em contato conosco e confira nossos planos e condições.",
                    imagem: require("../assets/bg_consorcio_embarcacao.jpg"),
                    routerSaibaMais: "/consorcio_embarcacao"
                },
                {
                    id: 5,
                    titulo: "Imóveis",
                    texto: "Prazos e planos flexíveis e adaptados ao cronograma de compra ou de construção de imóveis residenciais ou comerciais.",
                    imagem: require("../assets/bg_consorcio_imovel.jpg"),
                    routerSaibaMais: "/consorcio_imovel"
                },
                {
                    id: 6,
                    titulo: "Automóveis e Veículos de coleção",
                    texto: "Prazos longos e as melhores taxas e condições do mercado, com soluções especiais para frotas, transportadoras e empresas de locação.",
                    imagem: require("../assets/bg_consorcio_veiculo.jpg"),
                    routerSaibaMais: "/consorcio_veiculo"
                },

            ]
        }
    }
}

</script>