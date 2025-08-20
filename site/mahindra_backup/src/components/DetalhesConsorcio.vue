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
            SIMULAÇÃO
        </h1>
    </div>


    <div class="flex flex-col-reverse">

        <div
            class="w-full justify-evenly items-center flex pt-12 pb-12 px-6 lg:px-48 min-[1900px]:px-96 gap-x-12 overflow-x-auto">

            <div class="w-[290px] h-[335px] bg-white flex flex-col items-center py-8 shadow-lg px-4">
                <svg width="90px" height="90px" viewBox="-5.04 -5.04 34.08 34.08" fill="none"
                    xmlns="http://www.w3.org/2000/svg" stroke="#000000" stroke-width="1.3679999999999999">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"
                        transform="translate(1.6799999999999997,1.6799999999999997), scale(0.86)">
                        <path transform="translate(-5.04, -5.04), scale(1.065)"
                            d="M16,28.895527438571055C19.22162816623678,28.800383515576254,22.767548639805916,29.076796643647747,25.168510946452614,26.926605859174245C27.539066972097856,24.80364553351238,27.416111416297255,21.243639213854728,28.03074850916437,18.12134556028382C28.66295556412607,14.90979829384437,29.94861125510927,11.680679890401935,28.7709266433719,8.626702064648274C27.466831067681497,5.244914673415799,24.91273260417215,2.094168551250677,21.444407750624293,1.0416126428560322C18.0536568654931,0.012598629249890747,14.640990511961785,1.9278198350187137,11.397310173759422,3.3542136336504935C8.404781827971481,4.67016447639825,5.186470968663146,5.984072236028432,3.646951139486447,8.867963915069893C2.13459676533427,11.700968149716116,3.0027127159309845,15.032244813840352,3.4668172096154866,18.20993828009579C3.9493402474098622,21.51374232720606,3.8247699567069358,25.31569904860929,6.365532065582357,27.481911773575938C8.912334418144681,29.653274312722655,12.654666445132072,28.994324736618047,16,28.895527438571055"
                            fill="#E31837" strokewidth="0"></path>
                    </g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path d="M18 6L6 18" stroke="#ffffff"></path>
                        <circle cx="7" cy="8" r="3.5" stroke="#ffffff"></circle>
                        <circle cx="17" cy="16" r="3.5" stroke="#ffffff"></circle>
                    </g>
                </svg>
                <h2 class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">SEM JUROS</h2>
                <p class="mt-4 text-sm px-[10px] text-center">No consórcio você não se preocupa com juros, trabalhamos
                    apenas com
                    uma
                    taxa fixa
                    de
                    administração.</p>
                <div class="w-[200px] h-[4px] bg-red-500 mt-6"></div>
            </div>

            <div class="w-[290px] h-[335px] bg-white flex flex-col items-center py-8 shadow-lg px-4">
                <svg width="80px" height="80px" viewBox="-8.64 -8.64 41.28 41.28" fill="none"
                    xmlns="http://www.w3.org/2000/svg" stroke="#38BDF8">
                    <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(0,0), scale(1)">
                        <path transform="translate(-8.64, -8.64), scale(1.29)"
                            d="M16,27.847771145841655C19.530612892429705,27.79167359756793,22.65622216697637,25.824550581528037,24.860897329120895,23.06632982159308C27.069053431728857,20.30375413336066,28.328157912587752,16.81349368391283,27.58327175073596,13.35619381080675C26.82788797023268,9.850170498482138,24.184563565076047,7.2502876221682175,21.070104564153773,5.47181938967563C17.58565638075206,3.482074011710672,13.380605141847127,1.3228182844551128,9.850308009958479,3.2300330003492643C6.39747139378472,5.095400293787746,6.456493004948971,9.807036949674185,5.864353030043693,13.686604720385175C5.350544018464992,17.05296565884481,4.79686014787178,20.58448920256533,6.778834789739346,23.353633869671086C8.872631073826321,26.279011768866585,12.402980080231528,27.90492382860204,16,27.847771145841655"
                            fill="#E31837" strokewidth="0"></path>
                    </g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path
                            d="M16.755 2H7.24502C6.08614 2 5.50671 2 5.03939 2.16261C4.15322 2.47096 3.45748 3.18719 3.15795 4.09946C3 4.58055 3 5.17705 3 6.37006V20.3742C3 21.2324 3.985 21.6878 4.6081 21.1176C4.97417 20.7826 5.52583 20.7826 5.8919 21.1176L6.375 21.5597C7.01659 22.1468 7.98341 22.1468 8.625 21.5597C9.26659 20.9726 10.2334 20.9726 10.875 21.5597C11.5166 22.1468 12.4834 22.1468 13.125 21.5597C13.7666 20.9726 14.7334 20.9726 15.375 21.5597C16.0166 22.1468 16.9834 22.1468 17.625 21.5597L18.1081 21.1176C18.4742 20.7826 19.0258 20.7826 19.3919 21.1176C20.015 21.6878 21 21.2324 21 20.3742V6.37006C21 5.17705 21 4.58055 20.842 4.09946C20.5425 3.18719 19.8468 2.47096 18.9606 2.16261C18.4933 2 17.9139 2 16.755 2Z"
                            stroke="#ffffff" stroke-width="1.5"></path>
                        <path d="M9.5 10.4L10.9286 12L14.5 8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round"></path>
                        <path d="M7.5 15.5H16.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"></path>
                    </g>
                </svg>
                <h2 class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">TAXAS FIXAS</h2>
                <p class="mt-4 text-sm px-[10px] text-center">Taxas fixas e sem surpresas! No consórcio você planeja seu
                    investimento com
                    segurança e
                    transparência.</p>
                <div class="w-[200px] h-[4px] bg-red-500 mt-6"></div>
            </div>

            <div class="w-[290px] h-[335px] bg-white flex flex-col items-center py-8 shadow-lg px-4">
                <svg width="90px" height="90px" viewBox="-5.44 -5.44 26.88 26.88" xmlns="http://www.w3.org/2000/svg"
                    fill="none" stroke="#E31837" stroke-width="0.496">
                    <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(1.12,1.12), scale(0.86)">
                        <path transform="translate(-5.44, -5.44), scale(0.84)"
                            d="M16,30.862742681588443C18.332834943067667,31.33360397601931,20.892402570593802,30.341248402895115,22.738785133151275,28.83968233279552C24.520494079806046,27.390711921493544,24.87060338571508,24.88355086160958,25.885444253439278,22.823429497074216C26.76126699212867,21.045514167781192,28.06339484355877,19.461097382310502,28.326473921221783,17.496704909652227C28.590859722802072,15.522555223878632,28.03245658216055,13.566105330675635,27.37711533138706,11.685229290381677C26.70948470813001,9.769081876238905,26.000897334844268,7.771201934795172,24.472749838193337,6.436242463381854C22.947651015814397,5.103946253599737,20.813752006585457,4.906579196303707,18.890761777166166,4.271718435050216C16.82120415843841,3.5884695525635726,14.848227114538199,2.292125090246893,12.683414068401591,2.5440819276815674C10.459685814601684,2.8028957495686138,8.33056155559849,3.992796081336913,6.851064639146221,5.672986789368592C5.417774520144077,7.300702746787229,5.654878355088467,9.776331699411648,4.63132947692754,11.68843198372729C3.421966547061669,13.947653063811128,0.17545463163792635,15.34661131931558,0.3027255654839909,17.90599419302301C0.42709269977365405,20.406982470032347,3.2859849458162254,21.84815234964422,5.215887745717042,23.443735230213118C6.803681488661059,24.75647311226919,8.854874229309262,25.21224846287128,10.55219219480799,26.37993054336772C12.518238530874276,27.732486235769013,13.66080686181871,30.390598043905907,16,30.862742681588443"
                            fill="#E31837" strokewidth="0"></path>
                    </g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                        stroke-width="0.064"></g>
                    <g id="SVGRepo_iconCarrier">
                        <g fill="#ffffff">
                            <path
                                d="M8 2.5a5.494 5.494 0 00-4.558 2.42.75.75 0 01-1.242-.84 7 7 0 110 7.841.75.75 0 111.242-.841A5.5 5.5 0 108 2.5z">
                            </path>
                            <path
                                d="M7.245 4.695a.75.75 0 00-.05 1.06l1.36 1.495H1.75a.75.75 0 000 1.5h6.805l-1.36 1.495a.75.75 0 001.11 1.01l2.5-2.75a.75.75 0 000-1.01l-2.5-2.75a.75.75 0 00-1.06-.05z">
                            </path>
                        </g>
                    </g>
                </svg>
                <h2 class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">SEM ENTRADA</h2>
                <p class="mt-4 px-[10px] text-sm text-center">Não se preocupe com valores de entrada! Realize seus
                    sonhos
                    sem desembolsar nada além das parcelas.</p>
                <div class="w-[200px] h-[4px] bg-red-500 mt-6"></div>
            </div>




        </div>

        <ConsorcioSimulacao :id="7" />

    </div>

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
import ConsorcioSimulacao from '@/views/ConsorcioSimulacao.vue';

export default {
    name: "DetalhesConsorcio",
    props: {
        id: {
            type: Number,
            required: true
        }
    },
    components: {
        ConsorcioSimulacao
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

.imagem-consorcio {
    background-image: url('../assets/bg_consorcios.png');
    background-size: cover;
    background-position-x: center;
}
</style>