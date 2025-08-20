<template>
    <Alternativo />
    <Diferenciais />
    <ComoFunciona />
    <Numeros />
    <Contato />
    <Predio />
    <Duvidas />
</template>

<script>
import Diferenciais from '@/components/Diferenciais.vue';
import Duvidas from '@/components/Duvidas.vue';
import Contato from '@/components/Contato.vue';
import Alternativo from '@/components/Alternativo.vue';
import Predio from '@/components/Predio.vue';
import Numeros from '@/components/Numeros.vue';
import ComoFunciona from '@/components/ComoFunciona.vue';

export default {
    name: "MainPage",
    components: {
        Diferenciais,
        Duvidas,
        Contato,
        Alternativo,
        Predio,
        Numeros,
        ComoFunciona
    }
}
</script>