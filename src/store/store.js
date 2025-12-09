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
        isSmallScreen: (getters) => getters.screenWidth < 768,
        isTabletScreen: (getters) => getters.screenWidth >= 768
    }
});

export default store;