<template>
  <nav class="bubble-nav">
    <div ref="pill" class="pill">
      <!-- nav items -->
      <span ref="menuText" class="menu-text" @click="toggleMenu">Menu</span>
      <ul ref="menu" class="menu">
        <li v-for="(item,index) in items" :key="index">
          {{ item }}
        </li>
      </ul>
    </div>
    <button
        ref="toggle"
        class="toggle"
        @click="toggleMenu"
        aria-label="Menu">
        <!-- <span ref="icon"> <component :is="ArrowLeft" class="icon"/> </span> -->
      <span ref="icon" class="icon-wrapper"> <component :is="ArrowLeft " class="icon"/> </span>
    </button>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { ArrowLeft, XIcon } from  'lucide-vue-next'
import gsap from "gsap";

const props = defineProps({
  'items':{
    type: Array,
    required: true,
    default:['Menu']
  }
})

const toggleIcon = ref(false)

const isOpen  = ref(false)

const pill = ref(null)
const menu = ref(null)
const menuText = ref(null)
const icon = ref(null)

let tl
onMounted(() => {
  tl = gsap.timeline({
    paused: true,
    defaults:{
      ease:'power3.out'
    }
  })
  tl.to(menuText.value, {
    autoAlpha: 0,
    duration: 0.2
  })
  .to(pill.value,{//expand pill
    width: 420,
    duration: 0.6,
    ease:'elastic.out(1, 0.6)',
    // borderRadius: "40px"
  }, "<")
      .to(pill.value,{ //bubble effect
        scaleX:1.03,
        duration: 0.15,
        yoyo: true,
        repeat:1,
      }, "-=0.2")
      //arrow
      .to(icon.value,{
        rotation:180,
        duration: 0.5,
        // onComplete: ()=> toggleIcon.value = true,
      }, "-=0.2")
  //show menu
      .to(menu.value,{
        autoAlpha:1,
        x:0,
        duration: 0.3,
      }, "<")


})
console.log(props.items)
const toggleMenu = () => {
  console.log('open menu')
  isOpen.value = !isOpen.value
  if(isOpen.value){
    tl?.play()
  } else {
    tl?.reverse()
    // toggleIcon.value = false
  }
}


</script>

<style scoped>
.bubble-nav {
  /* top: 24px;
  right: 24px; */
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 8px;
  /* position: fixed; */
}
.pill{
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 110px;
  height: 52px;

  background: #fff;
  border-radius: 999px;
  overflow: hidden;

  transform-origin: right center;
  will-change: width, transform;
}
.menu{
  display: flex;
  gap: 24px;
  padding-left: 24px;

  opacity: 0;
  visibility: hidden;
  transform: translateX(20px);
  white-space: nowrap;
}
.menu li{
  color: var(--text);
  font-weight: 500;
  list-style: square;
  cursor: pointer;
}
.menu-text {
  font-weight: bold;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.toggle {
  /* position: absolute;
  right: 4px; */

  width: 44px;
  height: 44px;

  background: #fff;
  border-radius: 50%;
  border: none;
  cursor: pointer;

  display: grid;
  place-items: center;
}
.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon {
  width: 18px;
  height: 18px;
}


</style>