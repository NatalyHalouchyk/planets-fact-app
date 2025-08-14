<template>
    <div>
        <h4>{{ name }}</h4>
        <h1>{{ value }}</h1>
    </div>
</template>

<script>
export default {
    props: ['name', 'value']
}
</script>

<style scoped>
div {
    border: solid 1px #838391;
    height: 128px;
    padding: 20px 23px;
    vertical-align: middle;
    width: 255px;
}

h1 {
    font-size: 40px;
    line-height: 52px;
    letter-spacing: -1.5px;
    margin: 0;
}

h4 {
    font-family: "Spartan", sans-serif;
    font-size: 11px;
    font-weight: bold;
    color: #838391;
    line-height: 25px;
    letter-spacing: 1px;
    margin:0;
}

</style>