<template>
    <section id="Produtos" class="bg-zinc-50">
        <DetalhesConsorcio titulo="Conheça nossas soluções para cada segmento" :imagem="urlImagem" :sembotao="true"
            id="0" />
        <OpcoesConsorcio />
    </section>
</template>

<script>
import OpcoesConsorcio from '@/components/OpcoesConsorcio.vue';
import DetalhesConsorcio from '@/components/DetalhesConsorcio.vue';

export default {
    name: 'Consorcios',
    components: {
        OpcoesConsorcio,
        DetalhesConsorcio,


    },
    data() {
        return {
            urlImagem: require("../assets/bg_consorcios.jpg")
        }
    }
}
</script>

<style scoped></style>
