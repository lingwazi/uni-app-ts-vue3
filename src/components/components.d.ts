import XtxSwiper from "./XtxSwiper.vue";

declare module '@vue/runtime-core' {
    export interface GlobalComponents {
        Xtxswiper: typeof XtxSwiper
    }
}

