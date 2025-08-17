import router from '@/router/index.js'
import { Store } from 'vuex'


export default {
    namespaced: true,
    state: {
        openTab: [],
        activeIndex: '首页'
    },
    mutations: {
        //添加页签
        SET_OPENTAB(state, val) {
            state.openTab.push(val)
        },
        SET_ACTIVEINDEX(state, val) {
            state.activeIndex = val
        },
        //删除页签
        DEL_OPENTAB(state, val) {
            state.openTab.splice(val,1)
        },
        SET_CLEOPENTAB(state,val){
            state.openTab = [];
        }
    },
    actions: {
        addOpentab(store, data) {
            const pos = store.state.openTab.find((e) => {
                if (e == data) {
                    return true
                }
            })
               if(!pos){
                   store.commit('SET_OPENTAB',data)
               }
        }
    }

}