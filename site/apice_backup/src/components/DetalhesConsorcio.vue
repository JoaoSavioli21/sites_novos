<template>
    <div
        class="w-full bg-white flex justify-start px-4 sm:px-60 px-8 items-end h-[210px] min-[1900px]:h-[250px] border-b-2 border-gray-200">
        <router-link to="/">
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
            PRODUTOS
        </h1>
    </div>
    <div class="w-full h-[450px] bg-zinc-50 overflow-hidden relative flex justify-center items-center">

        <img :src="imagem" alt="" class="object-cover w-full h-full absolute object-center z-[10]">
        <div class="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-[20]"></div>
        <div class="flex flex-col z-[30] items-center">
            <h1 class="text-4xl xl:text-6xl font-semibold text-white text-center max-w-[800px]">{{ titulo }}</h1>
            <router-link :to="{ name: 'consorcio_simulacao', params: { id: this.id } }" class="p-0">
                <button v-if="!sembotao"
                    class="px-8 py-[0.3rem] text-xl bg-blue-500 text-white font-semibold rounded-md w-max mt-6">
                    Simule já</button>
            </router-link>
        </div>
    </div>
    <!--<div class="w-full lg:w-full px-6 lg:px-48 py-20">
        <h1 class="text-5xl font-semibold">{{ titulo }}</h1>
        <p class="mt-6 text-lg text-zinc-600" v-html="descricao1"></p>
    </div>-->

    <!--<div class="w-full bg-zinc-150 px-6 xl:px-48 flex justify-between flex-col lg:flex-row">
        <div class="w-full lg:w-3/5">
            <h1 class="text-5xl font-semibold">Pensou bem, pensou em Ápice</h1>
            <ul id="vantagens" v-html="descricao2" class="mt-6 text-sm text-gray-700">

            </ul>
        </div>
        <div class="w-full lg:w-[400px] h-[300px] lg:h-[600px] overflow-hidden relative mt-12 lg:mt-0 shadow-lg">
            <img :src="imagem" alt="" class="object-cover w-full h-full absolute object-center z-[10] rounded-md">
            <div class="absolute top-0 left-0 w-full h-full bg-black opacity-20 z-[20] rounded-md"></div>
        </div>
    </div>
    -->
</template>

<script>
export default {
    name: "DetalhesConsorcio",
    props: {
        titulo: {
            type: String,
            required: true
        },
        descricao1: {
            type: String,
            required: true
        },
        descricao2: {
            type: String,
            required: true
        },
        imagem: {
            type: String,
            required: true
        },
        sembotao: {
            type: Boolean,
            required: false
        },
        id: {
            type: Number,
            required: true
        }
    }
}
</script>

<style scoped>
.vantagens_card svg {
    margin-top: 60px;
}

.vantagens_card:hover svg {
    margin-top: 10px;
    width: 60px;
    height: auto;
}

.vantagens_card:hover h2 {
    font-size: medium;
}


.vantagens_card:hover .vantagens_card_texto {
    bottom: 30px !important;
}
</style>