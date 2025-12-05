<template>
    <button 
        :value="tabId"
        :class="{active: isActive}"
        :style="cssAttrs"
        @click="onButtonClick"
    >
        <h3><span>0{{ num }}</span> {{ tabCaption.toUpperCase() }}</h3>
    </button>
</template>

<script>
export default {
    props: ['color', 'isActive', 'num', 'tabCaption', 'tabId'],
    computed: {
        cssAttrs() {
            return {
                '--background-color': this.color
            }
        }
    },

    methods: {
        onButtonClick(e) {
            this.$emit('onClick', e.target.closest('button').value);
        }
    }
}

</script>

<style scoped>
h3 { 
    margin: 0;
}

button {
    background: transparent;
    border: solid 1px #838391;
    color: #FFF;
    font-family: "Spartan", sans-serif;
    font-weight: bold;
    font-size: 12px;
    height: 48px;
    letter-spacing: 2.57px;
    line-height: 25px;
    outline: none;    
    padding: 11px 28px;
    text-align: left;
    vertical-align: middle;
    width: 350px;
}

button:hover {
    cursor: pointer;
}

button:hover:not(.active){
    background-color: #38384F;
}

span {
    color: #838391;
}

.active {
    background-color: var(--background-color);
}

@media screen and (min-width: 768px) and (max-width: 1199px){
    button {
        font-size: 9px;
        height: 40px;
        letter-spacing: 1.93px;
        padding-top: 7px;
        width: 281px;
    }
}

</style>