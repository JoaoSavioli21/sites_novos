<template>
    <section id="Produtos" class="bg-zinc-50">
        <DetalhesConsorcio titulo=" " :sembotao="true" id="0" />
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


    }
}
</script>

<style scoped></style>
