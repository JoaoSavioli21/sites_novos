<template>

    <div
        class="flex flex-row items-center py-[30px] max-[600px]:py-[15px] mt-[50px] bg-zinc-50 z-20 relative shadow-md">

        <span class="absolute gradient-left h-full w-[80px] z-30 "></span>

        <div class="ticker-track flex flex-row items-center justify-start shrink-0 grow-0">

            <a href="https://www.bortolotoimplementos.com.br/consorcio/" target="_blank">
                <img src="../assets/parceiros_logo/logo_bortoloto.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://www.tratormaster.com.br/consorcios-e-financiamentos/#yanmar-consorcio" target="_blank">
                <img src="../assets/parceiros_logo/logo_jcb.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://lagross.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_lagross.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://www.lojalass.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_lass.png" alt="" class="ticker-img h-auto px-8 lass">
            </a>

            <a href="https://www.consorciomahindra.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_mahindra.png" alt="" class="ticker-img h-auto px-8 mahindra">
            </a>

            <a href="https://mullerbrasil.com/" target="_blank">
                <img src="../assets/parceiros_logo/logo_muller.png" alt="" class="ticker-img h-auto px-8 muller">
            </a>

            <a href="https://www.ventura.com.br/consorcio" target="_blank">
                <img src="../assets/parceiros_logo/logo_ventura.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://mmbmaquinas.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_mmb.png" alt="" class="ticker-img h-auto px-8 mmb">
            </a>

            <a href="https://www.supravel.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_ep.png" alt="" class="ticker-img h-auto px-8 ep">
            </a>

        </div>

        <div class="ticker-track flex flex-row items-center justify-start shrink-0 grow-0">
            <a href="https://www.bortolotoimplementos.com.br/consorcio/" target="_blank">
                <img src="../assets/parceiros_logo/logo_bortoloto.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://www.tratormaster.com.br/consorcios-e-financiamentos/#yanmar-consorcio" target="_blank">
                <img src="../assets/parceiros_logo/logo_jcb.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://lagross.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_lagross.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://www.lojalass.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_lass.png" alt="" class="ticker-img h-auto px-8 lass">
            </a>

            <a href="https://www.consorciomahindra.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_mahindra.png" alt="" class="ticker-img h-auto px-8 mahindra">
            </a>

            <a href="https://mullerbrasil.com/" target="_blank">
                <img src="../assets/parceiros_logo/logo_muller.png" alt="" class="ticker-img h-auto px-8 muller">
            </a>

            <a href="https://www.ventura.com.br/consorcio" target="_blank">
                <img src="../assets/parceiros_logo/logo_ventura.png" alt="" class="ticker-img h-auto px-8">
            </a>

            <a href="https://mmbmaquinas.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_mmb.png" alt="" class="ticker-img h-auto px-8 mmb">
            </a>

            <a href="https://www.supravel.com.br/" target="_blank">
                <img src="../assets/parceiros_logo/logo_ep.png" alt="" class="ticker-img h-auto px-8 ep">
            </a>

        </div>
        <span class="absolute gradient-right h-full w-[120px] z-30 right-0"></span>
    </div>
</template>

<script>
export default {
    name: 'Carousel'
}
</script>

<style>
@keyframes ticker {
    0% {
        transform: translateX(0%);
    }

    100% {
        transform: translateX(-100%);
    }
}

.ticker-track {
    animation: ticker 30s linear infinite;
}

.ticker-track img {
    width: 220px;
    padding-left: 50px;
    padding-left: 25px !important;
    padding-right: 25px !important;
    transition: 0.1s;
}

.ticker-track img:hover {
    transform: scale(1.1);
    transition: 0.1s;
}


.mmb,
.ep,
.lass {
    width: 180px !important;
}

.muller {
    width: 160px !important;
}

.gradient-left {
    background-image: linear-gradient(to right, rgb(248 250 252), rgba(255, 255, 255, 0));
}

.gradient-right {
    background-image: linear-gradient(to left, rgb(248 250 252), rgba(255, 255, 255, 0));
}

@media (max-width: 768px) {
    .ticker-track img {
        width: 140px !important;
        padding-left: 15px !important;
        padding-right: 15px !important;
    }

    .ticker-track {
        animation: ticker 20s linear infinite;
    }
}
</style>