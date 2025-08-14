<template>
    <div id="grid">
        <section class="overview">
            <div>
                <image></image>
                <div>
                    <h1>{{ planetName }}</h1>
                    <p>{{ planet[selectedTab].content }}</p>
                    <p>Source: <a :href="planet[selectedTab].source" target="blank">Wikipedia</a></p>
                    <ul>
                        <li v-for="tab in tabs" :key="tab">
                            <button @click="selectTab" :value="tab">{{ tab }}</button>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="facts">
            <ul>
                
            </ul>
        </section>
    </div>
</template>

<script>
import data from '../assets/data.json';
export default {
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
        }
    },
    watch: {
        planetId (newVal) {
            console.log(newVal)
        }
    },
    created() {
        this.planetsData = data;
    },
    methods: {
        selectTab(e) {
            this.selectedTab = e.target.value;
        }
    }
}
</script>

<style scoped>
#grid {
    width: 70%;
    display: grid;
}
</style>