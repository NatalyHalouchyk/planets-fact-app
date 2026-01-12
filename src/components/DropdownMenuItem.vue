<template>
    <div class="container">
        <div>
            <div class="circle"></div>
            <router-link :to="{ params: { planetId: planet } }">{{ planet.toUpperCase() }}</router-link>
        </div>
    </div>
</template>

<script>
export default {
    props: ['planet']
    
}
</script>

<style scoped>
.container {
    display: flex;
}

.circle {
    border-radius: 50%;
    height: 20px;
    width: 20px;
}

</style>