<template>
    <div id="grid">
        <section id="planet-overview">
            <div class="description">
                <div class="images">
                    <img class="planet-image" :src="planetImageUrl"/>
                    <img v-if="selectedTab === 'geology'" class="surface-image" :src="surfaceImageUrl"/>
                </div>                
                <div>
                    <h1>{{ planetName }}</h1>
                    <div class="text-description">
                        <p>{{ planet[selectedTab].content }}</p>
                        <p class="link">Source: <a :href="planet[selectedTab].source" target="blank">Wikipedia</a> <img class="source-icon" src="../assets/icon-source.svg" alt=""></p>
                    </div>         
                    <ul class="tabs">
                        <li v-for="(tab, idx) in tabs" :key="tab" :ref="tab">
                            <base-button
                                :color="planet.color"
                                :isActive="selectedTab===tab"
                                :num="idx+1"
                                :tabCaption="tab"
                                :tabId="tab"    
                                @on-click="selectTab">
                            </base-button>
                        </li>
                    </ul>            
                </div>                
                    
            </div>
        </section>
        <section id="facts">
            <ul class="facts-list">
                <li v-for="fact in planet.facts" :key="fact.name">
                    <base-card :name="fact.name" :value="fact.value"></base-card>
                </li>
            </ul>
        </section>
    </div>
</template>

<script>
import data from '../assets/data.json';
import BaseButton from './BaseButton.vue';
import BaseCard from './BaseCard.vue';
export default {
    components: {
        BaseButton,
        BaseCard
    },
    props: ['planetId'],
    data() {
        return {
            planetsData: null,
            selectedTab: 'overview',
            tabs: ['overview', 'structure', 'geology']
        };
    },
    computed: {
        planet () {
            return this.planetsData[this.planetId]
        },
       
        planetName() {
            return this.planet.name;
        },
        planetImageUrl() {
            return this.planet[this.selectedTab].image;
        },
        surfaceImageUrl() {
            return this.planet[this.selectedTab].image_surface;
        }
    },
    watch: {
        planetId () {
            this.selectedTab = 'overview';
            this.focusSelectedTab();
        }
    },
    created() {
        this.planetsData = data;
    },
    mounted() {
        this.focusSelectedTab();
    },

    methods: {
        focusSelectedTab() {
            this.$refs[this.selectedTab][0].firstChild.focus();
        },
        selectTab(tab) {
            this.selectedTab = tab;
        }
         
    }
}
</script>

<style scoped>
#grid {
    height: 100vh;
    width: 70%;
    display: grid;
    margin:auto;
}
ul {
    list-style: none;
}

h1 {
    font-size: 80px;
    font-weight: 500;
    line-height: 103px;
}

p {
    font-family: "Spartan", sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 25px;
}

p.link {
    color: #838391;
}

a {
    font-weight: bold;
    color: #838391;
}

ul.tabs {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 176px;
    padding: 0;
}


ul.facts-list {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

div.description {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
}

div.text-description p {
    width: 350px;
}

img.source-icon {   
    height: 12px;
    width: 12px;
    vertical-align: middle;
}

div.images,
img.planet-image {
    position: relative;
}

img.surface-image {
    position: absolute;
    top: 65%;
    left: 0;
    right: 0;
    margin: auto;
    width: 163px;
    height: 199px;
}
</style>