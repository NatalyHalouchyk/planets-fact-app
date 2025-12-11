import { createStore } from 'vuex';

const store = createStore({
    state() {
        return {
            screenInnerWidth: null
        };        
    },
    mutations: {
        setScreenWidth(state, newWidth) {
            state.screenInnerWidth = newWidth;
        }
    },
    actions: {
        updateScreenWidth(context, newWidth) {
            context.commit('setScreenWidth', newWidth);
        }
    },
    getters: {
        screenWidth: (state) => state.screenInnerWidth,
        isSmallScreen: (state) => state.screenInnerWidth < 768,
        isTabletScreen: (state) => state.screenInnerWidth >= 768
    }
});

export default store;