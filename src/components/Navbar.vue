<template>
  <nav class="navbar">
    <h1 class="logo pacifico-regular">Info</h1>
    <div>
      <BubbleMenu :items="items" />
    </div>
  </nav>
</template>

<script setup>
import BubbleMenu from "@/components/BubbleMenu.vue";

const items = [
    "Home", "About", "Work", "Contact",
]

</script>

<style lang="css" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 24px 5svw;
  box-sizing: border-box;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10;
}
.logo{
  font-size: clamp(1.5rem, 2svw ,2rem);
  font-weight: bold;
  letter-spacing: 0.3rem;
}

</style>