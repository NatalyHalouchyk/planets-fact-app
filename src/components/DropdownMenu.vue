<template>
    <div id="menu">
        <ul>
            <li v-for="planet in planetsList" :key="planet">
                <dropdown-menu-item :planet="planet"></dropdown-menu-item>
            </li>
        </ul>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import DropdownMenuItem from './DropdownMenuItem.vue';

export default {
    components: {
        DropdownMenuItem
    },
    computed: {
        ...mapGetters(['planetsList'])
    }
    
}
</script>

<style scoped>
#menu {
    position: absolute;
    top: 6rem;
    left: 0;
    z-index: 1;
    height: 100%;
    width: 100%;    
}

ul {
    list-style: none;
}
</style>