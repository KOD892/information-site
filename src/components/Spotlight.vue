<script setup>

import {nextTick, onMounted, ref} from "vue";
import gsap from "gsap";
import { ScrollTrigger} from "gsap/ScrollTrigger";

const strokePath = ref(null)
const spotlight = ref(null)
gsap.registerPlugin(ScrollTrigger);

let ctx
onMounted(() => {
  nextTick()
  ctx = gsap.context(()=> {
    ln.on("scroll", ScrollTrigger.update)
    gsap.ticker.add((time)=>{
      ln.raf(time * 1000);
    })
    gsap.ticker.lagSmoothing(0)
    const pathLength = strokePath.value.getTotalLength();
    strokePath.value.style.strokeDasharray = pathLength;
    strokePath.value.style.strokeDashoffset = pathLength;

    gsap.to(strokePath.value, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: spotlight.value,
        start: "top top",
        end: "center center",
        scrub: true,
      }
    })



  })


})

</script>

<template>
  <section ref="spotlight" id="spotlight" class="panel">
    <div class="row first-row">
      <div ref="movingImage" class="img">
        <img src="/assets/img4.png" alt="">
      </div>
    </div>
    <div class="row container">
      <div class="col">
        <div class="card">
          <h2>A clean way to handle stuffs</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam cum, harum. Adipisci dignissimos
            error nemo odio pariatur perspiciatis quasi repellat soluta tempora tempore, tenetur velit, vitae.
            At consequatur repudiandae ullam.
          </p>
        </div>
      </div>
      <div class="col">
        <div class="img">
          <img src="/assets/img2.png" alt="">
        </div>
      </div>
    </div>
    <div class="row container">
      <div class="col">
        <div class="img">
          <img src="/assets/img3.png" alt=""></img>
        </div>

      </div>
      <div class="col">
        <div class="card">
          <h2>Built for increasing information demands</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque ea earum eum ipsum laborum
            laudantium nihil nisi obcaecati,
            placeat possimus qui quibusdam quisquam repellat sequi ut! Delectus eveniet laborum perferendis!
          </p>
        </div>
      </div>
    </div>
    <div class="row container">
      <div class="img">
        <img src="/assets/img1.png" alt=""></img>
      </div>
    </div>
    <div class="svg-path">
      <svg width="801" height="1539" viewBox="0 0 801 1539" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path ref="strokePath" d="M511.754 75.0065C511.754 75.0065 102.848 119.712 142.937 360.27C183.026 600.829 743.789 568.896 725.561 843.516C707.332 1118.14 44.051 1290.57 76.1221 956.344C108.193 622.117 511.754 915.896 538.48 1056.4C565.206 1196.9 498.391 1463.01 498.391 1463.01" stroke="#FF725E" stroke-width="150" stroke-linecap="round"/>
      </svg>
    </div>
  </section>
</template>

<style scoped>

</style>